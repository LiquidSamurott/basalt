
import {
    Editor,
    Notice,
    Plugin
} from "obsidian";

import {
    DEFAULT_SETTINGS,
    MyPluginSettings,
    SampleSettingTab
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

export default class BasaltPlugin extends Plugin {
    settings!: MyPluginSettings;

    storage!: FormulaStorage;
    manager!: FormulaManager;
    presetManager!: PresetManager;

    private basaltData: BasaltData = structuredClone(
        DEFAULT_BASALT_DATA
    );

    // ==========================================
    // INITIALIZATION
    // ==========================================

    async onload(): Promise<void> {
        await this.loadSettings();

        // Initialize formula storage.
        this.storage = new FormulaStorage(
            async () => this.basaltData,
            async (data: BasaltData) => {
                this.basaltData = data;
                await this.persistData();
            }
        );

        await this.storage.load();

        // Initialize formula manager.
        this.manager = new FormulaManager(this.storage);

        // Initialize preset manager.
        this.presetManager = new PresetManager(this.manager);

        // ======================================
        // RIBBON ICON
        // ======================================

        this.addRibbonIcon(
            "function-square",
            "Open Basalt Formula Library",
            () => {
                this.openFormulaLibrary();
            }
        );

        // ======================================
        // FORMULA LIBRARY COMMAND
        // ======================================

        this.addCommand({
            id: "open-formula-library",
            name: "Open formula library",
            callback: () => {
                this.openFormulaLibrary();
            }
        });

        // ======================================
        // FORMULA INSERTION COMMAND
        // ======================================

        this.addCommand({
            id: "insert-formula",
            name: "Insert formula",
            editorCallback: (editor: Editor) => {
                this.openFormulaLibrary(editor);
            }
        });

        // ======================================
        // PRESET LIBRARY COMMAND
        // ======================================

        this.addCommand({
            id: "open-preset-library",
            name: "Browse formula presets",
            callback: () => {
                this.openPresetLibrary();
            }
        });

        // ======================================
        // SETTINGS
        // ======================================

        this.addSettingTab(
            new SampleSettingTab(this.app, this)
        );

        console.log("Basalt loaded successfully.");
    }

    // ==========================================
    // FORMULA LIBRARY
    // ==========================================

    /**
     * Opens the Formula Library.
     *
     * An editor can optionally be supplied when
     * opening the library from an insertion command.
     */
    private openFormulaLibrary(editor?: Editor): void {
        new FormulaLibraryModal(
            this.app,
            this.manager,
            editor,
            this.presetManager
        ).open();
    }

    // ==========================================
    // PRESET LIBRARY
    // ==========================================

    /**
     * Opens the built-in Preset Library.
     */
    private openPresetLibrary(): void {
        new PresetLibraryModal(
            this.app,
            this.presetManager,
            () => {
                new Notice("Preset library updated.");
            }
        ).open();
    }

    // ==========================================
    // DATA LOADING
    // ==========================================

    async loadSettings(): Promise<void> {
        const savedData: unknown = await this.loadData();

        const data = (
            typeof savedData === "object" &&
            savedData !== null &&
            !Array.isArray(savedData)
        )
            ? savedData as Record<string, unknown>
            : {};

        const savedSettings = (
            typeof data.settings === "object" &&
            data.settings !== null &&
            !Array.isArray(data.settings)
        )
            ? data.settings
            : data;

        this.settings = Object.assign(
            {},
            DEFAULT_SETTINGS,
            savedSettings
        );

        const savedBasalt = (
            typeof data.basalt === "object" &&
            data.basalt !== null &&
            !Array.isArray(data.basalt)
        )
            ? data.basalt as Record<string, unknown>
            : {};

        this.basaltData = {
            ...DEFAULT_BASALT_DATA,

            formulas: Array.isArray(savedBasalt.formulas)
                ? savedBasalt.formulas as BasaltData["formulas"]
                : [],

            categories: Array.isArray(savedBasalt.categories)
                ? savedBasalt.categories as BasaltData["categories"]
                : [],

            version: typeof savedBasalt.version === "number"
                ? savedBasalt.version
                : DEFAULT_BASALT_DATA.version
        };
    }

    // ==========================================
    // DATA SAVING
    // ==========================================

    async saveSettings(): Promise<void> {
        await this.persistData();
    }

    /**
     * Persists plugin settings and Basalt data.
     */
    async persistData(): Promise<void> {
        const existing: unknown = await this.loadData();

        const existingData = (
            typeof existing === "object" &&
            existing !== null &&
            !Array.isArray(existing)
        )
            ? existing as Record<string, unknown>
            : {};

        await this.saveData({
            ...existingData,
            settings: this.settings,
            basalt: this.basaltData
        });
    }

    // ==========================================
    // CLEANUP
    // ==========================================

    onunload(): void {
        console.log("Basalt unloaded.");
    }
}
