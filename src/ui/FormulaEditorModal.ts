
import {
    App,
    Modal,
    Notice,
    Setting,
    TextAreaComponent,
    MarkdownRenderer,
    Component
} from "obsidian";

import { Formula, FormulaInput } from "../models/Formula";
import { FormulaManager } from "../core/FormulaManager";

export class FormulaEditorModal extends Modal {
    private formula?: Formula;

    private name = "";
    private description = "";
    private category = "";
    private tags = "";
    private latex = "";

    private previewEl!: HTMLElement;
    private previewComponent?: Component;

    constructor(
        app: App,
        private readonly manager: FormulaManager,
        formula?: Formula,
        private readonly onSaved?: (savedFormula: Formula) => void
    ) {
        super(app);
        this.formula = formula;
    }

    onOpen(): void {
        const { contentEl, titleEl } = this;

        contentEl.empty();

        titleEl.setText(
            this.formula ? "Edit Formula" : "Create Formula"
        );

        this.name = this.formula?.name ?? "";
        this.description = this.formula?.description ?? "";
        this.category = this.formula?.category ?? "";
        this.tags = this.formula?.tags.join(", ") ?? "";
        this.latex = this.formula?.latex ?? "";

        contentEl.createEl("h2", {
            text: this.formula ? "Edit formula" : "New formula"
        });

        new Setting(contentEl)
            .setName("Formula name")
            .setDesc("Give your formula a recognizable name.")
            .addText(text =>
                text
                    .setPlaceholder("e.g. Power Rule")
                    .setValue(this.name)
                    .onChange(value => {
                        this.name = value;
                    })
            );

        new Setting(contentEl)
            .setName("Description")
            .setDesc("Explain what the formula represents.")
            .addTextArea(text =>
                text
                    .setPlaceholder("A rule for differentiating powers...")
                    .setValue(this.description)
                    .onChange(value => {
                        this.description = value;
                    })
            );

        const categories = this.manager.getAllCategories();

        new Setting(contentEl)
            .setName("Category")
            .setDesc("Choose the category for this formula.")
            .addDropdown(dropdown => {
                dropdown.addOption("", "Select a category");

                for (const category of categories) {
                    dropdown.addOption(
                        category.id,
                        category.name
                    );
                }

                dropdown
                    .setValue(this.category)
                    .onChange(value => {
                        this.category = value;
                    });
            });

        new Setting(contentEl)
            .setName("Tags")
            .setDesc("Separate tags with commas.")
            .addText(text =>
                text
                    .setPlaceholder("calculus, derivatives")
                    .setValue(this.tags)
                    .onChange(value => {
                        this.tags = value;
                    })
            );

        contentEl.createEl("h3", {
            text: "LaTeX"
        });

        const latexInput = new TextAreaComponent(contentEl)
            .setPlaceholder("\\frac{d}{dx}x^n = nx^{n-1}")
            .setValue(this.latex);

        latexInput.inputEl.addClass("basalt-latex-input");
        latexInput.inputEl.rows = 5;

        latexInput.onChange(value => {
            this.latex = value;
            void this.updatePreview();
        });

        contentEl.createEl("h3", {
            text: "Preview"
        });

        this.previewEl = contentEl.createDiv({
            cls: "basalt-formula-preview"
        });

        void this.updatePreview();

        new Setting(contentEl)
            .addButton(button =>
                button
                    .setButtonText("Cancel")
                    .onClick(() => {
                        this.close();
                    })
            )
            .addButton(button =>
                button
                    .setButtonText(
                        this.formula ? "Save changes" : "Create formula"
                    )
                    .setCta()
                    .onClick(() => {
                        void this.saveFormula();
                    })
            );
    }

    private async updatePreview(): Promise<void> {
        if (!this.previewEl) return;

        this.previewComponent?.unload();
        this.previewEl.empty();

        const latex = this.latex.trim();

        if (!latex) {
            this.previewEl.createEl("p", {
                text: "Your formula preview will appear here.",
                cls: "basalt-empty-preview"
            });

            return;
        }

        const component = new Component();
        this.previewComponent = component;
        component.load();

        await MarkdownRenderer.render(
            this.app,
            `$$\n${latex}\n$$`,
            this.previewEl,
            "",
            component
        );
    }

    private async saveFormula(): Promise<void> {
        const input: FormulaInput = {
            name: this.name.trim(),
            description: this.description.trim(),
            category: this.category,
            tags: this.tags
                .split(",")
                .map(tag => tag.trim())
                .filter(Boolean),
            latex: this.latex.trim()
        };

        try {
            let savedFormula: Formula;

            if (this.formula) {
                const updated = await this.manager.updateFormula(
                    this.formula.id,
                    input
                );

                if (!updated) {
                    throw new Error("Could not find the formula to update.");
                }

                savedFormula = updated;
                new Notice("Formula updated.");
            } else {
                savedFormula = await this.manager.createFormula(input);
                new Notice("Formula created.");
            }

            this.onSaved?.(savedFormula);
            this.close();
        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : "An unexpected error occurred.";

            new Notice(message);
        }
    }

    onClose(): void {
        this.previewComponent?.unload();
        this.previewComponent = undefined;
        this.contentEl.empty();
    }
}
