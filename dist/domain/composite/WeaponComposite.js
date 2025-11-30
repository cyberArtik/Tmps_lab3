"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeaponKit = exports.WeaponLeaf = void 0;
// Leaf: Represents individual weapons in the composition
class WeaponLeaf {
    constructor(weapon) {
        this.weapon = weapon;
    }
    getName() {
        return this.weapon.name;
    }
    getTotalDamage() {
        return this.weapon.damage;
    }
    getTotalWeight() {
        return this.weapon.weight;
    }
    describe() {
        return `  • ${this.weapon.describe()}`;
    }
    listContents() {
        return [this.weapon.name];
    }
    getItemCount() {
        return 1;
    }
    // Provide access to the underlying weapon
    getWeapon() {
        return this.weapon;
    }
}
exports.WeaponLeaf = WeaponLeaf;
// Composite: Represents collections of weapons (can contain leaves and other composites)
class WeaponKit {
    constructor(kitName) {
        this.kitName = kitName;
        this.items = [];
    }
    getName() {
        return this.kitName;
    }
    // Add a weapon or kit to this kit
    add(item) {
        this.items.push(item);
    }
    // Remove a weapon or kit from this kit
    remove(item) {
        const index = this.items.indexOf(item);
        if (index > -1) {
            this.items.splice(index, 1);
        }
    }
    // Get child at specific index
    getChild(index) {
        return this.items[index] || null;
    }
    // Calculate total damage across all items (recursive)
    getTotalDamage() {
        return this.items.reduce((sum, item) => sum + item.getTotalDamage(), 0);
    }
    // Calculate total weight across all items (recursive)
    getTotalWeight() {
        return this.items.reduce((sum, item) => sum + item.getTotalWeight(), 0);
    }
    // Get detailed description (recursive)
    describe() {
        if (this.items.length === 0) {
            return `\n[Kit: ${this.kitName}] - EMPTY`;
        }
        const header = `\n[Kit: ${this.kitName}]`;
        const stats = `  Total Damage: ${this.getTotalDamage()} | Total Weight: ${this.getTotalWeight().toFixed(1)}kg | Items: ${this.getItemCount()}`;
        const contents = this.items.map(item => item.describe()).join('\n');
        return `${header}\n${stats}\n${contents}`;
    }
    // Get flat list of all weapon names (recursive)
    listContents() {
        const contents = [];
        this.items.forEach(item => {
            contents.push(...item.listContents());
        });
        return contents;
    }
    // Count total items including nested items (recursive)
    getItemCount() {
        return this.items.reduce((sum, item) => sum + item.getItemCount(), 0);
    }
    // Get all direct children
    getItems() {
        return [...this.items];
    }
    // Check if kit is empty
    isEmpty() {
        return this.items.length === 0;
    }
    // Clear all items from kit
    clear() {
        this.items = [];
    }
}
exports.WeaponKit = WeaponKit;
