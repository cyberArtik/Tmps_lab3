"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeaponCreator = void 0;
class WeaponCreator {
    orderWeapon(...args) {
        const w = this.createWeapon(...args);
        // common post-creation operations (validation, init)
        return w;
    }
}
exports.WeaponCreator = WeaponCreator;
