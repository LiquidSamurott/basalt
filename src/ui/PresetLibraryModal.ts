
import {
    App,
    Component,
    MarkdownRenderer,
    Modal,
    Notice
} from "obsidian";

import { FormulaPreset } from "../presets/types";
import { PresetManager } from "../core/PresetManager";

export class PresetLibraryModal extends Modal {
    private selectedPreset?: FormulaPreset;

    private presetListEl!: HTMLElement;
    private detailEl!: HTMLElement;
    private searchInput!: HTMLInputElement;
    private categorySelect!: HTMLSelectElement;
    private resultCountEl!: HTMLElement;

    private previewComponent?: Component;

    private searchQuery = "";
    private selectedCategory = "All";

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
        this.modalEl.addClass("basalt-wide-modal");
        contentEl.addClass("basalt-preset-modal");

        const presets = this.presetManager.getAllPresets();

        this.selectedPreset = presets[0];

        // Header
        const header = contentEl.createDiv({
            cls: "basalt-preset-header"
        });

        const heading = header.createDiv({
            cls: "basalt-preset-heading"
        });

        heading.createEl("h2", {
            text: "Preset Catalog"
        });

        heading.createEl("p", {
            text: "Explore mathematical and scientific formulas included with Basalt."
        });

        const headerActions = header.createDiv({
            cls: "basalt-preset-header-actions"
        });

        const restoreButton = headerActions.createEl("button", {
            text: "Restore Missing Presets",
            cls: "basalt-preset-restore-button"
        });

        restoreButton.addEventListener("click", () => {
            void this.restoreMissingPresets();
        });

        // Automatic installation notice
        const info = contentEl.createDiv({
            cls: "basalt-preset-info"
        });

        info.createSpan({
            text: "✓"
        });

        info.createSpan({
            text: "Built-in presets are included automatically in your formula library."
        });

        // Toolbar
        const toolbar = contentEl.createDiv({
            cls: "basalt-preset-toolbar"
        });

        this.searchInput = toolbar.createEl("input", {
            type: "search",
            placeholder: "Search formulas, descriptions, or tags...",
            cls: "basalt-preset-search"
        });

        this.searchInput.addEventListener("input", () => {
            this.searchQuery = this.searchInput.value.toLowerCase().trim();
            this.renderPresetList();
        });

        this.categorySelect = toolbar.createEl("select", {
            cls: "basalt-preset-category-filter"
        });

        this.categorySelect.createEl("option", {
            text: "All Categories",
            value: "All"
        });

        const categories = [
            ...new Set(presets.map(preset => preset.categoryName))
        ].sort();

        for (const category of categories) {
            this.categorySelect.createEl("option", {
                text: category,
                value: category
            });
        }

        this.categorySelect.addEventListener("change", () => {
            this.selectedCategory = this.categorySelect.value;
            this.renderPresetList();
        });

        // Main layout
        const mainContainer = contentEl.createDiv({
            cls: "basalt-preset-container"
        });

        const listPanel = mainContainer.createDiv({
            cls: "basalt-preset-list-panel"
        });

        const listHeader = listPanel.createDiv({
            cls: "basalt-preset-list-header"
        });

        listHeader.createEl("h3", {
            text: "Available Formulas"
        });

        this.resultCountEl = listHeader.createEl("span", {
            cls: "basalt-preset-count"
        });

        this.presetListEl = listPanel.createDiv({
            cls: "basalt-preset-list"
        });

        this.detailEl = mainContainer.createDiv({
            cls: "basalt-preset-details"
        });

        this.renderPresetList();
        this.renderDetails();
    }

    /**
     * Returns presets matching the current search and category.
     */
    private getFilteredPresets(): FormulaPreset[] {
        return this.presetManager.getAllPresets().filter(preset => {
            const matchesCategory =
                this.selectedCategory === "All" ||
                preset.categoryName === this.selectedCategory;

            const searchableText = [
                preset.name,
                preset.description,
                preset.categoryName,
                ...preset.tags
            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(this.searchQuery);

            return matchesCategory && matchesSearch;
        });
    }

    /**
     * Displays searchable preset cards.
     */
    private renderPresetList(): void {
        this.presetListEl.empty();

        const presets = this.getFilteredPresets();

        this.resultCountEl.setText(`${presets.length} formulas`);

        if (presets.length === 0) {
            this.presetListEl.createEl("p", {
                text: "No formulas match your search.",
                cls: "basalt-preset-empty"
            });
            return;
        }

        for (const preset of presets) {
            const installed = this.presetManager.isInstalled(preset);

            const item = this.presetListEl.createDiv({
                cls: "basalt-preset-card"
            });

            item.setAttribute("tabindex", "0");
            item.setAttribute("role", "button");

            if (this.selectedPreset?.id === preset.id) {
                item.addClass("is-selected");
            }

            const cardHeader = item.createDiv({
                cls: "basalt-preset-card-header"
            });

            cardHeader.createEl("strong", {
                text: preset.name,
                cls: "basalt-preset-card-name"
            });

            if (installed) {
                cardHeader.createSpan({
                    text: "✓ Installed",
                    cls: "basalt-preset-installed"
                });
            } else {
                cardHeader.createSpan({
                    text: "Not installed",
                    cls: "basalt-preset-not-installed"
                });
            }

            item.createEl("span", {
                text: preset.categoryName,
                cls: "basalt-preset-category"
            });

            item.createEl("p", {
                text: preset.description,
                cls: "basalt-preset-card-description"
            });

            item.addEventListener("click", () => {
                this.selectPreset(preset);
            });

            item.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    this.selectPreset(preset);
                }
            });
        }
    }

    /**
     * Selects a preset and updates the detail panel.
     */
    private selectPreset(preset: FormulaPreset): void {
        this.selectedPreset = preset;
        this.renderPresetList();
        this.renderDetails();
    }

    /**
     * Displays information about the selected formula.
     */
    private renderDetails(): void {
        this.detailEl.empty();

        this.previewComponent?.unload();
        this.previewComponent = undefined;

        if (!this.selectedPreset) {
            this.detailEl.createEl("p", {
                text: "Select a formula to explore its details.",
                cls: "basalt-preset-empty"
            });
            return;
        }

        const preset = this.selectedPreset;
        const installed = this.presetManager.isInstalled(preset);

        // Detail heading
        const heading = this.detailEl.createDiv({
            cls: "basalt-preset-detail-header"
        });

        heading.createEl("span", {
            text: preset.categoryName,
            cls: "basalt-preset-category"
        });

        heading.createEl("h2", {
            text: preset.name
        });

        this.detailEl.createEl("p", {
            text: preset.description,
            cls: "basalt-preset-detail-description"
        });

        // Tags
        if (preset.tags.length > 0) {
            const tagsEl = this.detailEl.createDiv({
                cls: "basalt-preset-tags"
            });

            for (const tag of preset.tags) {
                tagsEl.createSpan({
                    text: tag,
                    cls: "basalt-formula-tag"
                });
            }
        }

        // Formula preview
        this.detailEl.createEl("h3", {
            text: "Formula Preview",
            cls: "basalt-preset-section-title"
        });

        const previewEl = this.detailEl.createDiv({
            cls: "basalt-preset-preview"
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

        // LaTeX source
        const latexHeader = this.detailEl.createDiv({
            cls: "basalt-preset-latex-header"
        });

        latexHeader.createEl("h3", {
            text: "LaTeX Source"
        });

        const copyButton = latexHeader.createEl("button", {
            text: "Copy",
            cls: "basalt-preset-copy-button"
        });

        copyButton.addEventListener("click", () => {
            void navigator.clipboard.writeText(preset.latex)
                .then(() => new Notice("LaTeX copied to clipboard."))
                .catch(() => new Notice("Could not copy LaTeX."));
        });

        const latexEl = this.detailEl.createEl("pre", {
            cls: "basalt-preset-latex"
        });

        latexEl.createEl("code", {
            text: preset.latex
        });

        // Installation status
        const status = this.detailEl.createDiv({
            cls: installed
                ? "basalt-preset-detail-status is-installed"
                : "basalt-preset-detail-status is-missing"
        });

        status.setText(
            installed
                ? "✓ This formula is in your library."
                : "This formula is not currently in your library."
        );

        // Actions
        const actions = this.detailEl.createDiv({
            cls: "basalt-preset-actions"
        });

        const addButton = actions.createEl("button", {
            text: installed ? "Already in My Library" : "Add to My Library",
            cls: "basalt-preset-add-button"
        });

        if (installed) {
            addButton.disabled = true;
        } else {
            addButton.addClass("mod-cta");

            addButton.addEventListener("click", () => {
                void this.importSelected();
            });
        }
    }

    /**
     * Adds the selected preset to the user's library.
     */
    private async importSelected(): Promise<void> {
        if (!this.selectedPreset) return;

        try {
            const added = await this.presetManager.addPreset(
                this.selectedPreset.id
            );

            if (!added) {
                new Notice("This formula is already installed.");
                this.renderPresetList();
                this.renderDetails();
                return;
            }

            new Notice(`${this.selectedPreset.name} added to your library.`);

            this.onImported?.();

            this.renderPresetList();
            this.renderDetails();
        } catch (error) {
            console.error("Basalt preset import error:", error);

            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not add formula."
            );
        }
    }

    /**
     * Restores any missing built-in presets.
     */
    private async restoreMissingPresets(): Promise<void> {
        try {
            const count = await this.presetManager.addAllPresets();

            new Notice(
                count > 0
                    ? `${count} missing presets restored.`
                    : "Your formula library is already up to date."
            );

            this.onImported?.();

            this.renderPresetList();
            this.renderDetails();
        } catch (error) {
            console.error("Basalt preset restoration error:", error);

            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not restore presets."
            );
        }
    }

    onClose(): void {
        this.previewComponent?.unload();
        this.previewComponent = undefined;

        this.contentEl.empty();
    }
}
