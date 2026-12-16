
import { FormulaPreset } from "./types";

import { MATHEMATICS_PRESETS } from "./mathematics";
import { PHYSICS_PRESETS } from "./physics";
import { CHEMISTRY_PRESETS } from "./chemistry";

export const ALL_PRESETS: FormulaPreset[] = [
    ...MATHEMATICS_PRESETS,
    ...PHYSICS_PRESETS,
    ...CHEMISTRY_PRESETS
];

export {
    MATHEMATICS_PRESETS,
    PHYSICS_PRESETS,
    CHEMISTRY_PRESETS
};
