import { Weapon, WeaponType } from '../models/Weapon';

/**
 * ADAPTER PATTERN
 * 
 * Purpose: Allows integration of legacy weapon systems that have
 * incompatible interfaces with our modern system.
 * 
 * Use Case: Import weapons from old databases or external systems
 * that use different naming conventions and data structures.
 */

// Legacy Weapon System (Incompatible Interface)
// This represents weapons from an old system or external vendor
export class LegacyWeapon {
    constructor(
        private weaponName: string,
        private weaponCategory: string,
        private attackPower: number,      // Instead of "damage"
        private mass: number,             // Instead of "weight"
        private modifications: string[] = []
    ) {}

    // Legacy system uses different method names
    getWeaponName(): string {
        return this.weaponName;
    }

    getWeaponCategory(): string {
        return this.weaponCategory;
    }

    getAttackPower(): number {
        return this.attackPower;
    }

    getMass(): number {
        return this.mass;
    }

    getModifications(): string[] {
        return this.modifications;
    }

    displayInfo(): string {
        return `[LEGACY] ${this.weaponName} - Cat: ${this.weaponCategory}, Pwr: ${this.attackPower}, Mass: ${this.mass}kg`;
    }
}

// Adapter: Converts LegacyWeapon to our modern Weapon interface
export class LegacyWeaponAdapter extends Weapon {
    private legacyWeapon: LegacyWeapon;

    constructor(legacyWeapon: LegacyWeapon) {
        // Map legacy weapon properties to modern Weapon constructor
        const type = LegacyWeaponAdapter.mapCategoryToType(legacyWeapon.getWeaponCategory());
        const attachments = ['Legacy Import', ...legacyWeapon.getModifications()];
        
        super(
            legacyWeapon.getWeaponName(),
            type,
            legacyWeapon.getAttackPower(),  // Maps attackPower -> damage
            legacyWeapon.getMass(),         // Maps mass -> weight
            attachments
        );
        
        this.legacyWeapon = legacyWeapon;
    }

    // Maps legacy category strings to our WeaponType enum
    private static mapCategoryToType(category: string): WeaponType {
        const normalized = category.toLowerCase().trim();
        
        // Map various legacy category names to our types
        if (normalized.includes('pistol') || 
            normalized.includes('handgun') || 
            normalized.includes('revolver') ||
            normalized.includes('sidearm')) {
            return 'pistol';
        } 
        else if (normalized.includes('rifle') || 
                 normalized.includes('gun') || 
                 normalized.includes('carbine') ||
                 normalized.includes('shotgun') ||
                 normalized.includes('smg') ||
                 normalized.includes('submachine')) {
            return 'rifle';
        } 
        else if (normalized.includes('knife') ||
                 normalized.includes('blade') ||
                 normalized.includes('melee')) {
            return 'knife';
        }
        else {
            // Default fallback
            return 'pistol';
        }
    }

    // Override describe to show it's adapted from legacy
    describe(): string {
        return `${super.describe()} [Adapted from Legacy System]`;
    }

    // Additional method to access original legacy data if needed
    getLegacyInfo(): string {
        return this.legacyWeapon.displayInfo();
    }

    // Method to get the original legacy weapon object
    getLegacyWeapon(): LegacyWeapon {
        return this.legacyWeapon;
    }
}