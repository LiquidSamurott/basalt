
import { Editor } from "obsidian";

import { Formula, FormulaInput } from "../models/Formula";
import { Category, CategoryInput } from "../models/Category";
import { FormulaStorage } from "./FormulaStorage";

export class FormulaManager {
    constructor(
        private readonly storage: FormulaStorage
    ) {}

    // ==========================================
    // FORMULA LOOKUP
    // ==========================================

    getFormulaById(id: string): Formula | undefined {
        return this.storage.getFormula(id);
    }

    getFormula(id: string): Formula | undefined {
        return this.storage.getFormula(id);
    }

    // ==========================================
    // VALIDATION
    // ==========================================

    private validateFormula(input: FormulaInput): void {
        if (!input.name.trim()) {
            throw new Error("Formula name cannot be empty.");
        }

        if (!input.latex.trim()) {
            throw new Error("Formula LaTeX cannot be empty.");
        }

        if (!input.category.trim()) {
            throw new Error("Formula category is required.");
        }

        if (!this.storage.getCategory(input.category)) {
            throw new Error("Selected category does not exist.");
        }

        if (!Array.isArray(input.tags)) {
            throw new Error("Formula tags must be an array.");
        }

        if (!input.tags.every(tag => typeof tag === "string")) {
            throw new Error("Every formula tag must be a string.");
        }
    }

    private validateCategory(input: CategoryInput): void {
        if (!input.name.trim()) {
            throw new Error("Category name cannot be empty.");
        }
    }

    // ==========================================
    // DUPLICATE DETECTION
    // ==========================================

    private isDuplicateFormula(
        name: string,
        category: string,
        excludeId?: string
    ): boolean {
        return this.storage.getAllFormulas().some(formula =>
            formula.id !== excludeId &&
            formula.category === category &&
            formula.name.trim().toLowerCase() ===
                name.trim().toLowerCase()
        );
    }

    private isDuplicateCategory(
        name: string,
        excludeId?: string
    ): boolean {
        return this.storage.getAllCategories().some(category =>
            category.id !== excludeId &&
            category.name.trim().toLowerCase() ===
                name.trim().toLowerCase()
        );
    }

    // ==========================================
    // FORMULA MANAGEMENT
    // ==========================================

    getAllFormulas(): Formula[] {
        return this.storage.getAllFormulas();
    }

    async createFormula(input: FormulaInput): Promise<Formula> {
        this.validateFormula(input);

        if (this.isDuplicateFormula(input.name, input.category)) {
            throw new Error(
                "A formula with this name already exists in this category."
            );
        }

        return this.storage.createFormula({
            ...input,
            name: input.name.trim(),
            description: input.description.trim(),
            tags: input.tags.map(tag => tag.trim()).filter(Boolean)
        });
    }

    async updateFormula(
        id: string,
        updates: Partial<FormulaInput>
    ): Promise<Formula | undefined> {
        const existing = this.storage.getFormula(id);

        if (!existing) {
            throw new Error("Formula not found.");
        }

        const updated: FormulaInput = {
            name: updates.name ?? existing.name,
            description: updates.description ?? existing.description,
            category: updates.category ?? existing.category,
            tags: updates.tags ?? existing.tags,
            latex: updates.latex ?? existing.latex
        };

        this.validateFormula(updated);

        if (
            this.isDuplicateFormula(
                updated.name,
                updated.category,
                id
            )
        ) {
            throw new Error(
                "A formula with this name already exists in this category."
            );
        }

        return this.storage.updateFormula(id, {
            ...updates,
            name: updated.name.trim(),
            description: updated.description.trim(),
            tags: updated.tags.map(tag => tag.trim()).filter(Boolean)
        });
    }

    async deleteFormula(id: string): Promise<boolean> {
        if (!this.storage.getFormula(id)) {
            throw new Error("Formula not found.");
        }

        return this.storage.deleteFormula(id);
    }

    // ==========================================
    // SEARCH AND FILTERING
    // ==========================================

    searchFormulas(query: string): Formula[] {
        return this.storage.searchFormulas(query);
    }

    getFormulasByCategory(categoryId: string): Formula[] {
        return this.storage.getFormulasByCategory(categoryId);
    }

    // ==========================================
    // CATEGORY MANAGEMENT
    // ==========================================

    getAllCategories(): Category[] {
        return this.storage.getAllCategories();
    }

    getCategory(id: string): Category | undefined {
        return this.storage.getCategory(id);
    }

    async createCategory(
        input: CategoryInput
    ): Promise<Category> {
        this.validateCategory(input);

        if (this.isDuplicateCategory(input.name)) {
            throw new Error(
                "A category with this name already exists."
            );
        }

        return this.storage.createCategory({
            ...input,
            name: input.name.trim(),
            description: input.description.trim()
        });
    }

    async updateCategory(
        id: string,
        updates: Partial<CategoryInput>
    ): Promise<Category | undefined> {
        const existing = this.storage.getCategory(id);

        if (!existing) {
            throw new Error("Category not found.");
        }

        const updated: CategoryInput = {
            name: updates.name ?? existing.name,
            description: updates.description ?? existing.description
        };

        this.validateCategory(updated);

        if (this.isDuplicateCategory(updated.name, id)) {
            throw new Error(
                "A category with this name already exists."
            );
        }

        return this.storage.updateCategory(id, {
            ...updates,
            name: updated.name.trim(),
            description: updated.description.trim()
        });
    }

    async deleteCategory(id: string): Promise<boolean> {
        if (!this.storage.getCategory(id)) {
            throw new Error("Category not found.");
        }

        const deleted = await this.storage.deleteCategory(id);

        if (!deleted) {
            throw new Error(
                "Cannot delete a category containing formulas."
            );
        }

        return true;
    }

    // ==========================================
    // FORMULA INSERTION
    // ==========================================

    insertFormula(
        editor: Editor,
        formulaId: string,
        displayMode: "inline" | "block" = "block"
    ): void {
        const formula = this.storage.getFormula(formulaId);

        if (!formula) {
            throw new Error("Formula not found.");
        }

        const content = displayMode === "inline"
            ? `$${formula.latex}$`
            : `$$\n${formula.latex}\n$$`;

        editor.replaceSelection(content);
    }
}
