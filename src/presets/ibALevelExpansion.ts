
import { FormulaPreset } from "./types";

export const IB_ALEVEL_EXPANSION_PRESETS: FormulaPreset[] = [
    // =========================================
    // MATHEMATICS — IB AA / IB AI / A-LEVEL
    // =========================================

    {
        id: "curriculum-math-chain-rule",
        name: "Chain Rule",
        description: "Differentiates composite functions.",
        categoryName: "Calculus",
        tags: ["IB", "IB AA", "IB HL", "A-Level", "9709", "Differentiation"],
        latex: String.raw`\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}`
    },
    {
        id: "curriculum-math-product-rule",
        name: "Product Rule",
        description: "Differentiates the product of two functions.",
        categoryName: "Calculus",
        tags: ["IB", "IB AA", "A-Level", "9709", "Differentiation"],
        latex: String.raw`\frac{d}{dx}(uv)=u\frac{dv}{dx}+v\frac{du}{dx}`
    },
    {
        id: "curriculum-math-quotient-rule",
        name: "Quotient Rule",
        description: "Differentiates the quotient of two functions.",
        categoryName: "Calculus",
        tags: ["IB", "IB AA", "IB HL", "A-Level", "9709"],
        latex: String.raw`\frac{d}{dx}\left(\frac{u}{v}\right)=\frac{v\frac{du}{dx}-u\frac{dv}{dx}}{v^2}`
    },
    {
        id: "curriculum-math-integration-by-parts",
        name: "Integration by Parts",
        description: "Integrates products of functions.",
        categoryName: "Calculus",
        tags: ["IB", "IB AA HL", "A-Level", "9709", "Integration"],
        latex: String.raw`\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx`
    },
    {
        id: "curriculum-math-substitution",
        name: "Integration by Substitution",
        description: "Transforms an integral using a substitution.",
        categoryName: "Calculus",
        tags: ["IB", "IB AA", "A-Level", "9709", "Integration"],
        latex: String.raw`\int f(g(x))g'(x)\,dx=\int f(u)\,du`
    },
    {
        id: "curriculum-math-binomial-probability",
        name: "Binomial Distribution",
        description: "Calculates the probability of exactly r successes in n independent trials.",
        categoryName: "Statistics",
        tags: ["IB", "IB AI", "IB AA HL", "A-Level", "9709", "Probability"],
        latex: String.raw`P(X=r)=\binom{n}{r}p^r(1-p)^{n-r}`
    },
    {
        id: "curriculum-math-normal-standardisation",
        name: "Normal Distribution Standardisation",
        description: "Converts a normally distributed variable into a standard normal variable.",
        categoryName: "Statistics",
        tags: ["IB", "IB AI", "IB AA", "A-Level", "9709", "Probability"],
        latex: String.raw`Z=\frac{X-\mu}{\sigma}`
    },
    {
        id: "curriculum-math-combinations",
        name: "Combinations",
        description: "Calculates the number of ways to select r objects from n objects without regard to order.",
        categoryName: "Statistics",
        tags: ["IB", "IB AI", "IB AA", "A-Level", "9709", "Combinatorics"],
        latex: String.raw`\binom{n}{r}=\frac{n!}{r!(n-r)!}`
    },
    {
        id: "curriculum-math-dot-product",
        name: "Vector Scalar Product",
        description: "Calculates the scalar product of two vectors using their magnitudes and included angle.",
        categoryName: "Geometry",
        tags: ["IB", "IB AA", "IB HL", "A-Level", "9709", "Vectors"],
        latex: String.raw`\mathbf{a}\cdot\mathbf{b}=|\mathbf{a}||\mathbf{b}|\cos\theta`
    },
    {
        id: "curriculum-math-sector-arc",
        name: "Arc Length and Sector Area",
        description: "Calculates arc length and sector area when the angle is measured in radians.",
        categoryName: "Geometry",
        tags: ["IB", "IB AA", "A-Level", "9709", "Circular Measure"],
        latex: String.raw`s=r\theta,\qquad A=\frac{1}{2}r^2\theta`
    },
    {
        id: "curriculum-math-complex-modulus",
        name: "Complex Number Modulus",
        description: "Calculates the modulus of a complex number.",
        categoryName: "Algebra",
        tags: ["IB", "IB AA HL", "A-Level", "9709", "Complex Numbers"],
        latex: String.raw`|z|=\sqrt{a^2+b^2},\qquad z=a+bi`
    },
    {
        id: "curriculum-math-geometric-series",
        name: "Infinite Geometric Series",
        description: "Calculates the sum of a convergent infinite geometric series.",
        categoryName: "Algebra",
        tags: ["IB", "IB AA", "IB AI", "A-Level", "9709", "Sequences"],
        latex: String.raw`S_\infty=\frac{a}{1-r},\qquad |r|<1`
    },

    // =========================================
    // PHYSICS — IB / A-LEVEL
    // =========================================

    {
        id: "curriculum-physics-momentum",
        name: "Linear Momentum",
        description: "Calculates the momentum of an object.",
        categoryName: "Mechanics",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Momentum"],
        latex: String.raw`p=mv`
    },
    {
        id: "curriculum-physics-impulse",
        name: "Impulse",
        description: "Relates impulse to the change in momentum.",
        categoryName: "Mechanics",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Momentum"],
        latex: String.raw`J=F\Delta t=\Delta p`
    },
    {
        id: "curriculum-physics-centripetal",
        name: "Centripetal Acceleration",
        description: "Calculates the acceleration of an object moving in a circular path.",
        categoryName: "Mechanics",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Circular Motion"],
        latex: String.raw`a=\frac{v^2}{r}=\omega^2r`
    },
    {
        id: "curriculum-physics-kinetic-energy",
        name: "Kinetic Energy",
        description: "Calculates the kinetic energy of a moving object.",
        categoryName: "Mechanics",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Energy"],
        latex: String.raw`E_k=\frac{1}{2}mv^2`
    },
    {
        id: "curriculum-physics-power",
        name: "Mechanical Power",
        description: "Relates power to work done per unit time and force multiplied by velocity.",
        categoryName: "Mechanics",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Energy"],
        latex: String.raw`P=\frac{W}{t}=Fv`
    },
    {
        id: "curriculum-physics-shm",
        name: "Simple Harmonic Motion",
        description: "Relates acceleration to displacement in simple harmonic motion.",
        categoryName: "Mechanics",
        tags: ["IB", "IB Physics HL", "A-Level", "9702", "Oscillations"],
        latex: String.raw`a=-\omega^2x`
    },
    {
        id: "curriculum-physics-wave-speed",
        name: "Wave Speed",
        description: "Relates wave speed to frequency and wavelength.",
        categoryName: "Waves",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Wave Properties"],
        latex: String.raw`v=f\lambda`
    },
    {
        id: "curriculum-physics-intensity",
        name: "Wave Intensity",
        description: "Relates intensity to power transferred per unit area.",
        categoryName: "Waves",
        tags: ["IB", "IB Physics", "A-Level", "9702", "Intensity"],
        latex: String.raw`I=\frac{P}{A}`
    },
    {
        id: "curriculum-physics-capacitor-energy",
        name: "Energy Stored in a Capacitor",
        description: "Calculates the energy stored in a charged capacitor.",
        categoryName: "Electromagnetism",
        tags: ["IB", "IB Physics HL", "A-Level", "9702", "Capacitance"],
        latex: String.raw`E=\frac{1}{2}CV^2=\frac{1}{2}QV=\frac{Q^2}{2C}`
    },
    {
        id: "curriculum-physics-magnetic-force",
        name: "Magnetic Force on a Current-Carrying Conductor",
        description: "Calculates the force on a conductor carrying current in a magnetic field.",
        categoryName: "Electromagnetism",
        tags: ["IB", "IB Physics HL", "A-Level", "9702", "Magnetism"],
        latex: String.raw`F=BIL\sin\theta`
    },
    {
        id: "curriculum-physics-photoelectric",
        name: "Photoelectric Equation",
        description: "Relates photon energy to work function and maximum photoelectron kinetic energy.",
        categoryName: "Atomic & Nuclear Physics",
        tags: ["IB", "IB Physics HL", "A-Level", "9702", "Quantum Physics"],
        latex: String.raw`hf=\phi+E_{k,\max}`
    },
    {
        id: "curriculum-physics-radioactive-decay",
        name: "Radioactive Decay",
        description: "Models the exponential decrease in the number of undecayed nuclei.",
        categoryName: "Atomic & Nuclear Physics",
        tags: ["IB", "IB Physics HL", "A-Level", "9702", "Nuclear Physics"],
        latex: String.raw`N=N_0e^{-\lambda t}`
    },

    // =========================================
    // CHEMISTRY — IB / A-LEVEL
    // =========================================

    {
        id: "curriculum-chemistry-ideal-gas",
        name: "Ideal Gas Equation",
        description: "Relates pressure, volume, amount of gas, and absolute temperature.",
        categoryName: "Stoichiometry",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Gases"],
        latex: String.raw`pV=nRT`
    },
    {
        id: "curriculum-chemistry-dilution",
        name: "Dilution Equation",
        description: "Relates concentration and volume before and after dilution.",
        categoryName: "Stoichiometry",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Solutions"],
        latex: String.raw`C_1V_1=C_2V_2`
    },
    {
        id: "curriculum-chemistry-enthalpy",
        name: "Enthalpy Change from Bond Energies",
        description: "Estimates reaction enthalpy using bonds broken and bonds formed.",
        categoryName: "Thermochemistry",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Energetics"],
        latex: String.raw`\Delta H=\sum E_{\text{bonds broken}}-\sum E_{\text{bonds formed}}`
    },
    {
        id: "curriculum-chemistry-calorimetry",
        name: "Calorimetry",
        description: "Calculates thermal energy transferred using mass, specific heat capacity, and temperature change.",
        categoryName: "Thermochemistry",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Energetics"],
        latex: String.raw`q=mc\Delta T`
    },
    {
        id: "curriculum-chemistry-rate",
        name: "Rate of Reaction",
        description: "Expresses reaction rate using the change in concentration over time.",
        categoryName: "Kinetics",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Reaction Rates"],
        latex: String.raw`\text{Rate}=-\frac{\Delta[\text{Reactant}]}{\Delta t}=\frac{\Delta[\text{Product}]}{\Delta t}`
    },
    {
        id: "curriculum-chemistry-arrhenius",
        name: "Arrhenius Equation",
        description: "Relates the rate constant to activation energy and temperature.",
        categoryName: "Kinetics",
        tags: ["IB", "IB Chemistry HL", "A-Level", "9701", "Activation Energy"],
        latex: String.raw`k=Ae^{-\frac{E_a}{RT}}`
    },
    {
        id: "curriculum-chemistry-kc",
        name: "Equilibrium Constant Kc",
        description: "Expresses the equilibrium concentration ratio for a reversible reaction.",
        categoryName: "Equilibrium",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Chemical Equilibrium"],
        latex: String.raw`K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b}`
    },
    {
        id: "curriculum-chemistry-ka",
        name: "Acid Dissociation Constant",
        description: "Expresses the equilibrium constant for the dissociation of a weak acid.",
        categoryName: "Acids & Bases",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Acid Equilibria"],
        latex: String.raw`K_a=\frac{[H^+][A^-]}{[HA]}`
    },
    {
        id: "curriculum-chemistry-ph",
        name: "pH and Hydrogen Ion Concentration",
        description: "Calculates pH from hydrogen ion concentration.",
        categoryName: "Acids & Bases",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "pH"],
        latex: String.raw`\mathrm{pH}=-\log_{10}[H^+]`
    },
    {
        id: "curriculum-chemistry-ph-buffer",
        name: "Henderson-Hasselbalch Equation",
        description: "Calculates the pH of a buffer solution using acid dissociation and concentration ratio.",
        categoryName: "Acids & Bases",
        tags: ["IB", "IB Chemistry HL", "A-Level", "9701", "Buffers"],
        latex: String.raw`\mathrm{pH}=\mathrm{p}K_a+\log_{10}\left(\frac{[A^-]}{[HA]}\right)`
    },
    {
        id: "curriculum-chemistry-faraday",
        name: "Faraday's Law of Electrolysis",
        description: "Relates the amount of substance formed during electrolysis to charge passed.",
        categoryName: "Electrochemistry",
        tags: ["IB", "IB Chemistry", "A-Level", "9701", "Electrolysis"],
        latex: String.raw`Q=It,\qquad n(e^-)=\frac{Q}{F}`
    },
    {
        id: "curriculum-chemistry-nernst",
        name: "Nernst Equation",
        description: "Relates electrode potential to standard potential and reaction quotient.",
        categoryName: "Electrochemistry",
        tags: ["IB", "IB Chemistry HL", "A-Level Extension", "Electrochemistry"],
        latex: String.raw`E=E^\circ-\frac{RT}{nF}\ln Q`
    }
];
