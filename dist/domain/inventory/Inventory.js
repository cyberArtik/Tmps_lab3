"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inventory = void 0;
class Inventory {
    constructor() {
        this.items = new Map();
    }
    static getInstance() {
        if (!Inventory._instance)
            Inventory._instance = new Inventory();
        return Inventory._instance;
    }
    add(w) { this.items.set(w.id, w); }
    remove(id) { this.items.delete(id); }
    list() { return Array.from(this.items.values()); }
}
exports.Inventory = Inventory;
Inventory._instance = null;
