export interface ICloneable<T> {
    clone(): T;
    }
    
    
    export type WeaponType = 'pistol' | 'rifle' | 'knife';
    
    
    export class Weapon implements ICloneable<Weapon> {
    public id: string;
    constructor(
    public name: string,
    public type: WeaponType,
    public damage: number,
    public weight: number,
    public attachments: string[] = []
    ) {
    this.id = Math.random().toString(36).slice(2, 9);
    }
    
    
    describe(): string {
    return `${this.name} (${this.type}) — dmg:${this.damage} w:${this.weight} atts:[${this.attachments.join(',')}]`;
    }
    
    
    clone(): Weapon {
    // Prototype pattern: shallow copy is enough for primitive fields and attachments array copy
    return new Weapon(this.name + ' (copy)', this.type, this.damage, this.weight, [...this.attachments]);
    }
    }