"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnifeCreator = exports.RifleCreator = exports.PistolCreator = void 0;
const Weapon_1 = require("../../domain/models/Weapon");
const WeaponCreator_1 = require("./WeaponCreator");
class PistolCreator extends WeaponCreator_1.WeaponCreator {
    createWeapon(name = '9mm Pistol') {
        return new Weapon_1.Weapon(name, 'pistol', 25, 1.2);
    }
}
exports.PistolCreator = PistolCreator;
class RifleCreator extends WeaponCreator_1.WeaponCreator {
    createWeapon(name = 'Assault Rifle') {
        return new Weapon_1.Weapon(name, 'rifle', 40, 3.5);
    }
}
exports.RifleCreator = RifleCreator;
class KnifeCreator extends WeaponCreator_1.WeaponCreator {
    createWeapon(name = 'Combat Knife') {
        return new Weapon_1.Weapon(name, 'knife', 15, 0.5);
    }
}
exports.KnifeCreator = KnifeCreator;
