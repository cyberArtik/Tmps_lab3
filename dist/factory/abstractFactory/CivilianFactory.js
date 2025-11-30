"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CivilianFactory = void 0;
const Weapon_1 = require("../../domain/models/Weapon");
const Helmet_1 = require("../../domain/models/Helmet");
class CivilianFactory {
    createWeapon() {
        return new Weapon_1.Weapon('Civilian Pistol', 'pistol', 20, 1.1);
    }
    createHelmet() {
        return new Helmet_1.Helmet('Light Helmet', 5, 0.8);
    }
}
exports.CivilianFactory = CivilianFactory;
