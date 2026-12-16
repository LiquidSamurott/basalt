
import {
    App,
    Component,
    MarkdownRenderer,
    Modal,
    Notice,
    Setting
} from "obsidian";

import { FormulaPreset } from "../presets/types";
import { PresetManager } from "../core/PresetManager";

export class PresetLibraryModal extends Modal {
    private selectedPreset?: FormulaPreset;

    private presetListEl!: HTMLElement;
    private detailEl!: HTMLElement;

    private previewComponent?: Component;

    constructor(
        app: App,
        private readonly presetManager: PresetManager,
        private readonly onImported?: () => void
    ) {
        super(app);
    }

    onOpen(): void {
        const { contentEl } = this;

        contentEl.empty();
        contentEl.addClass("basalt-preset-modal");

        // Header
        const header = contentEl.createDiv({
            cls: "basalt-preset-header"
        });

        header.createEl("h2", {
            text: "Preset Library"
        });

        header.createEl("p", {
            text: "Browse and import built-in mathematical and scientific formulas."
        });

        // Import all presets
        new Setting(contentEl)
            .setName("Import all presets")
            .setDesc("Add every available preset to your personal formula library.")
            .addButton(button =>
                button
                    .setButtonText("Import All")
                    .setCta()
                    .onClick(() => {
                        void this.importAll();
                    })
            );

        // Main layout
        const mainContainer = contentEl.createDiv({
            cls: "basalt-preset-container"
        });

        this.presetListEl = mainContainer.createDiv({
            cls: "basalt-preset-list"
        });

        this.detailEl = mainContainer.createDiv({
            cls: "basalt-preset-details"
        });

        this.renderPresetList();
        this.renderDetails();
    }

    /**
     * Displays all built-in presets.
     */
    private renderPresetList(): void {
        this.presetListEl.empty();

        const presets = this.presetManager.getAllPresets();

        if (presets.length === 0) {
            this.presetListEl.createEl("p", {
                text: "No presets available."
            });
            return;
        }

        for (const preset of presets) {
            const item = this.presetListEl.createDiv({
                cls: "basalt-preset-item"
            });

            if (this.selectedPreset?.id === preset.id) {
                item.addClass("is-selected");
            }

            item.createEl("strong", {
                text: preset.name
            });

            item.createEl("small", {
                text: `${preset.categoryName} · ${preset.description}`
            });

            if (this.presetManager.isInstalled(preset)) {
                item.createEl("span", {
                    text: "Installed",
                    cls: "basalt-preset-installed"
                });
            }

            item.addEventListener("click", () => {
                this.selectedPreset = preset;
                this.renderPresetList();
                this.renderDetails();
            });
        }
    }

    /**
     * Displays the selected preset's information.
     */
    private renderDetails(): void {
        this.detailEl.empty();

        this.previewComponent?.unload();
        this.previewComponent = undefined;

        if (!this.selectedPreset) {
            this.detailEl.createEl("p", {
                text: "Select a preset to view its details.",
                cls: "basalt-empty-message"
            });

            return;
        }

        const preset = this.selectedPreset;

        this.detailEl.createEl("h2", {
            text: preset.name
        });

        this.detailEl.createEl("p", {
            text: preset.description
        });

        this.detailEl.createEl("p", {
            text: `Category: ${preset.categoryName}`
        });

        // Tags
        const tagsEl = this.detailEl.createDiv({
            cls: "basalt-formula-tags"
        });

        for (const tag of preset.tags) {
            tagsEl.createEl("span", {
                text: tag,
                cls: "basalt-formula-tag"
            });
        }

        // Preview
        this.detailEl.createEl("h3", {
            text: "Preview"
        });

        const previewEl = this.detailEl.createDiv({
            cls: "basalt-formula-preview"
        });

        this.previewComponent = new Component();
        this.previewComponent.load();

        void MarkdownRenderer.render(
            this.app,
            `$$\n${preset.latex}\n$$`,
            previewEl,
            "",
            this.previewComponent
        );

        // LaTeX
        this.detailEl.createEl("h3", {
            text: "LaTeX"
        });

        const latexEl = this.detailEl.createEl("pre");

        latexEl.createEl("code", {
            text: preset.latex
        });

        // Import button
        const actionsEl = this.detailEl.createDiv({
            cls: "basalt-preset-actions"
        });

        const installed = this.presetManager.isInstalled(preset);

        new Setting(actionsEl)
            .addButton(button =>
                button
                    .setButtonText(
                        installed ? "Already Installed" : "Add to My Library"
                    )
                    .setCta()
                    .setDisabled(installed)
                    .onClick(() => {
                        void this.importSelected();
                    })
            );
    }

    /**
     * Imports the selected preset.
     */
    private async importSelected(): Promise<void> {
        if (!this.selectedPreset) {
            new Notice("Select a preset first.");
            return;
        }

        try {
            const added = await this.presetManager.addPreset(
                this.selectedPreset.id
            );

            if (!added) {
                new Notice("This preset is already installed.");
                this.renderDetails();
                return;
            }

            new Notice(
                `${this.selectedPreset.name} added to your library.`
            );

            this.onImported?.();

            this.renderPresetList();
            this.renderDetails();
        } catch (error) {
            console.error("Basalt preset import error:", error);

            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not import preset."
            );
        }
    }

    /**
     * Imports every available preset.
     */
    private async importAll(): Promise<void> {
        try {
            const count = await this.presetManager.addAllPresets();

            new Notice(
                count > 0
                    ? `${count} presets added to your library.`
                    : "All presets are already installed."
            );

            this.onImported?.();

            this.renderPresetList();
            this.renderDetails();
        } catch (error) {
            console.error("Basalt bulk preset import error:", error);

            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not import presets."
            );
        }
    }

    onClose(): void {
        this.previewComponent?.unload();
        this.previewComponent = undefined;

        this.contentEl.empty();
    }
}
