"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Helmet = void 0;
class Helmet {
    constructor(name, defence, weight) {
        this.name = name;
        this.defence = defence;
        this.weight = weight;
    }
    describe() {
        return `${this.name} — def:${this.defence} w:${this.weight}`;
    }
}
exports.Helmet = Helmet;
