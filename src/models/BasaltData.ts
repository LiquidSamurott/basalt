
import { Formula } from "./Formula";
import { Category } from "./Category";

export interface BasaltData {
    version: number;
    formulas: Formula[];
    categories: Category[];
}

export const DEFAULT_BASALT_DATA: BasaltData = {
    version: 1,
    formulas: [],
    categories: []
};
