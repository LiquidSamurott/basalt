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
    mySetting?: string;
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

        info.createEl("h2", {
            text: "Basalt"
        });

        info.createEl("p", {
            text: "Formula Library · Plugin Settings"
        });
    }

    private renderGeneral(containerEl: HTMLElement): void {
        new Setting(containerEl)
            .setName("General")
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
                "View the installation status of Basalt's built-in formula collections."
            )
            .setHeading();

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

        new Setting(containerEl)
            .setName("Browse presets")
            .setDesc(
                "Browse the available built-in presets and import individual formulas."
            )
            .addButton((button) =>
                button
                    .setButtonText("Browse presets")
                    .onClick(() => {
                        this.plugin.openPresetLibraryFromSettings();
                    })
            );
    }

    private renderLibraryMaintenance(containerEl: HTMLElement): void {
        new Setting(containerEl)
            .setName("Library maintenance")
            .setDesc(
                "Review your library and manage stored formulas."
            )
            .setHeading();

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
                            new FormulaWipeConfirmationModal(
                                this.app,
                                async () => {
                                    await this.plugin.wipeAllFormulas();
                                    this.display();
                                }
                            ).open();
                        })
                );
        }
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
            .setDesc("Information about your Basalt installation.")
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
}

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
                            console.error(
                                "Basalt formula wipe failed:",
                                error
                            );

                            new Notice(
                                "Could not delete formulas. See console for details."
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