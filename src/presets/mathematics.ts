
import { FormulaPreset } from "./types";

export const MATHEMATICS_PRESETS: FormulaPreset[] = [
    {
        id: "algebra-quadratic-formula",
        name: "Quadratic Formula",
        description: "Finds the roots of a quadratic equation.",
        categoryName: "Algebra",
        tags: ["algebra", "quadratic", "polynomials"],
        latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
    },
    {
        id: "algebra-difference-of-squares",
        name: "Difference of Squares",
        description: "Factors the difference between two squared terms.",
        categoryName: "Algebra",
        tags: ["algebra", "factoring", "identities"],
        latex: "a^2 - b^2 = (a-b)(a+b)"
    },
    {
        id: "geometry-pythagorean-theorem",
        name: "Pythagorean Theorem",
        description: "Relates the sides of a right triangle.",
        categoryName: "Geometry",
        tags: ["geometry", "triangles"],
        latex: "a^2 + b^2 = c^2"
    },
    {
        id: "geometry-circle-area",
        name: "Area of a Circle",
        description: "Calculates the area enclosed by a circle.",
        categoryName: "Geometry",
        tags: ["geometry", "circle", "area"],
        latex: "A = \\pi r^2"
    },
    {
        id: "trigonometry-sine-rule",
        name: "Sine Rule",
        description: "Relates the sides and angles of a triangle.",
        categoryName: "Trigonometry",
        tags: ["trigonometry", "triangles"],
        latex: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}"
    },
    {
        id: "trigonometry-cosine-rule",
        name: "Cosine Rule",
        description: "Relates three sides and one angle of a triangle.",
        categoryName: "Trigonometry",
        tags: ["trigonometry", "triangles"],
        latex: "c^2 = a^2 + b^2 - 2ab\\cos C"
    },
    {
        id: "calculus-power-rule",
        name: "Power Rule",
        description: "Differentiates a power function.",
        categoryName: "Calculus",
        tags: ["calculus", "derivatives"],
        latex: "\\frac{d}{dx}x^n = nx^{n-1}"
    },
    {
        id: "calculus-product-rule",
        name: "Product Rule",
        description: "Differentiates the product of two functions.",
        categoryName: "Calculus",
        tags: ["calculus", "derivatives"],
        latex: "\\frac{d}{dx}[f(x)g(x)] = f'(x)g(x) + f(x)g'(x)"
    },
    {
        id: "calculus-fundamental-theorem",
        name: "Fundamental Theorem of Calculus",
        description: "Connects definite integration and differentiation.",
        categoryName: "Calculus",
        tags: ["calculus", "integration"],
        latex: "\\int_a^b f(x)\\,dx = F(b)-F(a)"
    },
    {
        id: "statistics-mean",
        name: "Arithmetic Mean",
        description: "Calculates the average of a dataset.",
        categoryName: "Statistics",
        tags: ["statistics", "mean", "descriptive statistics"],
        latex: "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n}x_i"
    }
];
