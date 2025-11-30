"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LegacyWeaponAdapter = exports.LegacyWeapon = void 0;
const Weapon_1 = require("../models/Weapon");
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
class LegacyWeapon {
    constructor(weaponName, weaponCategory, attackPower, // Instead of "damage"
    mass, // Instead of "weight"
    modifications = []) {
        this.weaponName = weaponName;
        this.weaponCategory = weaponCategory;
        this.attackPower = attackPower;
        this.mass = mass;
        this.modifications = modifications;
    }
    // Legacy system uses different method names
    getWeaponName() {
        return this.weaponName;
    }
    getWeaponCategory() {
        return this.weaponCategory;
    }
    getAttackPower() {
        return this.attackPower;
    }
    getMass() {
        return this.mass;
    }
    getModifications() {
        return this.modifications;
    }
    displayInfo() {
        return `[LEGACY] ${this.weaponName} - Cat: ${this.weaponCategory}, Pwr: ${this.attackPower}, Mass: ${this.mass}kg`;
    }
}
exports.LegacyWeapon = LegacyWeapon;
// Adapter: Converts LegacyWeapon to our modern Weapon interface
class LegacyWeaponAdapter extends Weapon_1.Weapon {
    constructor(legacyWeapon) {
        // Map legacy weapon properties to modern Weapon constructor
        const type = LegacyWeaponAdapter.mapCategoryToType(legacyWeapon.getWeaponCategory());
        const attachments = ['Legacy Import', ...legacyWeapon.getModifications()];
        super(legacyWeapon.getWeaponName(), type, legacyWeapon.getAttackPower(), // Maps attackPower -> damage
        legacyWeapon.getMass(), // Maps mass -> weight
        attachments);
        this.legacyWeapon = legacyWeapon;
    }
    // Maps legacy category strings to our WeaponType enum
    static mapCategoryToType(category) {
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
    describe() {
        return `${super.describe()} [Adapted from Legacy System]`;
    }
    // Additional method to access original legacy data if needed
    getLegacyInfo() {
        return this.legacyWeapon.displayInfo();
    }
    // Method to get the original legacy weapon object
    getLegacyWeapon() {
        return this.legacyWeapon;
    }
}
exports.LegacyWeaponAdapter = LegacyWeaponAdapter;
