
import { FormulaPreset } from "./types";

export const AP_PRESETS: FormulaPreset[] = [
    // =========================================
    // AP CALCULUS BC
    // =========================================

    {
        id: "ap-bc-lhopital",
        name: "L'Hôpital's Rule",
        description: "Evaluates suitable indeterminate limits using derivatives.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Limits", "Differentiation"],
        latex: String.raw`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`
    },
    {
        id: "ap-bc-implicit-differentiation",
        name: "Implicit Differentiation",
        description: "Differentiates an equation involving both x and y.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Differentiation"],
        latex: String.raw`\frac{d}{dx}F(x,y)=0,\qquad \frac{dy}{dx}=-\frac{F_x}{F_y}`
    },
    {
        id: "ap-bc-inverse-derivative",
        name: "Derivative of an Inverse Function",
        description: "Finds the derivative of an inverse function.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Differentiation"],
        latex: String.raw`(f^{-1})'(x)=\frac{1}{f'(f^{-1}(x))}`
    },
    {
        id: "ap-bc-logarithmic-differentiation",
        name: "Logarithmic Differentiation",
        description: "Differentiates functions by taking the natural logarithm of both sides.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Differentiation"],
        latex: String.raw`\frac{y'}{y}=\frac{d}{dx}\ln|y|`
    },
    {
        id: "ap-bc-average-value",
        name: "Average Value of a Function",
        description: "Calculates the average value of a continuous function over an interval.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Integration"],
        latex: String.raw`f_{\mathrm{avg}}=\frac{1}{b-a}\int_a^b f(x)\,dx`
    },
    {
        id: "ap-bc-accumulation",
        name: "Accumulation Function",
        description: "Represents accumulated change using a definite integral.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Integration", "FTC"],
        latex: String.raw`A(x)=\int_a^x f(t)\,dt,\qquad A'(x)=f(x)`
    },
    {
        id: "ap-bc-disk",
        name: "Disk Method",
        description: "Calculates the volume of a solid of revolution using circular cross-sections.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Applications of Integration"],
        latex: String.raw`V=\pi\int_a^b [R(x)]^2\,dx`
    },
    {
        id: "ap-bc-washer",
        name: "Washer Method",
        description: "Calculates the volume of a solid of revolution with a hole.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Applications of Integration"],
        latex: String.raw`V=\pi\int_a^b\left(R(x)^2-r(x)^2\right)\,dx`
    },
    {
        id: "ap-bc-cross-section",
        name: "Volume by Known Cross-Sections",
        description: "Calculates volume by integrating cross-sectional area.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Applications of Integration"],
        latex: String.raw`V=\int_a^b A(x)\,dx`
    },
    {
        id: "ap-bc-arc-length",
        name: "Arc Length",
        description: "Calculates the length of a differentiable curve.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Applications of Integration"],
        latex: String.raw`L=\int_a^b\sqrt{1+\left(\frac{dy}{dx}\right)^2}\,dx`
    },
    {
        id: "ap-bc-parametric-derivative",
        name: "Parametric First Derivative",
        description: "Finds dy/dx for a curve defined parametrically.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Parametric Equations"],
        latex: String.raw`\frac{dy}{dx}=\frac{dy/dt}{dx/dt}`
    },
    {
        id: "ap-bc-parametric-second-derivative",
        name: "Parametric Second Derivative",
        description: "Finds the second derivative of a parametric curve.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Parametric Equations"],
        latex: String.raw`\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}`
    },
    {
        id: "ap-bc-polar-area",
        name: "Area in Polar Coordinates",
        description: "Calculates the area enclosed by a polar curve.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Polar Coordinates"],
        latex: String.raw`A=\frac12\int_\alpha^\beta r(\theta)^2\,d\theta`
    },
    {
        id: "ap-bc-polar-slope",
        name: "Polar Slope",
        description: "Finds the Cartesian slope of a polar curve.",
        categoryName: "Calculus",
        tags: ["AP", "AP Calculus BC", "Polar Coordinates"],
        latex: String.raw`\frac{dy}{dx}=\frac{r'(\theta)\sin\theta+r(\theta)\cos\theta}{r'(\theta)\cos\theta-r(\theta)\sin\theta}`
    },
    {
        id: "ap-bc-taylor-polynomial",
        name: "Taylor Polynomial",
        description: "Approximates a function near x = a using derivatives.",
        categoryName: "Sequences & Series",
        tags: ["AP", "AP Calculus BC", "Taylor Series"],
        latex: String.raw`T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k`
    },
    {
        id: "ap-bc-maclaurin",
        name: "Maclaurin Series",
        description: "Represents a function as a Taylor series centered at zero.",
        categoryName: "Sequences & Series",
        tags: ["AP", "AP Calculus BC", "Maclaurin Series"],
        latex: String.raw`f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(0)}{n!}x^n`
    },
    {
        id: "ap-bc-geometric-series",
        name: "Geometric Power Series",
        description: "Represents a geometric series for absolute ratio less than one.",
        categoryName: "Sequences & Series",
        tags: ["AP", "AP Calculus BC", "Series"],
        latex: String.raw`\sum_{n=0}^{\infty}ar^n=\frac{a}{1-r},\qquad |r|<1`
    },
    {
        id: "ap-bc-ratio-test",
        name: "Ratio Test",
        description: "Tests absolute convergence or divergence of an infinite series.",
        categoryName: "Sequences & Series",
        tags: ["AP", "AP Calculus BC", "Series", "Convergence"],
        latex: String.raw`L=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|`
    },
    {
        id: "ap-bc-alternating-series",
        name: "Alternating Series Error Bound",
        description: "Bounds the error when approximating an alternating series with a partial sum.",
        categoryName: "Sequences & Series",
        tags: ["AP", "AP Calculus BC", "Series", "Error Bound"],
        latex: String.raw`|R_n|\leq |a_{n+1}|`
    },
    {
        id: "ap-bc-radius-convergence",
        name: "Radius of Convergence",
        description: "Uses the ratio test to determine a power series convergence radius.",
        categoryName: "Sequences & Series",
        tags: ["AP", "AP Calculus BC", "Power Series"],
        latex: String.raw`R=\frac{1}{\lim_{n\to\infty}|a_{n+1}/a_n|}`
    },

    // =========================================
    // AP PHYSICS C: MECHANICS
    // =========================================

    {
        id: "ap-pc-position-velocity",
        name: "Velocity from Position",
        description: "Finds instantaneous velocity by differentiating position.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Calculus", "Kinematics"],
        latex: String.raw`v(t)=\frac{dx}{dt}`
    },
    {
        id: "ap-pc-acceleration-velocity",
        name: "Acceleration from Velocity",
        description: "Finds instantaneous acceleration by differentiating velocity.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Calculus", "Kinematics"],
        latex: String.raw`a(t)=\frac{dv}{dt}=\frac{d^2x}{dt^2}`
    },
    {
        id: "ap-pc-velocity-integral",
        name: "Velocity from Acceleration",
        description: "Finds velocity from an acceleration function and initial velocity.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Calculus", "Kinematics"],
        latex: String.raw`v(t)=v_0+\int_{t_0}^{t}a(\tau)\,d\tau`
    },
    {
        id: "ap-pc-displacement-integral",
        name: "Displacement from Velocity",
        description: "Calculates displacement by integrating velocity over time.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Calculus", "Kinematics"],
        latex: String.raw`\Delta x=\int_{t_0}^{t_1}v(t)\,dt`
    },
    {
        id: "ap-pc-variable-work",
        name: "Work by a Variable Force",
        description: "Calculates work using a force integrated over displacement.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Calculus", "Work"],
        latex: String.raw`W=\int_{x_i}^{x_f}F_x(x)\,dx`
    },
    {
        id: "ap-pc-power-instantaneous",
        name: "Instantaneous Mechanical Power",
        description: "Calculates instantaneous power from force and velocity.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Power"],
        latex: String.raw`P=\mathbf{F}\cdot\mathbf{v}`
    },
    {
        id: "ap-pc-center-mass",
        name: "Center of Mass",
        description: "Finds the center of mass of a system of discrete particles.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics C: Mechanics", "Systems"],
        latex: String.raw`\mathbf{r}_{cm}=\frac{\sum_i m_i\mathbf{r}_i}{\sum_i m_i}`
    },
    {
        id: "ap-pc-angular-velocity",
        name: "Angular Velocity",
        description: "Relates angular velocity to the time derivative of angular position.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rotation"],
        latex: String.raw`\omega=\frac{d\theta}{dt}`
    },
    {
        id: "ap-pc-angular-acceleration",
        name: "Angular Acceleration",
        description: "Relates angular acceleration to the time derivative of angular velocity.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rotation"],
        latex: String.raw`\alpha=\frac{d\omega}{dt}`
    },
    {
        id: "ap-pc-torque",
        name: "Torque",
        description: "Calculates torque from the position vector and applied force.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rotation"],
        latex: String.raw`\boldsymbol{\tau}=\mathbf{r}\times\mathbf{F}`
    },
    {
        id: "ap-pc-rotational-newton",
        name: "Rotational Newton's Second Law",
        description: "Relates net torque to angular acceleration for a rigid body with constant moment of inertia.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rotation"],
        latex: String.raw`\sum\tau=I\alpha`
    },
    {
        id: "ap-pc-angular-momentum",
        name: "Angular Momentum",
        description: "Calculates angular momentum for a rigid body rotating about a fixed axis.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rotation"],
        latex: String.raw`L=I\omega`
    },
    {
        id: "ap-pc-rotational-energy",
        name: "Rotational Kinetic Energy",
        description: "Calculates the rotational kinetic energy of a rigid body.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rotation"],
        latex: String.raw`K_{\mathrm{rot}}=\frac12 I\omega^2`
    },
    {
        id: "ap-pc-rolling",
        name: "Rolling Without Slipping",
        description: "Relates translational and angular velocity for rolling without slipping.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics C: Mechanics", "Rolling"],
        latex: String.raw`v_{cm}=R\omega`
    },
    {
        id: "ap-pc-gravitational-potential",
        name: "Universal Gravitational Potential Energy",
        description: "Calculates gravitational potential energy for two masses separated by distance r.",
        categoryName: "Gravitation",
        tags: ["AP", "AP Physics C: Mechanics", "Gravity"],
        latex: String.raw`U=-\frac{GMm}{r}`
    },
    {
        id: "ap-pc-kepler-third",
        name: "Kepler's Third Law",
        description: "Relates orbital period to the semi-major axis for an orbit around a central mass.",
        categoryName: "Gravitation",
        tags: ["AP", "AP Physics C: Mechanics", "Orbital Motion"],
        latex: String.raw`T^2=\frac{4\pi^2a^3}{GM}`
    },
    {
        id: "ap-pc-shm-period-spring",
        name: "Mass-Spring Oscillation Period",
        description: "Calculates the period of an ideal mass-spring oscillator.",
        categoryName: "Oscillations",
        tags: ["AP", "AP Physics C: Mechanics", "SHM"],
        latex: String.raw`T=2\pi\sqrt{\frac{m}{k}}`
    },
    {
        id: "ap-pc-shm-energy",
        name: "Total Energy in Simple Harmonic Motion",
        description: "Calculates total mechanical energy in an ideal spring oscillator.",
        categoryName: "Oscillations",
        tags: ["AP", "AP Physics C: Mechanics", "SHM"],
        latex: String.raw`E=\frac12 kA^2`
    },

    // =========================================
    // AP PHYSICS C: ELECTRICITY AND MAGNETISM
    // =========================================

    {
        id: "ap-pcem-electric-field",
        name: "Electric Field Definition",
        description: "Defines electric field as force per unit positive test charge.",
        categoryName: "Electrostatics",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Electric Fields"],
        latex: String.raw`\mathbf{E}=\frac{\mathbf{F}}{q}`
    },
    {
        id: "ap-pcem-gauss",
        name: "Gauss's Law",
        description: "Relates electric flux through a closed surface to enclosed charge.",
        categoryName: "Electrostatics",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Electric Flux"],
        latex: String.raw`\oint_S\mathbf{E}\cdot d\mathbf{A}=\frac{Q_{\mathrm{enc}}}{\varepsilon_0}`
    },
    {
        id: "ap-pcem-electric-potential",
        name: "Electric Potential Difference",
        description: "Relates potential difference to the line integral of electric field.",
        categoryName: "Electrostatics",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Electric Potential"],
        latex: String.raw`\Delta V=-\int_a^b\mathbf{E}\cdot d\mathbf{l}`
    },
    {
        id: "ap-pcem-electric-potential-energy",
        name: "Electric Potential Energy",
        description: "Calculates potential energy of a charge in an electric potential.",
        categoryName: "Electrostatics",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Electric Potential"],
        latex: String.raw`U=qV`
    },
    {
        id: "ap-pcem-capacitance",
        name: "Capacitance Definition",
        description: "Relates stored charge to potential difference.",
        categoryName: "Capacitance",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Capacitors"],
        latex: String.raw`C=\frac{Q}{\Delta V}`
    },
    {
        id: "ap-pcem-parallel-plate",
        name: "Parallel-Plate Capacitance",
        description: "Calculates capacitance for ideal parallel plates in vacuum.",
        categoryName: "Capacitance",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Capacitors"],
        latex: String.raw`C=\frac{\varepsilon_0 A}{d}`
    },
    {
        id: "ap-pcem-rc-time-constant",
        name: "RC Time Constant",
        description: "Calculates the characteristic time constant of an RC circuit.",
        categoryName: "Electric Circuits",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Circuits"],
        latex: String.raw`\tau=RC`
    },
    {
        id: "ap-pcem-capacitor-charging",
        name: "Capacitor Charging",
        description: "Describes charge growth in a charging RC circuit.",
        categoryName: "Electric Circuits",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Circuits"],
        latex: String.raw`Q(t)=Q_{\max}\left(1-e^{-t/RC}\right)`
    },
    {
        id: "ap-pcem-capacitor-discharging",
        name: "Capacitor Discharging",
        description: "Describes charge decay in a discharging RC circuit.",
        categoryName: "Electric Circuits",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Circuits"],
        latex: String.raw`Q(t)=Q_0e^{-t/RC}`
    },
    {
        id: "ap-pcem-biotsavart",
        name: "Biot-Savart Law",
        description: "Calculates the magnetic field contribution from a current element.",
        categoryName: "Magnetism",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Magnetic Fields"],
        latex: String.raw`d\mathbf{B}=\frac{\mu_0}{4\pi}\frac{I\,d\mathbf{l}\times\hat{\mathbf{r}}}{r^2}`
    },
    {
        id: "ap-pcem-ampere",
        name: "Ampère's Law",
        description: "Relates the magnetic field circulation to enclosed current.",
        categoryName: "Magnetism",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Magnetic Fields"],
        latex: String.raw`\oint\mathbf{B}\cdot d\mathbf{l}=\mu_0 I_{\mathrm{enc}}`
    },
    {
        id: "ap-pcem-faraday",
        name: "Faraday's Law of Induction",
        description: "Relates induced electromotive force to the rate of change of magnetic flux.",
        categoryName: "Electromagnetic Induction",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Induction"],
        latex: String.raw`\mathcal{E}=-N\frac{d\Phi_B}{dt}`
    },
    {
        id: "ap-pcem-magnetic-flux",
        name: "Magnetic Flux",
        description: "Calculates magnetic flux through a flat surface in a uniform magnetic field.",
        categoryName: "Electromagnetic Induction",
        tags: ["AP", "AP Physics C: Electricity and Magnetism", "Magnetic Flux"],
        latex: String.raw`\Phi_B=BA\cos\theta`
    },

    // =========================================
    // AP PHYSICS 1
    // =========================================

    {
        id: "ap-p1-projectile-range",
        name: "Projectile Range",
        description: "Calculates horizontal range for ideal projectile motion with equal launch and landing heights.",
        categoryName: "Kinematics",
        tags: ["AP", "AP Physics 1", "Projectile Motion"],
        latex: String.raw`R=\frac{v_0^2\sin(2\theta)}{g}`
    },
    {
        id: "ap-p1-friction",
        name: "Kinetic Friction",
        description: "Calculates the magnitude of kinetic friction.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics 1", "Forces"],
        latex: String.raw`f_k=\mu_k N`
    },
    {
        id: "ap-p1-spring-force",
        name: "Hooke's Law",
        description: "Relates spring force to displacement from equilibrium.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics 1", "Springs"],
        latex: String.raw`F_s=-kx`
    },
    {
        id: "ap-p1-centripetal-force",
        name: "Centripetal Force",
        description: "Calculates the net radial force required for circular motion.",
        categoryName: "Mechanics",
        tags: ["AP", "AP Physics 1", "Circular Motion"],
        latex: String.raw`\sum F_r=\frac{mv^2}{r}`
    },
    {
        id: "ap-p1-torque",
        name: "Torque Magnitude",
        description: "Calculates torque from force, lever arm, and angle.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics 1", "Torque"],
        latex: String.raw`\tau=rF\sin\theta`
    },
    {
        id: "ap-p1-static-equilibrium",
        name: "Static Equilibrium",
        description: "Conditions for translational and rotational equilibrium.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics 1", "Equilibrium"],
        latex: String.raw`\sum\mathbf{F}=0,\qquad \sum\tau=0`
    },
    {
        id: "ap-p1-moment-inertia",
        name: "Moment of Inertia",
        description: "Calculates the moment of inertia for discrete point masses.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics 1", "Rotation"],
        latex: String.raw`I=\sum_i m_i r_i^2`
    },
    {
        id: "ap-p1-angular-momentum",
        name: "Angular Momentum of a Point Mass",
        description: "Calculates angular momentum for a particle moving relative to an origin.",
        categoryName: "Rotational Dynamics",
        tags: ["AP", "AP Physics 1", "Rotation"],
        latex: String.raw`\mathbf{L}=\mathbf{r}\times\mathbf{p}`
    },
    {
        id: "ap-p1-buoyancy",
        name: "Buoyant Force",
        description: "Calculates buoyant force from the weight of displaced fluid.",
        categoryName: "Fluids",
        tags: ["AP", "AP Physics 1", "Fluid Mechanics"],
        latex: String.raw`F_B=\rho_{\mathrm{fluid}}V_{\mathrm{displaced}}g`
    },
    {
        id: "ap-p1-continuity",
        name: "Continuity Equation",
        description: "Relates fluid speed and cross-sectional area for incompressible steady flow.",
        categoryName: "Fluids",
        tags: ["AP", "AP Physics 1", "Fluid Mechanics"],
        latex: String.raw`A_1v_1=A_2v_2`
    },
    {
        id: "ap-p1-bernoulli",
        name: "Bernoulli's Equation",
        description: "Relates pressure, speed, and height along an ideal streamline.",
        categoryName: "Fluids",
        tags: ["AP", "AP Physics 1", "Fluid Mechanics"],
        latex: String.raw`P+\frac12\rho v^2+\rho gh=\text{constant}`
    },

    // =========================================
    // AP PHYSICS 2
    // =========================================

    {
        id: "ap-p2-first-law",
        name: "First Law of Thermodynamics",
        description: "Relates internal energy change to heat added and work done by the system.",
        categoryName: "Thermodynamics",
        tags: ["AP", "AP Physics 2", "Thermal Physics"],
        latex: String.raw`\Delta U=Q-W`
    },
    {
        id: "ap-p2-ideal-gas",
        name: "Ideal Gas Law",
        description: "Relates pressure, volume, amount of gas, and absolute temperature.",
        categoryName: "Thermodynamics",
        tags: ["AP", "AP Physics 2", "Thermal Physics"],
        latex: String.raw`PV=nRT`
    },
    {
        id: "ap-p2-coulomb",
        name: "Coulomb's Law",
        description: "Calculates the electrostatic force between two point charges.",
        categoryName: "Electrostatics",
        tags: ["AP", "AP Physics 2", "Electricity"],
        latex: String.raw`F=k_e\frac{|q_1q_2|}{r^2}`
    },
    {
        id: "ap-p2-electric-potential",
        name: "Electric Potential of a Point Charge",
        description: "Calculates electric potential due to a point charge.",
        categoryName: "Electrostatics",
        tags: ["AP", "AP Physics 2", "Electricity"],
        latex: String.raw`V=k_e\frac{q}{r}`
    },
    {
        id: "ap-p2-ohm",
        name: "Ohm's Law",
        description: "Relates potential difference, current, and resistance.",
        categoryName: "Electric Circuits",
        tags: ["AP", "AP Physics 2", "Circuits"],
        latex: String.raw`V=IR`
    },
    {
        id: "ap-p2-resistivity",
        name: "Resistance and Resistivity",
        description: "Relates resistance to resistivity, length, and cross-sectional area.",
        categoryName: "Electric Circuits",
        tags: ["AP", "AP Physics 2", "Circuits"],
        latex: String.raw`R=\rho\frac{L}{A}`
    },
    {
        id: "ap-p2-electric-power",
        name: "Electric Power",
        description: "Calculates electrical power dissipated in a circuit element.",
        categoryName: "Electric Circuits",
        tags: ["AP", "AP Physics 2", "Circuits"],
        latex: String.raw`P=IV=I^2R=\frac{V^2}{R}`
    },
    {
        id: "ap-p2-magnetic-force",
        name: "Magnetic Force on a Moving Charge",
        description: "Calculates magnetic force on a charged particle moving through a magnetic field.",
        categoryName: "Magnetism",
        tags: ["AP", "AP Physics 2", "Magnetic Fields"],
        latex: String.raw`F_B=|q|vB\sin\theta`
    },
    {
        id: "ap-p2-lens",
        name: "Thin Lens Equation",
        description: "Relates focal length, object distance, and image distance.",
        categoryName: "Optics",
        tags: ["AP", "AP Physics 2", "Geometric Optics"],
        latex: String.raw`\frac{1}{f}=\frac{1}{d_o}+\frac{1}{d_i}`
    },
    {
        id: "ap-p2-magnification",
        name: "Linear Magnification",
        description: "Relates image height to object height and image distance to object distance.",
        categoryName: "Optics",
        tags: ["AP", "AP Physics 2", "Geometric Optics"],
        latex: String.raw`m=\frac{h_i}{h_o}=-\frac{d_i}{d_o}`
    },
    {
        id: "ap-p2-double-slit",
        name: "Double-Slit Interference",
        description: "Locates constructive interference fringes for a double-slit setup.",
        categoryName: "Waves",
        tags: ["AP", "AP Physics 2", "Wave Optics"],
        latex: String.raw`d\sin\theta=m\lambda`
    },
    {
        id: "ap-p2-photon-energy",
        name: "Photon Energy",
        description: "Relates photon energy to frequency and wavelength.",
        categoryName: "Modern Physics",
        tags: ["AP", "AP Physics 2", "Quantum Physics"],
        latex: String.raw`E=hf=\frac{hc}{\lambda}`
    },
    {
        id: "ap-p2-debroglie",
        name: "de Broglie Wavelength",
        description: "Relates a particle's momentum to its matter-wave wavelength.",
        categoryName: "Modern Physics",
        tags: ["AP", "AP Physics 2", "Quantum Physics"],
        latex: String.raw`\lambda=\frac{h}{p}`
    },

    // =========================================
    // AP CHEMISTRY
    // =========================================

    {
        id: "ap-chem-percent-composition",
        name: "Percent Composition",
        description: "Calculates the mass percentage of an element in a compound.",
        categoryName: "Stoichiometry",
        tags: ["AP", "AP Chemistry", "Composition"],
        latex: String.raw`\%\text{ element}=\frac{\text{mass of element}}{\text{mass of compound}}\times100\%`
    },
    {
        id: "ap-chem-molarity",
        name: "Molarity",
        description: "Calculates solution concentration in moles per liter.",
        categoryName: "Stoichiometry",
        tags: ["AP", "AP Chemistry", "Solutions"],
        latex: String.raw`M=\frac{n_{\mathrm{solute}}}{V_{\mathrm{solution}}}`
    },
    {
        id: "ap-chem-ph",
        name: "pH",
        description: "Calculates pH from hydrogen ion concentration.",
        categoryName: "Acids & Bases",
        tags: ["AP", "AP Chemistry", "Acid-Base Equilibrium"],
        latex: String.raw`\mathrm{pH}=-\log[H_3O^+]`
    },
    {
        id: "ap-chem-poh",
        name: "pOH",
        description: "Calculates pOH from hydroxide ion concentration.",
        categoryName: "Acids & Bases",
        tags: ["AP", "AP Chemistry", "Acid-Base Equilibrium"],
        latex: String.raw`\mathrm{pOH}=-\log[OH^-]`
    },
    {
        id: "ap-chem-water-equilibrium",
        name: "Ion-Product Constant of Water",
        description: "Relates hydronium and hydroxide concentrations in aqueous solution.",
        categoryName: "Acids & Bases",
        tags: ["AP", "AP Chemistry", "Acid-Base Equilibrium"],
        latex: String.raw`K_w=[H_3O^+][OH^-]`
    },
    {
        id: "ap-chem-ph-poh",
        name: "pH and pOH Relationship",
        description: "Relates pH and pOH at a specified temperature through the water ion-product constant.",
        categoryName: "Acids & Bases",
        tags: ["AP", "AP Chemistry", "Acid-Base Equilibrium"],
        latex: String.raw`\mathrm{pH}+\mathrm{pOH}=pK_w`
    },
    {
        id: "ap-chem-equilibrium-quotient",
        name: "Reaction Quotient Q",
        description: "Calculates the reaction quotient and compares it with the equilibrium constant.",
        categoryName: "Equilibrium",
        tags: ["AP", "AP Chemistry", "Chemical Equilibrium"],
        latex: String.raw`Q_c=\frac{[C]^c[D]^d}{[A]^a[B]^b}`
    },
    {
        id: "ap-chem-gibbs",
        name: "Gibbs Free Energy",
        description: "Relates Gibbs free energy change to enthalpy, temperature, and entropy.",
        categoryName: "Thermodynamics",
        tags: ["AP", "AP Chemistry", "Thermodynamics"],
        latex: String.raw`\Delta G=\Delta H-T\Delta S`
    },
    {
        id: "ap-chem-gibbs-equilibrium",
        name: "Gibbs Free Energy and Equilibrium",
        description: "Relates standard Gibbs free energy change to the equilibrium constant.",
        categoryName: "Thermodynamics",
        tags: ["AP", "AP Chemistry", "Thermodynamics"],
        latex: String.raw`\Delta G^\circ=-RT\ln K`
    },
    {
        id: "ap-chem-free-energy-nonstandard",
        name: "Gibbs Free Energy Under Nonstandard Conditions",
        description: "Relates Gibbs free energy change to the reaction quotient.",
        categoryName: "Thermodynamics",
        tags: ["AP", "AP Chemistry", "Thermodynamics"],
        latex: String.raw`\Delta G=\Delta G^\circ+RT\ln Q`
    },
    {
        id: "ap-chem-rate-law",
        name: "Rate Law",
        description: "Expresses reaction rate in terms of reactant concentrations and experimentally determined orders.",
        categoryName: "Kinetics",
        tags: ["AP", "AP Chemistry", "Chemical Kinetics"],
        latex: String.raw`\text{Rate}=k[A]^m[B]^n`
    },
    {
        id: "ap-chem-first-order",
        name: "First-Order Integrated Rate Law",
        description: "Relates reactant concentration to time for a first-order reaction.",
        categoryName: "Kinetics",
        tags: ["AP", "AP Chemistry", "Chemical Kinetics"],
        latex: String.raw`\ln[A]_t=-kt+\ln[A]_0`
    },
    {
        id: "ap-chem-first-order-half-life",
        name: "First-Order Half-Life",
        description: "Calculates the half-life of a first-order reaction.",
        categoryName: "Kinetics",
        tags: ["AP", "AP Chemistry", "Chemical Kinetics"],
        latex: String.raw`t_{1/2}=\frac{\ln2}{k}`
    },
    {
        id: "ap-chem-second-order",
        name: "Second-Order Integrated Rate Law",
        description: "Relates reactant concentration to time for a second-order reaction with one reactant.",
        categoryName: "Kinetics",
        tags: ["AP", "AP Chemistry", "Chemical Kinetics"],
        latex: String.raw`\frac{1}{[A]_t}=kt+\frac{1}{[A]_0}`
    },
    {
        id: "ap-chem-arrhenius-two-point",
        name: "Two-Point Arrhenius Equation",
        description: "Relates rate constants at two temperatures to activation energy.",
        categoryName: "Kinetics",
        tags: ["AP", "AP Chemistry", "Chemical Kinetics"],
        latex: String.raw`\ln\left(\frac{k_2}{k_1}\right)=-\frac{E_a}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)`
    },
    {
        id: "ap-chem-heat",
        name: "Heat Transfer",
        description: "Calculates heat transferred using mass, specific heat capacity, and temperature change.",
        categoryName: "Thermochemistry",
        tags: ["AP", "AP Chemistry", "Calorimetry"],
        latex: String.raw`q=mc\Delta T`
    },
    {
        id: "ap-chem-hess",
        name: "Hess's Law",
        description: "Calculates an overall enthalpy change by adding enthalpy changes of individual reactions.",
        categoryName: "Thermochemistry",
        tags: ["AP", "AP Chemistry", "Enthalpy"],
        latex: String.raw`\Delta H_{\mathrm{overall}}=\sum_i\Delta H_i`
    },
    {
        id: "ap-chem-formation-enthalpy",
        name: "Enthalpy of Reaction from Formation Enthalpies",
        description: "Calculates reaction enthalpy from standard enthalpies of formation.",
        categoryName: "Thermochemistry",
        tags: ["AP", "AP Chemistry", "Enthalpy"],
        latex: String.raw`\Delta H^\circ_{\mathrm{rxn}}=\sum n\Delta H_f^\circ(\mathrm{products})-\sum n\Delta H_f^\circ(\mathrm{reactants})`
    },
    {
        id: "ap-chem-electrochemical-cell",
        name: "Standard Cell Potential",
        description: "Calculates standard cell potential from standard reduction potentials.",
        categoryName: "Electrochemistry",
        tags: ["AP", "AP Chemistry", "Electrochemical Cells"],
        latex: String.raw`E^\circ_{\mathrm{cell}}=E^\circ_{\mathrm{cathode}}-E^\circ_{\mathrm{anode}}`
    },
    {
        id: "ap-chem-electron-charge",
        name: "Faraday's Constant and Charge",
        description: "Relates total charge to moles of electrons transferred.",
        categoryName: "Electrochemistry",
        tags: ["AP", "AP Chemistry", "Electrolysis"],
        latex: String.raw`Q=n(e^-)F`
    }
];
