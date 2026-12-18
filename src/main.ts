
import {
    Editor,
    Notice,
    Plugin
} from "obsidian";

import {
    BasaltSettings,
    DEFAULT_SETTINGS,
    BasaltSettingTab
} from "./settings";

import { FormulaStorage } from "./core/FormulaStorage";
import { FormulaManager } from "./core/FormulaManager";
import { PresetManager } from "./core/PresetManager";

import {
    BasaltData,
    DEFAULT_BASALT_DATA
} from "./models/BasaltData";

import { FormulaLibraryModal } from "./ui/FormulaLibraryModal";
import { PresetLibraryModal } from "./ui/PresetLibraryModal";

import { ALL_PRESETS } from "./presets";
import { IB_ALEVEL_EXPANSION_PRESETS } from "./presets/ibALevelExpansion";
import { AP_PRESETS } from "./presets/apPresets";
import { FormulaPreset } from "./presets/types";

interface BasaltPluginData {
    settings?: Partial<BasaltSettings>;
    basalt?: BasaltData;
    presetsInitialized?: boolean;
    presetExpansionVersion?: number;
    apPresetVersion?: number;
}

export default class BasaltPlugin extends Plugin {
    settings: BasaltSettings = DEFAULT_SETTINGS;

    private basaltData: BasaltData = {
        ...DEFAULT_BASALT_DATA,
        formulas: [],
        categories: []
    };

    private storage!: FormulaStorage;
    private manager!: FormulaManager;
    private presetManager!: PresetManager;

    private presetsInitialized = false;
    private presetExpansionVersion = 0;
    private apPresetVersion = 0;

    // --------------------------------------------------
    // Plugin lifecycle
    // --------------------------------------------------

    async onload(): Promise<void> {
        await this.loadSettings();

        this.storage = new FormulaStorage(
            async () => this.basaltData,
            async (data) => {
                this.basaltData = data;
                await this.persistData();
            }
        );

        await this.storage.load();

        this.manager = new FormulaManager(this.storage);
        this.presetManager = new PresetManager(this.manager);

        await this.installInitialPresets();
        await this.installPresetExpansion();
        await this.installAPPresets();

        // Commands
        this.addCommand({
            id: "open-formula-library",
            name: "Open formula library",
            callback: () => {
                this.openFormulaLibrary();
            }
        });

        this.addCommand({
            id: "insert-formula",
            name: "Insert formula",
            editorCallback: (editor: Editor) => {
                this.openFormulaLibrary(editor);
            }
        });

        this.addCommand({
            id: "open-preset-library",
            name: "Browse preset library",
            callback: () => {
                this.openPresetLibrary();
            }
        });

        // Ribbon icon
        this.addRibbonIcon(
            "sigma",
            "Open Basalt formula library",
            () => {
                this.openFormulaLibrary();
            }
        );

        // Settings tab
        this.addSettingTab(
            new BasaltSettingTab(this.app, this)
        );

        console.log("Basalt loaded successfully.");
    }

    onunload(): void {
        console.log("Basalt unloaded.");
    }

    // --------------------------------------------------
    // Initial preset installation
    // --------------------------------------------------

    private async installInitialPresets(): Promise<void> {
        if (this.presetsInitialized) return;

        const result = await this.installPresetCollection(
            ALL_PRESETS
        );

        this.presetsInitialized = true;
        await this.persistData();

        console.log(
            `Basalt: Initial presets processed. Added: ${result.added}, skipped: ${result.skipped}.`
        );
    }

    // --------------------------------------------------
    // IB / A-Level preset expansion
    // --------------------------------------------------

    private async installPresetExpansion(): Promise<void> {
        if (this.presetExpansionVersion >= 1) return;

        const result = await this.installPresetCollection(
            IB_ALEVEL_EXPANSION_PRESETS
        );

        this.presetExpansionVersion = 1;
        await this.persistData();

        console.log(
            `Basalt: IB/A-Level presets processed. Added: ${result.added}, skipped: ${result.skipped}.`
        );
    }

    // --------------------------------------------------
    // AP preset installation
    // --------------------------------------------------

    private async installAPPresets(): Promise<void> {
        if (this.apPresetVersion >= 1) return;

        const result = await this.installPresetCollection(
            AP_PRESETS
        );

        this.apPresetVersion = 1;
        await this.persistData();

        console.log(
            `Basalt: AP presets processed. Added: ${result.added}, skipped: ${result.skipped}.`
        );
    }

    // --------------------------------------------------
    // Shared preset installation
    // --------------------------------------------------

    private async installPresetCollection(
        presets: FormulaPreset[]
    ): Promise<{ added: number; skipped: number }> {
        let added = 0;
        let skipped = 0;

        for (const preset of presets) {
            if (this.presetManager.isInstalled(preset)) {
                skipped++;
                continue;
            }

            try {
                const wasAdded = await this.presetManager.addPreset(
                    preset.id
                );

                if (wasAdded) {
                    added++;
                } else {
                    skipped++;
                }
            } catch (error) {
                if (this.isDuplicateError(error)) {
                    skipped++;

                    console.warn(
                        `Basalt: Skipped duplicate preset "${preset.name}" in "${preset.categoryName}".`
                    );

                    continue;
                }

                throw error;
            }
        }

        return { added, skipped };
    }

    // --------------------------------------------------
    // Duplicate error handling
    // --------------------------------------------------

    private isDuplicateError(error: unknown): boolean {
        const message =
            error instanceof Error
                ? error.message
                : String(error);

        return message
            .toLowerCase()
            .includes("already exists in this category");
    }

    // --------------------------------------------------
    // Modal helpers
    // --------------------------------------------------

    private openFormulaLibrary(editor?: Editor): void {
        new FormulaLibraryModal(
            this.app,
            this.manager,
            editor,
            this.presetManager
        ).open();
    }

    private openPresetLibrary(): void {
        new PresetLibraryModal(
            this.app,
            this.presetManager,
            () => {
                new Notice("Preset library updated.");
            }
        ).open();
    }

    // --------------------------------------------------
    // Settings dashboard actions
    // --------------------------------------------------

    openFormulaLibraryFromSettings(): void {
        this.openFormulaLibrary();
    }

    openPresetLibraryFromSettings(): void {
        this.openPresetLibrary();
    }

    getSettingsOverview() {
        const formulas = this.storage.getAllFormulas();
        const categories = this.storage.getAllCategories();

        const collections = [
            {
                name: "Original presets",
                presets: ALL_PRESETS
            },
            {
                name: "IB / A-Level expansion",
                presets: IB_ALEVEL_EXPANSION_PRESETS
            },
            {
                name: "AP presets",
                presets: AP_PRESETS
            }
        ];

        const allPresets = collections.flatMap(
            collection => collection.presets
        );

        const categoryNames = new Map(
            categories.map(category => [
                category.id,
                category.name
            ])
        );

        const customFormulaCount = formulas.filter(formula => {
            const categoryName = categoryNames.get(
                formula.category
            );

            const matchesPreset = allPresets.some(preset =>
                preset.name.toLowerCase() ===
                    formula.name.toLowerCase() &&
                preset.categoryName.toLowerCase() ===
                    (categoryName ?? "").toLowerCase()
            );

            return !matchesPreset;
        }).length;

        return {
            formulaCount: formulas.length,
            categoryCount: categories.length,
            customFormulaCount,

            collections: collections.map(collection => {
                const installedCount = collection.presets.filter(
                    preset => this.presetManager.isInstalled(preset)
                ).length;

                return {
                    name: collection.name,
                    totalCount: collection.presets.length,
                    installedCount
                };
            })
        };
    }

    // --------------------------------------------------
    // Formula wipe
    // --------------------------------------------------

    async wipeAllFormulas(): Promise<void> {
        const deletedCount =
            await this.storage.clearAllFormulas();

        new Notice(
            `Successfully deleted ${deletedCount} formula(s). Categories were preserved.`
        );
    }

    // --------------------------------------------------
    // Settings loading
    // --------------------------------------------------

    async loadSettings(): Promise<void> {
        const data = (await this.loadData()) as
            | BasaltPluginData
            | null
            | undefined;

        this.settings = Object.assign(
            {},
            DEFAULT_SETTINGS,
            data?.settings ?? {}
        );

        this.basaltData = data?.basalt ?? {
            ...DEFAULT_BASALT_DATA,
            formulas: [],
            categories: []
        };

        this.presetsInitialized =
            data?.presetsInitialized ?? false;

        this.presetExpansionVersion =
            data?.presetExpansionVersion ?? 0;

        this.apPresetVersion =
            data?.apPresetVersion ?? 0;
    }

    // --------------------------------------------------
    // Settings persistence
    // --------------------------------------------------

    async saveSettings(): Promise<void> {
        await this.persistData();
    }

    private async persistData(): Promise<void> {
        const existingData =
            ((await this.loadData()) ?? {}) as Record<
                string,
                unknown
            >;

        const pluginData: BasaltPluginData = {
            ...existingData,
            settings: this.settings,
            basalt: this.basaltData,
            presetsInitialized: this.presetsInitialized,
            presetExpansionVersion: this.presetExpansionVersion,
            apPresetVersion: this.apPresetVersion
        };

        await this.saveData(pluginData);
    }
}
