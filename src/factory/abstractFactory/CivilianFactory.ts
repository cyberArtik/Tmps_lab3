import { IGunShopFactory } from './IGunShopFactory';
import { Weapon } from '../../domain/models/Weapon';
import { Helmet } from '../../domain/models/Helmet';


export class CivilianFactory implements IGunShopFactory {
createWeapon(): Weapon {
return new Weapon('Civilian Pistol', 'pistol', 20, 1.1);
}
createHelmet(): Helmet {
return new Helmet('Light Helmet', 5, 0.8);
}
}