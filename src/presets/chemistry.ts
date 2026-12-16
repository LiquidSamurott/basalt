
import { FormulaPreset } from "./types";

export const CHEMISTRY_PRESETS: FormulaPreset[] = [
    {
        id: "stoichiometry-moles",
        name: "Mole Calculation",
        description: "Calculates the amount of substance from mass and molar mass.",
        categoryName: "Stoichiometry",
        tags: ["moles", "mass", "stoichiometry"],
        latex: "n = \\frac{m}{M}"
    },
    {
        id: "stoichiometry-concentration",
        name: "Molar Concentration",
        description: "Calculates concentration from moles of solute and solution volume.",
        categoryName: "Stoichiometry",
        tags: ["concentration", "molarity", "solutions"],
        latex: "c = \\frac{n}{V}"
    },
    {
        id: "thermochemistry-heat",
        name: "Heat Transfer",
        description: "Calculates heat transferred during a temperature change.",
        categoryName: "Thermochemistry",
        tags: ["heat", "specific heat capacity"],
        latex: "q = mc\\Delta T"
    },
    {
        id: "thermochemistry-enthalpy",
        name: "Enthalpy Change",
        description: "Calculates reaction enthalpy using standard enthalpies of formation.",
        categoryName: "Thermochemistry",
        tags: ["enthalpy", "thermochemistry"],
        latex: "\\Delta H^\\circ_{\\mathrm{rxn}} = \\sum \\nu\\Delta H^\\circ_f(\\mathrm{products}) - \\sum \\nu\\Delta H^\\circ_f(\\mathrm{reactants})"
    },
    {
        id: "equilibrium-constant",
        name: "Equilibrium Constant",
        description: "Expresses the equilibrium constant using product and reactant concentrations.",
        categoryName: "Chemical Equilibrium",
        tags: ["equilibrium", "Kc", "reactions"],
        latex: "K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}"
    },
    {
        id: "equilibrium-ph",
        name: "pH",
        description: "Calculates pH from hydrogen ion concentration.",
        categoryName: "Chemical Equilibrium",
        tags: ["pH", "acids", "bases"],
        latex: "\\mathrm{pH} = -\\log_{10}[H^+]"
    }
];
