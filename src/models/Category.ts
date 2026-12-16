export interface Category{
    id: string;
    name: string;
    description: string;
    createdAt: number;
    updatedAt: number;
}

export type CategoryInput = Omit<
    Category,
    "id" | "createdAt" | "updatedAt"
>;