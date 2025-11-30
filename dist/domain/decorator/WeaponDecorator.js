"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForegripDecorator = exports.LaserSightDecorator = exports.ExtendedMagDecorator = exports.SilencerDecorator = exports.ScopeDecorator = exports.WeaponDecorator = exports.WeaponComponent = void 0;
// Concrete Component - wraps the original Weapon object
class WeaponComponent {
    constructor(weapon) {
        this.weapon = weapon;
    }
    describe() {
        return this.weapon.describe();
    }
    getDamage() {
        return this.weapon.damage;
    }
    getWeight() {
        return this.weapon.weight;
    }
    getName() {
        return this.weapon.name;
    }
    getType() {
        return this.weapon.type;
    }
    getWeapon() {
        return this.weapon;
    }
}
exports.WeaponComponent = WeaponComponent;
// Abstract Decorator - maintains a reference to a Component object
class WeaponDecorator {
    constructor(component) {
        this.component = component;
    }
    describe() {
        return this.component.describe();
    }
    getDamage() {
        return this.component.getDamage();
    }
    getWeight() {
        return this.component.getWeight();
    }
    getName() {
        return this.component.getName();
    }
    getType() {
        return this.component.getType();
    }
}
exports.WeaponDecorator = WeaponDecorator;
// Concrete Decorator: Scope Attachment
class ScopeDecorator extends WeaponDecorator {
    describe() {
        return `${this.component.describe()} + [Scope: +15 dmg, +0.5kg]`;
    }
    getDamage() {
        return this.component.getDamage() + 15;
    }
    getWeight() {
        return this.component.getWeight() + 0.5;
    }
}
exports.ScopeDecorator = ScopeDecorator;
// Concrete Decorator: Silencer Attachment
class SilencerDecorator extends WeaponDecorator {
    describe() {
        return `${this.component.describe()} + [Silencer: -5 dmg, +0.3kg, stealth]`;
    }
    getDamage() {
        return this.component.getDamage() - 5; // Reduces damage slightly
    }
    getWeight() {
        return this.component.getWeight() + 0.3;
    }
}
exports.SilencerDecorator = SilencerDecorator;
// Concrete Decorator: Extended Magazine
class ExtendedMagDecorator extends WeaponDecorator {
    describe() {
        return `${this.component.describe()} + [Extended Mag: +5 dmg, +0.4kg]`;
    }
    getDamage() {
        return this.component.getDamage() + 5;
    }
    getWeight() {
        return this.component.getWeight() + 0.4;
    }
}
exports.ExtendedMagDecorator = ExtendedMagDecorator;
// Concrete Decorator: Laser Sight
class LaserSightDecorator extends WeaponDecorator {
    describe() {
        return `${this.component.describe()} + [Laser Sight: +10 dmg, +0.2kg, accuracy]`;
    }
    getDamage() {
        return this.component.getDamage() + 10;
    }
    getWeight() {
        return this.component.getWeight() + 0.2;
    }
}
exports.LaserSightDecorator = LaserSightDecorator;
// Concrete Decorator: Foregrip
class ForegripDecorator extends WeaponDecorator {
    describe() {
        return `${this.component.describe()} + [Foregrip: +3 dmg, +0.3kg, stability]`;
    }
    getDamage() {
        return this.component.getDamage() + 3;
    }
    getWeight() {
        return this.component.getWeight() + 0.3;
    }
}
exports.ForegripDecorator = ForegripDecorator;
