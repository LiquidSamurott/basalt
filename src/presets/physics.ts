
import { FormulaPreset } from "./types";

export const PHYSICS_PRESETS: FormulaPreset[] = [
    {
        id: "mechanics-newtons-second-law",
        name: "Newton's Second Law",
        description: "Relates net force, mass, and acceleration.",
        categoryName: "Mechanics",
        tags: ["newton", "force", "acceleration"],
        latex: "\\sum F = ma"
    },
    {
        id: "mechanics-kinematic-velocity",
        name: "Velocity-Time Equation",
        description: "Calculates final velocity under constant acceleration.",
        categoryName: "Mechanics",
        tags: ["kinematics", "velocity", "acceleration"],
        latex: "v = u + at"
    },
    {
        id: "mechanics-kinematic-displacement",
        name: "Displacement Equation",
        description: "Calculates displacement under constant acceleration.",
        categoryName: "Mechanics",
        tags: ["kinematics", "displacement"],
        latex: "s = ut + \\frac{1}{2}at^2"
    },
    {
        id: "thermodynamics-first-law",
        name: "First Law of Thermodynamics",
        description: "Relates internal energy change, heat, and work done on a system.",
        categoryName: "Thermodynamics",
        tags: ["thermodynamics", "energy", "heat"],
        latex: "\\Delta U = Q + W"
    },
    {
        id: "thermodynamics-ideal-gas",
        name: "Ideal Gas Law",
        description: "Relates pressure, volume, temperature, and amount of gas.",
        categoryName: "Thermodynamics",
        tags: ["thermodynamics", "gas", "ideal gas"],
        latex: "PV = nRT"
    },
    {
        id: "electromagnetism-ohms-law",
        name: "Ohm's Law",
        description: "Relates voltage, current, and resistance.",
        categoryName: "Electromagnetism",
        tags: ["electricity", "voltage", "current"],
        latex: "V = IR"
    },
    {
        id: "electromagnetism-coulombs-law",
        name: "Coulomb's Law",
        description: "Calculates the electrostatic force between two point charges.",
        categoryName: "Electromagnetism",
        tags: ["electricity", "electric force", "charges"],
        latex: "F = k_e\\frac{|q_1q_2|}{r^2}"
    }
];
