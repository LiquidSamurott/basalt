
import {
    App,
    Modal,
    Notice,
    Setting
} from "obsidian";

import { Category } from "../models/Category";
import { FormulaManager } from "../core/FormulaManager";

export class CategoryManagerModal extends Modal {
    private categoriesEl!: HTMLElement;

    constructor(
        app: App,
        private readonly manager: FormulaManager,
        private readonly onChanged?: () => void
    ) {
        super(app);
    }

    // --------------------------------------------------
    // Modal initialization
    // --------------------------------------------------

    onOpen(): void {
        this.contentEl.empty();
        this.titleEl.setText("Manage Categories");

        this.contentEl.createEl("h2", {
            text: "Your Categories"
        });

        // Create category
        new Setting(this.contentEl)
            .setName("Create category")
            .setDesc("Add a custom formula category.")
            .addButton(button =>
                button
                    .setButtonText("New Category")
                    .setCta()
                    .onClick(() => this.openCategoryEditor())
            );

        // Delete empty categories
        new Setting(this.contentEl)
            .setName("Delete all empty categories")
            .setDesc(
                "Remove all categories that contain no formulas. Categories containing formulas will be preserved."
            )
            .addButton(button =>
                button
                    .setButtonText("Delete empty categories")
                    .setWarning()
                    .onClick(() => {
                        this.confirmDeleteAllEmptyCategories();
                    })
            );

        this.categoriesEl = this.contentEl.createDiv();

        this.renderCategories();
    }

    // --------------------------------------------------
    // Category rendering
    // --------------------------------------------------

    private renderCategories(): void {
        this.categoriesEl.empty();

        const categories = this.manager.getAllCategories();

        if (categories.length === 0) {
            this.categoriesEl.createEl("p", {
                text: "You haven't created any categories yet."
            });
            return;
        }

        for (const category of categories) {
            const formulaCount = this.manager
                .getFormulasByCategory(category.id).length;

            const container = this.categoriesEl.createDiv({
                cls: "basalt-category-item"
            });

            container.createEl("h3", {
                text: category.name
            });

            container.createEl("p", {
                text: category.description || "No description."
            });

            container.createEl("small", {
                text: `${formulaCount} formula(s)`
            });

            const actions = container.createDiv({
                cls: "basalt-category-actions"
            });

            // Edit button
            const editButton = actions.createEl("button", {
                text: "Edit"
            });

            editButton.addEventListener("click", () => {
                this.openCategoryEditor(category);
            });

            // Delete button
            const deleteButton = actions.createEl("button", {
                text: "Delete"
            });

            deleteButton.addEventListener("click", () => {
                void this.deleteCategory(category);
            });
        }
    }

    // --------------------------------------------------
    // Category editor
    // --------------------------------------------------

    private openCategoryEditor(category?: Category): void {
        const modal = new Modal(this.app);

        modal.titleEl.setText(
            category ? "Edit Category" : "Create Category"
        );

        let name = category?.name ?? "";
        let description = category?.description ?? "";

        new Setting(modal.contentEl)
            .setName("Category name")
            .addText(text =>
                text
                    .setPlaceholder("e.g. Linear Algebra")
                    .setValue(name)
                    .onChange(value => name = value)
            );

        new Setting(modal.contentEl)
            .setName("Description")
            .addTextArea(text =>
                text
                    .setPlaceholder("Describe this category...")
                    .setValue(description)
                    .onChange(value => description = value)
            );

        new Setting(modal.contentEl)
            .addButton(button =>
                button
                    .setButtonText("Cancel")
                    .onClick(() => modal.close())
            )
            .addButton(button =>
                button
                    .setButtonText(category ? "Save" : "Create")
                    .setCta()
                    .onClick(async () => {
                        try {
                            const input = {
                                name: name.trim(),
                                description: description.trim()
                            };

                            if (category) {
                                await this.manager.updateCategory(
                                    category.id,
                                    input
                                );

                                new Notice("Category updated.");
                            } else {
                                await this.manager.createCategory(input);

                                new Notice("Category created.");
                            }

                            modal.close();
                            this.renderCategories();
                            this.onChanged?.();
                        } catch (error) {
                            new Notice(
                                error instanceof Error
                                    ? error.message
                                    : "Could not save category."
                            );
                        }
                    })
            );

        modal.open();
    }

    // --------------------------------------------------
    // Single category deletion
    // --------------------------------------------------

    private async deleteCategory(category: Category): Promise<void> {
        try {
            const deleted = await this.manager.deleteCategory(
                category.id
            );

            if (!deleted) {
                new Notice(
                    "Cannot delete a category containing formulas."
                );
                return;
            }

            new Notice("Category deleted.");

            this.renderCategories();
            this.onChanged?.();
        } catch (error) {
            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not delete category."
            );
        }
    }

    // --------------------------------------------------
    // Confirm bulk deletion
    // --------------------------------------------------

    private confirmDeleteAllEmptyCategories(): void {
        const modal = new Modal(this.app);

        modal.titleEl.setText("Delete Empty Categories");

        modal.contentEl.createEl("p", {
            text: "Are you sure you want to delete all empty categories?"
        });

        modal.contentEl.createEl("p", {
            text: "Categories containing formulas will be preserved. No formulas will be deleted."
        });

        new Setting(modal.contentEl)
            .addButton(button =>
                button
                    .setButtonText("Cancel")
                    .onClick(() => modal.close())
            )
            .addButton(button =>
                button
                    .setButtonText("Delete Empty Categories")
                    .setWarning()
                    .onClick(async () => {
                        modal.close();
                        await this.deleteAllEmptyCategories();
                    })
            );

        modal.open();
    }

    // --------------------------------------------------
    // Bulk deletion of empty categories
    // --------------------------------------------------

    private async deleteAllEmptyCategories(): Promise<void> {
        const categories = this.manager.getAllCategories();

        let deletedCount = 0;
        let preservedCount = 0;

        try {
            for (const category of categories) {
                const deleted = await this.manager.deleteCategory(
                    category.id
                );

                if (deleted) {
                    deletedCount++;
                } else {
                    preservedCount++;
                }
            }

            new Notice(
                `Deleted ${deletedCount} empty categor${deletedCount === 1 ? "y" : "ies"}. Preserved ${preservedCount} categor${preservedCount === 1 ? "y" : "ies"} containing formulas.`
            );

            this.renderCategories();
            this.onChanged?.();
        } catch (error) {
            new Notice(
                error instanceof Error
                    ? error.message
                    : "Could not delete empty categories."
            );

            this.renderCategories();
        }
    }

    // --------------------------------------------------
    // Modal cleanup
    // --------------------------------------------------

    onClose(): void {
        this.contentEl.empty();
    }
}
