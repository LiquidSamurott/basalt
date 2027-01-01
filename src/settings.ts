
import {
    App,
    Modal,
    Notice,
    PluginSettingTab,
    Setting
} from "obsidian";

import BasaltPlugin from "./main";

export interface BasaltSettings {
    enableFormulaWipe: boolean;
}

export const DEFAULT_SETTINGS: BasaltSettings = {
    enableFormulaWipe: true
};

export class BasaltSettingTab extends PluginSettingTab {
    plugin: BasaltPlugin;

    constructor(app: App, plugin: BasaltPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    /**
     * Obsidian 1.13.0+
     *
     * Declarative settings API.
     * On older versions, this method is simply never called.
     */
    getSettingDefinitions() {
        return [
            {
                name: "Formula library",
                desc: "Browse, edit, search, and insert formulas.",
                render: (setting: Setting) => {
                    setting.addButton((button) =>
                        button
                            .setButtonText("Open library")
                            .setCta()
                            .onClick(() => {
                                this.plugin.openFormulaLibraryFromSettings();
                            })
                    );
                }
            },

            {
                type: "group",
                heading: "Preset management",
                items: [
                    {
                        name: "Installation status",
                        desc: "Installation status of built-in formula collections.",
                        render: (setting: Setting) => {
                            this.renderPresetStatus(setting.controlEl);
                        }
                    },
                    {
                        name: "Browse presets",
                        desc: "Browse built-in presets and import individual formulas.",
                        render: (setting: Setting) => {
                            setting.addButton((button) =>
                                button
                                    .setButtonText("Browse presets")
                                    .onClick(() => {
                                        this.plugin.openPresetLibraryFromSettings();
                                    })
                            );
                        }
                    }
                ]
            },

            {
                type: "group",
                heading: "Library maintenance",
                items: [
                    {
                        name: "Library statistics",
                        desc: "Overview of your stored formulas and categories.",
                        render: (setting: Setting) => {
                            this.renderStatistics(setting.controlEl);
                        }
                    },
                    {
                        name: "Enable formula wipe",
                        desc: "Show the option to permanently delete every formula in your library.",
                        control: {
                            type: "toggle",
                            key: "enableFormulaWipe"
                        }
                    },
                    {
                        name: "Wipe all formulas",
                        desc: "Permanently delete all formulas, including custom formulas and imported presets. Categories will be preserved.",
                        visible: () => this.plugin.settings.enableFormulaWipe,
                        render: (setting: Setting) => {
                            setting.addButton((button) =>
                                button
                                    .setButtonText("Wipe formulas")
                                    .setWarning()
                                    .onClick(() => {
                                        this.openWipeConfirmation();
                                    })
                            );
                        }
                    }
                ]
            },

            {
                type: "group",
                heading: "About",
                items: [
                    {
                        name: "Version information",
                        desc: "Information about your current installation.",
                        render: (setting: Setting) => {
                            this.renderAbout(setting.controlEl);
                        }
                    }
                ]
            }
        ];
    }

    /**
     * Legacy settings interface.
     *
     * Used by Obsidian 1.5.0–1.12.x.
     * Retained as a compatibility fallback.
     */
    display(): void {
        const { containerEl } = this;

        containerEl.empty();
        containerEl.addClass("basalt-settings");

        this.renderHeader(containerEl);
        this.renderGeneral(containerEl);
        this.renderPresetManagement(containerEl);
        this.renderLibraryMaintenance(containerEl);
        this.renderAbout(containerEl);
    }

    // --------------------------------------------------
    // Shared rendering helpers
    // --------------------------------------------------

    private renderHeader(containerEl: HTMLElement): void {
        const header = containerEl.createDiv({
            cls: "basalt-settings-header"
        });

        const icon = header.createDiv({
            cls: "basalt-settings-icon"
        });

        icon.setText("Σ");

        const info = header.createDiv({
            cls: "basalt-settings-header-info"
        });

        new Setting(info)
            .setName("Configurations")
            .setHeading();

        info.createEl("p", {
            text: "Formula Library · Plugin Settings"
        });
    }

    private renderGeneral(containerEl: HTMLElement): void {
        new Setting(containerEl)
            .setName("Overview")
            .setDesc("Basic plugin information and behavior.")
            .setHeading();

        new Setting(containerEl)
            .setName("Formula library")
            .setDesc(
                "Open the formula library to browse, edit, search, and insert formulas."
            )
            .addButton((button) =>
                button
                    .setButtonText("Open library")
                    .setCta()
                    .onClick(() => {
                        this.plugin.openFormulaLibraryFromSettings();
                    })
            );
    }

    private renderPresetManagement(containerEl: HTMLElement): void {
        new Setting(containerEl)
            .setName("Preset management")
            .setDesc(
                "View the installation status of built-in formula collections."
            )
            .setHeading();

        this.renderPresetStatus(containerEl);

        new Setting(containerEl)
            .setName("Browse presets")
            .setDesc(
                "Browse available built-in presets and import individual formulas."
            )
            .addButton((button) =>
                button
                    .setButtonText("Browse presets")
                    .onClick(() => {
                        this.plugin.openPresetLibraryFromSettings();
                    })
            );
    }

    private renderPresetStatus(containerEl: HTMLElement): void {
        const overview = this.plugin.getSettingsOverview();

        const statusContainer = containerEl.createDiv({
            cls: "basalt-preset-status-list"
        });

        for (const collection of overview.collections) {
            const item = statusContainer.createDiv({
                cls: "basalt-preset-status-item"
            });

            const details = item.createDiv({
                cls: "basalt-preset-status-details"
            });

            details.createEl("strong", {
                text: collection.name
            });

            details.createEl("small", {
                text: `${collection.installedCount} of ${collection.totalCount} presets installed`
            });

            const status = item.createDiv({
                cls: "basalt-preset-status-badge"
            });

            if (collection.installedCount === collection.totalCount) {
                status.setText("Complete");
                status.addClass("is-complete");
            } else if (collection.installedCount > 0) {
                status.setText("Partial");
                status.addClass("is-partial");
            } else {
                status.setText("Not installed");
                status.addClass("is-empty");
            }
        }
    }

    private renderLibraryMaintenance(containerEl: HTMLElement): void {
        new Setting(containerEl)
            .setName("Library maintenance")
            .setDesc("Review your library and manage stored formulas.")
            .setHeading();

        this.renderStatistics(containerEl);

        new Setting(containerEl)
            .setName("Enable formula wipe")
            .setDesc(
                "Show the option to manually delete every formula in your library. This is enabled by default."
            )
            .addToggle((toggle) =>
                toggle
                    .setValue(this.plugin.settings.enableFormulaWipe)
                    .onChange(async (value) => {
                        this.plugin.settings.enableFormulaWipe = value;
                        await this.plugin.saveSettings();
                        this.display();
                    })
            );

        if (this.plugin.settings.enableFormulaWipe) {
            new Setting(containerEl)
                .setName("Wipe all formulas")
                .setDesc(
                    "Permanently delete all formulas, including custom formulas and imported presets. Categories will be preserved."
                )
                .addButton((button) =>
                    button
                        .setButtonText("Wipe formulas")
                        .setWarning()
                        .onClick(() => {
                            this.openWipeConfirmation();
                        })
                );
        }
    }

    private renderStatistics(containerEl: HTMLElement): void {
        const overview = this.plugin.getSettingsOverview();

        const statistics = containerEl.createDiv({
            cls: "basalt-statistics-grid"
        });

        this.addStatistic(
            statistics,
            "Formulas",
            overview.formulaCount.toString()
        );

        this.addStatistic(
            statistics,
            "Categories",
            overview.categoryCount.toString()
        );

        this.addStatistic(
            statistics,
            "Custom formulas",
            overview.customFormulaCount.toString()
        );
    }

    private addStatistic(
        container: HTMLElement,
        label: string,
        value: string
    ): void {
        const card = container.createDiv({
            cls: "basalt-statistic-card"
        });

        card.createEl("strong", {
            text: value
        });

        card.createEl("small", {
            text: label
        });
    }

    private renderAbout(containerEl: HTMLElement): void {
        new Setting(containerEl)
            .setName("About")
            .setDesc("Information about your installation.")
            .setHeading();

        const about = containerEl.createDiv({
            cls: "basalt-about"
        });

        const version = this.plugin.manifest.version;

        const versionRow = about.createDiv({
            cls: "basalt-about-row"
        });

        versionRow.createSpan({
            text: "Version"
        });

        versionRow.createEl("strong", {
            text: version
        });

        const pluginRow = about.createDiv({
            cls: "basalt-about-row"
        });

        pluginRow.createSpan({
            text: "Plugin"
        });

        pluginRow.createEl("strong", {
            text: "Basalt Formula Library"
        });
    }

    // --------------------------------------------------
    // Shared actions
    // --------------------------------------------------

    private openWipeConfirmation(): void {
        new FormulaWipeConfirmationModal(
            this.app,
            async () => {
                await this.plugin.wipeAllFormulas();

                // Refresh the settings interface.
                this.display();
            }
        ).open();
    }

    /**
     * Detects the declarative settings API without directly
     * depending on it on older application versions.
     */
    private supportsDeclarativeSettings(): boolean {
        return typeof (this as unknown as {
            update?: () => void;
        }).update === "function";
    }
}

// --------------------------------------------------
// Formula wipe confirmation modal
// --------------------------------------------------

class FormulaWipeConfirmationModal extends Modal {
    private readonly onConfirm: () => Promise<void>;

    constructor(app: App, onConfirm: () => Promise<void>) {
        super(app);
        this.onConfirm = onConfirm;
    }

    onOpen(): void {
        const { contentEl } = this;

        contentEl.empty();

        contentEl.createEl("h2", {
            text: "Delete all formulas?"
        });

        contentEl.createEl("p", {
            text:
                "This permanently deletes every formula in your Basalt library, including imported presets and custom formulas."
        });

        contentEl.createEl("p", {
            text:
                "Your categories will remain intact. This action cannot be undone."
        });

        new Setting(contentEl)
            .addButton((button) =>
                button
                    .setButtonText("Cancel")
                    .onClick(() => this.close())
            )
            .addButton((button) =>
                button
                    .setButtonText("Delete all formulas")
                    .setWarning()
                    .onClick(async () => {
                        button.setDisabled(true);

                        try {
                            await this.onConfirm();
                            this.close();
                        } catch (error) {
                            new Notice(
                                error instanceof Error
                                    ? `Could not delete formulas: ${error.message}`
                                    : "Could not delete formulas."
                            );

                            button.setDisabled(false);
                        }
                    })
            );
    }

    onClose(): void {
        this.contentEl.empty();
    }
}
