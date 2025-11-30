export class AmmoClip {
    public inUse = false;
    constructor(public capacity = 30, public rounds = 30) {}
    
    
    reload() { this.rounds = this.capacity; }
    }
    
    
    export class AmmoClipPool {
    private pool: AmmoClip[] = [];
    constructor(private size = 5, private capacity = 30) {
    for (let i = 0; i < size; i++) this.pool.push(new AmmoClip(capacity));
    }
    
    
    acquire(): AmmoClip | null {
    const clip = this.pool.find(c => !c.inUse);
    if (!clip) return null;
    clip.inUse = true;
    return clip;
    }
    
    
    release(clip: AmmoClip) {
    clip.reload();
    clip.inUse = false;
    }
    }