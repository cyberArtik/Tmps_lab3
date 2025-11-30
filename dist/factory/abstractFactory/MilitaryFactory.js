"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MilitaryFactory = void 0;
const Weapon_1 = require("../../domain/models/Weapon");
const Helmet_1 = require("../../domain/models/Helmet");
class MilitaryFactory {
    createWeapon() {
        return new Weapon_1.Weapon('Battle Rifle', 'rifle', 45, 4.0);
    }
    createHelmet() {
        return new Helmet_1.Helmet('Ballistic Helmet', 20, 1.8);
    }
}
exports.MilitaryFactory = MilitaryFactory;
