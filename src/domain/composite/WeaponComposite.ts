import { Weapon } from '../models/Weapon';


export interface IWeaponKit {
    getName(): string;
    getTotalDamage(): number;
    getTotalWeight(): number;
    describe(): string;
    listContents(): string[];
    getItemCount(): number;
}

// Leaf: Represents individual weapons in the composition
export class WeaponLeaf implements IWeaponKit {
    constructor(private weapon: Weapon) {}

    getName(): string {
        return this.weapon.name;
    }

    getTotalDamage(): number {
        return this.weapon.damage;
    }

    getTotalWeight(): number {
        return this.weapon.weight;
    }

    describe(): string {
        return `  • ${this.weapon.describe()}`;
    }

    listContents(): string[] {
        return [this.weapon.name];
    }

    getItemCount(): number {
        return 1;
    }

    // Provide access to the underlying weapon
    getWeapon(): Weapon {
        return this.weapon;
    }
}

// Composite: Represents collections of weapons (can contain leaves and other composites)
export class WeaponKit implements IWeaponKit {
    private items: IWeaponKit[] = [];

    constructor(private kitName: string) {}

    getName(): string {
        return this.kitName;
    }

    // Add a weapon or kit to this kit
    add(item: IWeaponKit): void {
        this.items.push(item);
    }

    // Remove a weapon or kit from this kit
    remove(item: IWeaponKit): void {
        const index = this.items.indexOf(item);
        if (index > -1) {
            this.items.splice(index, 1);
        }
    }

    // Get child at specific index
    getChild(index: number): IWeaponKit | null {
        return this.items[index] || null;
    }

    // Calculate total damage across all items (recursive)
    getTotalDamage(): number {
        return this.items.reduce((sum, item) => sum + item.getTotalDamage(), 0);
    }

    // Calculate total weight across all items (recursive)
    getTotalWeight(): number {
        return this.items.reduce((sum, item) => sum + item.getTotalWeight(), 0);
    }

    // Get detailed description (recursive)
    describe(): string {
        if (this.items.length === 0) {
            return `\n[Kit: ${this.kitName}] - EMPTY`;
        }

        const header = `\n[Kit: ${this.kitName}]`;
        const stats = `  Total Damage: ${this.getTotalDamage()} | Total Weight: ${this.getTotalWeight().toFixed(1)}kg | Items: ${this.getItemCount()}`;
        const contents = this.items.map(item => item.describe()).join('\n');
        
        return `${header}\n${stats}\n${contents}`;
    }

    // Get flat list of all weapon names (recursive)
    listContents(): string[] {
        const contents: string[] = [];
        this.items.forEach(item => {
            contents.push(...item.listContents());
        });
        return contents;
    }

    // Count total items including nested items (recursive)
    getItemCount(): number {
        return this.items.reduce((sum, item) => sum + item.getItemCount(), 0);
    }

    // Get all direct children
    getItems(): IWeaponKit[] {
        return [...this.items];
    }

    // Check if kit is empty
    isEmpty(): boolean {
        return this.items.length === 0;
    }

    // Clear all items from kit
    clear(): void {
        this.items = [];
    }
}