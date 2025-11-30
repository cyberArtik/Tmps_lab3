import { Weapon } from '../models/Weapon';

/**
 * DECORATOR PATTERN
 * 
 * Purpose: Allows adding new behaviors/features to weapons dynamically
 * without modifying the original Weapon class.
 * 
 * Use Case: Add attachments like scopes, silencers, extended magazines
 * to weapons without creating a subclass for every possible combination.
 */

// Component Interface - defines operations for objects that can have responsibilities added
export interface IWeaponComponent {
    describe(): string;
    getDamage(): number;
    getWeight(): number;
    getName(): string;
    getType(): string;
}

// Concrete Component - wraps the original Weapon object
export class WeaponComponent implements IWeaponComponent {
    constructor(private weapon: Weapon) {}

    describe(): string {
        return this.weapon.describe();
    }

    getDamage(): number {
        return this.weapon.damage;
    }

    getWeight(): number {
        return this.weapon.weight;
    }

    getName(): string {
        return this.weapon.name;
    }

    getType(): string {
        return this.weapon.type;
    }

    getWeapon(): Weapon {
        return this.weapon;
    }
}

// Abstract Decorator - maintains a reference to a Component object
export abstract class WeaponDecorator implements IWeaponComponent {
    constructor(protected component: IWeaponComponent) {}

    describe(): string {
        return this.component.describe();
    }

    getDamage(): number {
        return this.component.getDamage();
    }

    getWeight(): number {
        return this.component.getWeight();
    }

    getName(): string {
        return this.component.getName();
    }

    getType(): string {
        return this.component.getType();
    }
}

// Concrete Decorator: Scope Attachment
export class ScopeDecorator extends WeaponDecorator {
    describe(): string {
        return `${this.component.describe()} + [Scope: +15 dmg, +0.5kg]`;
    }

    getDamage(): number {
        return this.component.getDamage() + 15;
    }

    getWeight(): number {
        return this.component.getWeight() + 0.5;
    }
}

// Concrete Decorator: Silencer Attachment
export class SilencerDecorator extends WeaponDecorator {
    describe(): string {
        return `${this.component.describe()} + [Silencer: -5 dmg, +0.3kg, stealth]`;
    }

    getDamage(): number {
        return this.component.getDamage() - 5; // Reduces damage slightly
    }

    getWeight(): number {
        return this.component.getWeight() + 0.3;
    }
}

// Concrete Decorator: Extended Magazine
export class ExtendedMagDecorator extends WeaponDecorator {
    describe(): string {
        return `${this.component.describe()} + [Extended Mag: +5 dmg, +0.4kg]`;
    }

    getDamage(): number {
        return this.component.getDamage() + 5;
    }

    getWeight(): number {
        return this.component.getWeight() + 0.4;
    }
}

// Concrete Decorator: Laser Sight
export class LaserSightDecorator extends WeaponDecorator {
    describe(): string {
        return `${this.component.describe()} + [Laser Sight: +10 dmg, +0.2kg, accuracy]`;
    }

    getDamage(): number {
        return this.component.getDamage() + 10;
    }

    getWeight(): number {
        return this.component.getWeight() + 0.2;
    }
}

// Concrete Decorator: Foregrip
export class ForegripDecorator extends WeaponDecorator {
    describe(): string {
        return `${this.component.describe()} + [Foregrip: +3 dmg, +0.3kg, stability]`;
    }

    getDamage(): number {
        return this.component.getDamage() + 3;
    }

    getWeight(): number {
        return this.component.getWeight() + 0.3;
    }
}