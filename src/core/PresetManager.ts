
import { FormulaManager } from "./FormulaManager";
import { FormulaPreset } from "../presets/types";
import { ALL_PRESETS } from "../presets";

export class PresetManager {
    constructor(
        private readonly formulaManager: FormulaManager
    ) {}

    /**
     * Returns every available built-in preset.
     */
    getAllPresets(): FormulaPreset[] {
        return structuredClone(ALL_PRESETS);
    }

    /**
     * Checks whether a preset already exists in the user's library.
     */
    isInstalled(preset: FormulaPreset): boolean {
        const category = this.formulaManager
            .getAllCategories()
            .find(
                item =>
                    item.name.toLowerCase() ===
                    preset.categoryName.toLowerCase()
            );

        if (!category) return false;

        return this.formulaManager
            .getAllFormulas()
            .some(
                formula =>
                    formula.category === category.id &&
                    formula.name === preset.name &&
                    formula.latex === preset.latex
            );
    }

    /**
     * Ensures that the preset's category exists.
     */
    private async getOrCreateCategory(
        categoryName: string
    ): Promise<string> {
        const existingCategory = this.formulaManager
            .getAllCategories()
            .find(
                category =>
                    category.name.toLowerCase() ===
                    categoryName.toLowerCase()
            );

        if (existingCategory) {
            return existingCategory.id;
        }

        const category = await this.formulaManager.createCategory({
            name: categoryName,
            description: `Built-in formula category: ${categoryName}`
        });

        return category.id;
    }

    /**
     * Adds one preset to the user's personal library.
     * Returns false if it is already installed.
     */
    async addPreset(presetId: string): Promise<boolean> {
        const preset = ALL_PRESETS.find(
            item => item.id === presetId
        );

        if (!preset) {
            throw new Error("Preset not found.");
        }

        if (this.isInstalled(preset)) {
            return false;
        }

        const categoryId = await this.getOrCreateCategory(
            preset.categoryName
        );

        await this.formulaManager.createFormula({
            name: preset.name,
            description: preset.description,
            category: categoryId,
            tags: [...preset.tags],
            latex: preset.latex
        });

        return true;
    }

    /**
     * Adds every available preset to the user's library.
     * Already-installed presets are skipped.
     */
    async addAllPresets(): Promise<number> {
        let addedCount = 0;

        for (const preset of ALL_PRESETS) {
            const added = await this.addPreset(preset.id);

            if (added) {
                addedCount++;
            }
        }

        return addedCount;
    }
}
