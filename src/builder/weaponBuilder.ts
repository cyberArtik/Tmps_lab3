import { Weapon } from '../domain/models/Weapon';


export class WeaponBuilder {
private name = 'Unnamed';
private type: 'pistol' | 'rifle' | 'knife' = 'pistol';
private damage = 10;
private weight = 1.0;
private attachments: string[] = [];


setName(name: string) { this.name = name; return this; }
setType(type: 'pistol' | 'rifle' | 'knife') { this.type = type; return this; }
setDamage(d: number) { this.damage = d; return this; }
setWeight(w: number) { this.weight = w; return this; }
addAttachment(a: string) { this.attachments.push(a); return this; }


build(): Weapon {
return new Weapon(this.name, this.type, this.damage, this.weight, [...this.attachments]);
}
}