"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Weapon = void 0;
class Weapon {
    constructor(name, type, damage, weight, attachments = []) {
        this.name = name;
        this.type = type;
        this.damage = damage;
        this.weight = weight;
        this.attachments = attachments;
        this.id = Math.random().toString(36).slice(2, 9);
    }
    describe() {
        return `${this.name} (${this.type}) — dmg:${this.damage} w:${this.weight} atts:[${this.attachments.join(',')}]`;
    }
    clone() {
        // Prototype pattern: shallow copy is enough for primitive fields and attachments array copy
        return new Weapon(this.name + ' (copy)', this.type, this.damage, this.weight, [...this.attachments]);
    }
}
exports.Weapon = Weapon;
