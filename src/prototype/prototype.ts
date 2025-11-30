import { Weapon } from '../domain/models/Weapon';


export function duplicateWeapon(original: Weapon): Weapon {
return original.clone();
}