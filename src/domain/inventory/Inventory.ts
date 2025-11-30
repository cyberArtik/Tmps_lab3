import { Weapon } from '../models/Weapon';


export class Inventory {
private static _instance: Inventory | null = null;
private items: Map<string, Weapon> = new Map();


private constructor() {}


static getInstance(): Inventory {
if (!Inventory._instance) Inventory._instance = new Inventory();
return Inventory._instance;
}


add(w: Weapon) { this.items.set(w.id, w); }
remove(id: string) { this.items.delete(id); }
list(): Weapon[] { return Array.from(this.items.values()); }
}