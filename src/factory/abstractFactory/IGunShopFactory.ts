import { Weapon } from '../../domain/models/Weapon';
import { Helmet } from '../../domain/models/Helmet';


export interface IGunShopFactory {
createWeapon(): Weapon;
createHelmet(): Helmet;
}