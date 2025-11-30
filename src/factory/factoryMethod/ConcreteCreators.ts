import { Weapon, WeaponType } from '../../domain/models/Weapon';
import { WeaponCreator } from './WeaponCreator';


export class PistolCreator extends WeaponCreator {
createWeapon(name = '9mm Pistol') {
return new Weapon(name, 'pistol', 25, 1.2);
}
}


export class RifleCreator extends WeaponCreator {
createWeapon(name = 'Assault Rifle') {
return new Weapon(name, 'rifle', 40, 3.5);
}
}


export class KnifeCreator extends WeaponCreator {
createWeapon(name = 'Combat Knife') {
return new Weapon(name, 'knife', 15, 0.5);
}
}