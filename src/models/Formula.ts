export interface Formula{
    id: string;
    
    name: string;
    description: string;

    category: string;
    tags: string[];

    latex: string;

    createdAt: number;
    updatedAt: number;
    
}

export type FormulaInput = Omit<
    Formula,
    "id" | "createdAt" | "updatedAt"
>;