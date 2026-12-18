
import { MATHEMATICS_PRESETS } from "./mathematics";
import { PHYSICS_PRESETS } from "./physics";
import { CHEMISTRY_PRESETS } from "./chemistry";
import { IB_ALEVEL_EXPANSION_PRESETS } from "./ibALevelExpansion";
import { AP_PRESETS } from "./apPresets";


export {
    MATHEMATICS_PRESETS,
    PHYSICS_PRESETS,
    CHEMISTRY_PRESETS,
    IB_ALEVEL_EXPANSION_PRESETS,
    AP_PRESETS 
};

export const ALL_PRESETS = [
    ...MATHEMATICS_PRESETS,
    ...PHYSICS_PRESETS,
    ...CHEMISTRY_PRESETS,
    ...IB_ALEVEL_EXPANSION_PRESETS,
    ...AP_PRESETS 
];
