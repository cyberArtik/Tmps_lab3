import { Weapon } from '../../domain/models/Weapon';


export abstract class WeaponCreator {
// factory method
abstract createWeapon(...args: any[]): Weapon;


orderWeapon(...args: any[]): Weapon {
const w = this.createWeapon(...args);
// common post-creation operations (validation, init)
return w;
}
}