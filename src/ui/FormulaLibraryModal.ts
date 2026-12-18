
import {
    App,
    Editor,
    MarkdownView,
    MarkdownRenderer,
    Modal,
    Notice,
    Setting,
    Component
} from "obsidian";

import { Formula } from "../models/Formula";
import { FormulaManager } from "../core/FormulaManager";
import { PresetManager } from "../core/PresetManager";

import { FormulaEditorModal } from "./FormulaEditorModal";
import { CategoryManagerModal } from "./CategoryManagerModal";
import { PresetLibraryModal } from "./PresetLibraryModal";

export class FormulaLibraryModal extends Modal {
    private searchQuery = "";
    private selectedCategory = "all";
    private selectedFormula?: Formula;

    private insertionMode: "inline" | "block" = "block";

    private formulaListEl!: HTMLElement;
    private detailEl!: HTMLElement;
    private categoryDropdownEl!: HTMLElement;

    private previewComponent?: Component;

    private readonly editor?: Editor;

    constructor(
        app: App,
        private readonly manager: FormulaManager,
        editor?: Editor,
        private readonly presetManager?: PresetManager
    ) {
        super(app);
        this.editor = editor;
    }

    // ==========================================
    // EDITOR ACCESS
    // ==========================================

    /**
     * Gets the supplied editor or the currently active
     * Markdown editor in the workspace.
     */
    private getActiveEditor(): Editor | undefined {
        return (
            this.editor ??
            this.app.workspace.getActiveViewOfType(MarkdownView)?.editor
        );
    }

    // ==========================================
    // INITIALIZATION
    // ==========================================

    onOpen(): void {
        const { contentEl } = this;

        contentEl.empty();
        contentEl.addClass("basalt-library-modal");
        this.modalEl.addClass("basalt-wide-modal");

        // Header
        const header = contentEl.createDiv({
            cls: "basalt-library-header"
        });

        header.createEl("h2", {
            text: "Formula Library"
        });

        // Header actions
        new Setting(header)
            .addButton(button =>
                button
                    .setButtonText("Browse Presets")
                    .onClick(() => this.openPresetLibrary())
            )
            .addButton(button =>
                button
                    .setButtonText("Manage Categories")
                    .onClick(() => this.openCategoryManager())
            )
            .addButton(button =>
                button
                    .setButtonText("New Formula")
                    .setCta()
                    .onClick(() => this.openEditor())
            );

        // Search
        new Setting(contentEl)
            .setName("Search")
            .addText(text =>
                text
                    .setPlaceholder("Search formulas...")
                    .onChange(value => {
                        this.searchQuery = value;
                        this.refreshFormulaList();
                    })
            );

        // Category filter
        this.categoryDropdownEl = contentEl.createDiv();
        this.refreshCategoryDropdown();

        // Main layout
        const mainContainer = contentEl.createDiv({
            cls: "basalt-library-container"
        });

        this.formulaListEl = mainContainer.createDiv({
            cls: "basalt-formula-list"
        });

        this.detailEl = mainContainer.createDiv({
            cls: "basalt-formula-details"
        });

        this.refreshFormulaList();
        this.renderDetails();
    }

    // ==========================================
    // CATEGORY MANAGEMENT
    // ==========================================

    /**
     * Rebuilds the category dropdown using the latest categories.
     */
    private refreshCategoryDropdown(): void {
        this.categoryDropdownEl.empty();

        const categories = this.manager.getAllCategories();

        // Reset filter if its category no longer exists.
        if (
            this.selectedCategory !== "all" &&
            !categories.some(
                category => category.id === this.selectedCategory
            )
        ) {
            this.selectedCategory = "all";
        }

        new Setting(this.categoryDropdownEl)
            .setName("Category")
            .addDropdown(dropdown => {
                dropdown.addOption("all", "All categories");

                for (const category of categories) {
                    dropdown.addOption(
                        category.id,
                        category.name
                    );
                }

                dropdown
                    .setValue(this.selectedCategory)
                    .onChange(value => {
                        this.selectedCategory = value;
                        this.selectedFormula = undefined;

                        this.refreshFormulaList();
                        this.renderDetails();
                    });
            });
    }

    /**
     * Opens the category manager.
     */
    private openCategoryManager(): void {
        new CategoryManagerModal(
            this.app,
            this.manager,
            () => {
                this.refreshCategoryDropdown();
                this.refreshFormulaList();
                this.renderDetails();
            }
        ).open();
    }

    // ==========================================
    // PRESET MANAGEMENT
    // ==========================================

    /**
     * Opens the built-in preset library.
     */
    private openPresetLibrary(): void {
        if (!this.presetManager) {
            new Notice("Preset manager is unavailable.");
            return;
        }

        new PresetLibraryModal(
            this.app,
            this.presetManager,
            () => {
                this.refreshCategoryDropdown();
                this.refreshFormulaList();
                this.renderDetails();
            }
        ).open();
    }

    // ==========================================
    // FORMULA LIST
    // ==========================================

    /**
     * Refreshes the displayed formula list.
     */
    private refreshFormulaList(): void {
        this.formulaListEl.empty();

        let formulas = this.manager.searchFormulas(
            this.searchQuery
        );

        // Apply category filter.
        if (this.selectedCategory !== "all") {
            formulas = formulas.filter(
                formula => formula.category === this.selectedCategory
            );
        }

        if (formulas.length === 0) {
            this.formulaListEl.createEl("p", {
                text: "No formulas found.",
                cls: "basalt-empty-message"
            });

            return;
        }

        for (const formula of formulas) {
            const item = this.formulaListEl.createDiv({
                cls: "basalt-formula-item"
            });

            if (this.selectedFormula?.id === formula.id) {
                item.addClass("is-selected");
            }

            item.createEl("strong", {
                text: formula.name
            });

            item.createEl("small", {
                text: formula.description || "No description."
            });

            item.addEventListener("click", () => {
                this.selectedFormula = formula;

                this.refreshFormulaList();
                this.renderDetails();
            });
        }
    }

    // ==========================================
    // FORMULA DETAILS
    // ==========================================

    /**
     * Displays the selected formula's information and preview.
     */
    private renderDetails(): void {
        this.detailEl.empty();

        // Clean up the previous preview.
        if (this.previewComponent) {
            this.previewComponent.unload();
            this.previewComponent = undefined;
        }

        if (!this.selectedFormula) {
            this.detailEl.createEl("p", {
                text: "Select a formula to view its details.",
                cls: "basalt-empty-message"
            });

            return;
        }

        // Retrieve the latest formula data.
        const formula = this.manager.getFormulaById(
            this.selectedFormula.id
        );

        if (!formula) {
            this.selectedFormula = undefined;

            this.refreshFormulaList();

            this.detailEl.createEl("p", {
                text: "This formula could not be found."
            });

            return;
        }

        // Formula title
        this.detailEl.createEl("h2", {
            text: formula.name
        });

        // Description
        if (formula.description) {
            this.detailEl.createEl("p", {
                text: formula.description
            });
        }

        // Category
        const category = this.manager
            .getAllCategories()
            .find(item => item.id === formula.category);

        this.detailEl.createEl("p", {
            text: `Category: ${category?.name ?? "Unknown category"}`
        });

        // Tags
        if (formula.tags.length > 0) {
            const tagsEl = this.detailEl.createDiv({
                cls: "basalt-formula-tags"
            });

            for (const tag of formula.tags) {
                tagsEl.createEl("span", {
                    text: tag,
                    cls: "basalt-formula-tag"
                });
            }
        }

        // ======================================
        // LATEX PREVIEW
        // ======================================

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
            `$$\n${formula.latex}\n$$`,
            previewEl,
            "",
            this.previewComponent
        );

        // ======================================
        // RAW LATEX
        // ======================================

        this.detailEl.createEl("h3", {
            text: "LaTeX"
        });

        const latexEl = this.detailEl.createEl("pre");

        latexEl.createEl("code", {
            text: formula.latex
        });

        // ======================================
        // ACTIONS
        // ======================================

        const actionsEl = this.detailEl.createDiv({
            cls: "basalt-formula-actions"
        });

        // Insertion mode
        new Setting(actionsEl)
            .setName("Insertion mode")
            .setDesc("Choose how the formula is inserted into your note.")
            .addDropdown(dropdown => {
                dropdown.addOption("block", "Block equation");
                dropdown.addOption("inline", "Inline equation");

                dropdown
                    .setValue(this.insertionMode)
                    .onChange(value => {
                        if (value === "inline" || value === "block") {
                            this.insertionMode = value;
                        }
                    });
            });

        // Insert formula button
        new Setting(actionsEl)
            .addButton(button =>
                button
                    .setButtonText("Insert Formula")
                    .setCta()
                    .onClick(() => this.insertSelectedFormula())
            );

        // Edit and delete
        new Setting(actionsEl)
            .addButton(button =>
                button
                    .setButtonText("Edit")
                    .onClick(() => this.openEditor(formula))
            )
            .addButton(button =>
                button
                    .setButtonText("Delete")
                    .setWarning()
                    .onClick(() => {
                        void this.deleteSelectedFormula();
                    })
            );
    }

    // ==========================================
    // FORMULA EDITOR
    // ==========================================

    /**
     * Opens the formula editor.
     */
    private openEditor(formula?: Formula): void {
        new FormulaEditorModal(
            this.app,
            this.manager,
            formula,
            savedFormula => {
                this.selectedFormula = savedFormula;

                this.refreshFormulaList();
                this.renderDetails();
            }
        ).open();
    }

    // ==========================================
    // FORMULA INSERTION
    // ==========================================

    /**
     * Inserts the selected formula into the active Markdown editor.
     */
    private insertSelectedFormula(): void {
        const editor = this.getActiveEditor();

        if (!editor) {
            new Notice(
                "No active Markdown editor found. Open a Markdown note first."
            );
            return;
        }

        if (!this.selectedFormula) {
            new Notice("Select a formula first.");
            return;
        }

        try {
            this.manager.insertFormula(
                editor,
                this.selectedFormula.id,
                this.insertionMode
            );

            new Notice("Formula inserted successfully.");

            this.close();
        } catch (error) {
            console.error("Basalt insertion error:", error);

            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not insert formula."
            );
        }
    }

    // ==========================================
    // FORMULA DELETION
    // ==========================================

    /**
     * Deletes the selected formula.
     */
    private async deleteSelectedFormula(): Promise<void> {
        if (!this.selectedFormula) {
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete "${this.selectedFormula.name}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            const deleted = await this.manager.deleteFormula(
                this.selectedFormula.id
            );

            if (!deleted) {
                new Notice("Formula could not be found.");
                return;
            }

            new Notice("Formula deleted successfully.");

            this.selectedFormula = undefined;

            this.refreshFormulaList();
            this.renderDetails();
        } catch (error) {
            console.error("Basalt deletion error:", error);

            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not delete formula."
            );
        }
    }

    // ==========================================
    // CLEANUP
    // ==========================================

    onClose(): void {
        if (this.previewComponent) {
            this.previewComponent.unload();
            this.previewComponent = undefined;
        }

        this.contentEl.empty();
    }
}
