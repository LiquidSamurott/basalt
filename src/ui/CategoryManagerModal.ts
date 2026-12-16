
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

    onOpen(): void {
        this.contentEl.empty();
        this.titleEl.setText("Manage Categories");

        this.contentEl.createEl("h2", {
            text: "Your Categories"
        });

        new Setting(this.contentEl)
            .setName("Create category")
            .setDesc("Add a custom formula category.")
            .addButton(button =>
                button
                    .setButtonText("New Category")
                    .setCta()
                    .onClick(() => this.openCategoryEditor())
            );

        this.categoriesEl = this.contentEl.createDiv();

        this.renderCategories();
    }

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

            const editButton = actions.createEl("button", {
                text: "Edit"
            });

            editButton.addEventListener("click", () => {
                this.openCategoryEditor(category);
            });

            const deleteButton = actions.createEl("button", {
                text: "Delete"
            });

            deleteButton.addEventListener("click", () => {
                void this.deleteCategory(category);
            });
        }
    }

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

    onClose(): void {
        this.contentEl.empty();
    }
}
