
import { Formula, FormulaInput } from "../models/Formula";
import { Category, CategoryInput } from "../models/Category";
import {
    BasaltData,
    DEFAULT_BASALT_DATA
} from "../models/BasaltData";

type LoadData = () => Promise<unknown>;
type SaveData = (data: BasaltData) => Promise<void>;

function isRecord(value: unknown): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function isFormula(value: unknown): value is Formula {
    if (!isRecord(value)) return false;

    return (
        typeof value.id === "string" &&
        typeof value.name === "string" &&
        typeof value.description === "string" &&
        typeof value.category === "string" &&
        typeof value.latex === "string" &&
        Array.isArray(value.tags) &&
        value.tags.every(tag => typeof tag === "string") &&
        typeof value.createdAt === "number" &&
        Number.isFinite(value.createdAt) &&
        typeof value.updatedAt === "number" &&
        Number.isFinite(value.updatedAt)
    );
}

function isCategory(value: unknown): value is Category {
    if (!isRecord(value)) return false;

    return (
        typeof value.id === "string" &&
        typeof value.name === "string" &&
        typeof value.description === "string" &&
        typeof value.createdAt === "number" &&
        Number.isFinite(value.createdAt) &&
        typeof value.updatedAt === "number" &&
        Number.isFinite(value.updatedAt)
    );
}

export class FormulaStorage {
    private data: BasaltData = {
        ...DEFAULT_BASALT_DATA,
        formulas: [],
        categories: []
    };

    constructor(
        private readonly loadPluginData: LoadData,
        private readonly savePluginData: SaveData
    ) {}

    // ==========================================
    // INITIALIZATION
    // ==========================================

    async load(): Promise<void> {
        const savedData = await this.loadPluginData();

        if (!isRecord(savedData)) {
            this.data = {
                ...DEFAULT_BASALT_DATA,
                formulas: [],
                categories: []
            };
            return;
        }

        this.data = {
            version:
                typeof savedData.version === "number"
                    ? savedData.version
                    : DEFAULT_BASALT_DATA.version,

            formulas: Array.isArray(savedData.formulas)
                ? savedData.formulas.filter(isFormula)
                : [],

            categories: Array.isArray(savedData.categories)
                ? savedData.categories.filter(isCategory)
                : []
        };

        // Remove formulas referencing nonexistent categories.
        const categoryIds = new Set(
            this.data.categories.map(category => category.id)
        );

        this.data.formulas = this.data.formulas.filter(
            formula => categoryIds.has(formula.category)
        );
    }

    async save(): Promise<void> {
        await this.savePluginData(this.getData());
    }

    // ==========================================
    // FORMULA OPERATIONS
    // ==========================================

    getAllFormulas(): Formula[] {
        return structuredClone(this.data.formulas);
    }

    getFormula(id: string): Formula | undefined {
        const formula = this.data.formulas.find(
            formula => formula.id === id
        );

        return formula ? structuredClone(formula) : undefined;
    }

    async createFormula(input: FormulaInput): Promise<Formula> {
        const now = Date.now();

        const formula: Formula = {
            ...input,
            id: crypto.randomUUID(),
            createdAt: now,
            updatedAt: now
        };

        this.data.formulas.push(formula);

        await this.save();

        return structuredClone(formula);
    }

    async updateFormula(
        id: string,
        updates: Partial<FormulaInput>
    ): Promise<Formula | undefined> {
        const formula = this.data.formulas.find(
            formula => formula.id === id
        );

        if (!formula) return undefined;

        Object.assign(formula, updates, {
            updatedAt: Date.now()
        });

        await this.save();

        return structuredClone(formula);
    }

    async deleteFormula(id: string): Promise<boolean> {
        const initialLength = this.data.formulas.length;

        this.data.formulas = this.data.formulas.filter(
            formula => formula.id !== id
        );

        if (this.data.formulas.length === initialLength) {
            return false;
        }

        await this.save();

        return true;
    }

    async clearAllFormulas(): Promise<number> {
    const deletedCount = this.data.formulas.length;

    this.data.formulas = [];

    await this.save();

    return deletedCount;
    }

    // ==========================================
    // SEARCH AND FILTERING
    // ==========================================

    searchFormulas(query: string): Formula[] {
        const normalizedQuery = query.trim().toLowerCase();

        if (!normalizedQuery) {
            return this.getAllFormulas();
        }

        return this.data.formulas
            .filter(formula => {
                const content = [
                    formula.name,
                    formula.description,
                    formula.category,
                    formula.latex,
                    ...formula.tags
                ].join(" ").toLowerCase();

                return content.includes(normalizedQuery);
            })
            .map(formula => structuredClone(formula));
    }

    getFormulasByCategory(categoryId: string): Formula[] {
        return this.data.formulas
            .filter(formula => formula.category === categoryId)
            .map(formula => structuredClone(formula));
    }

    // ==========================================
    // CATEGORY OPERATIONS
    // ==========================================

    getAllCategories(): Category[] {
        return structuredClone(this.data.categories);
    }

    getCategory(id: string): Category | undefined {
        const category = this.data.categories.find(
            category => category.id === id
        );

        return category ? structuredClone(category) : undefined;
    }

    async createCategory(
        input: CategoryInput
    ): Promise<Category> {
        const now = Date.now();

        const category: Category = {
            ...input,
            id: crypto.randomUUID(),
            createdAt: now,
            updatedAt: now
        };

        this.data.categories.push(category);

        await this.save();

        return structuredClone(category);
    }

    async updateCategory(
        id: string,
        updates: Partial<CategoryInput>
    ): Promise<Category | undefined> {
        const category = this.data.categories.find(
            category => category.id === id
        );

        if (!category) return undefined;

        Object.assign(category, updates, {
            updatedAt: Date.now()
        });

        await this.save();

        return structuredClone(category);
    }

    async deleteCategory(id: string): Promise<boolean> {
        const hasFormulas = this.data.formulas.some(
            formula => formula.category === id
        );

        if (hasFormulas) return false;

        const initialLength = this.data.categories.length;

        this.data.categories = this.data.categories.filter(
            category => category.id !== id
        );

        if (this.data.categories.length === initialLength) {
            return false;
        }

        await this.save();

        return true;
    }

    // ==========================================
    // DATA ACCESS
    // ==========================================

    getData(): BasaltData {
        return structuredClone(this.data);
    }
}
