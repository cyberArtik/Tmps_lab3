"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmmoClipPool = exports.AmmoClip = void 0;
class AmmoClip {
    constructor(capacity = 30, rounds = 30) {
        this.capacity = capacity;
        this.rounds = rounds;
        this.inUse = false;
    }
    reload() { this.rounds = this.capacity; }
}
exports.AmmoClip = AmmoClip;
class AmmoClipPool {
    constructor(size = 5, capacity = 30) {
        this.size = size;
        this.capacity = capacity;
        this.pool = [];
        for (let i = 0; i < size; i++)
            this.pool.push(new AmmoClip(capacity));
    }
    acquire() {
        const clip = this.pool.find(c => !c.inUse);
        if (!clip)
            return null;
        clip.inUse = true;
        return clip;
    }
    release(clip) {
        clip.reload();
        clip.inUse = false;
    }
}
exports.AmmoClipPool = AmmoClipPool;
