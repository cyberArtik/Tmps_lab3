"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeaponBuilder = void 0;
const Weapon_1 = require("../domain/models/Weapon");
class WeaponBuilder {
    constructor() {
        this.name = 'Unnamed';
        this.type = 'pistol';
        this.damage = 10;
        this.weight = 1.0;
        this.attachments = [];
    }
    setName(name) { this.name = name; return this; }
    setType(type) { this.type = type; return this; }
    setDamage(d) { this.damage = d; return this; }
    setWeight(w) { this.weight = w; return this; }
    addAttachment(a) { this.attachments.push(a); return this; }
    build() {
        return new Weapon_1.Weapon(this.name, this.type, this.damage, this.weight, [...this.attachments]);
    }
}
exports.WeaponBuilder = WeaponBuilder;
