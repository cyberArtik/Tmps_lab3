import { IGunShopFactory } from './IGunShopFactory';
import { Weapon } from '../../domain/models/Weapon';
import { Helmet } from '../../domain/models/Helmet';


export class MilitaryFactory implements IGunShopFactory {
createWeapon(): Weapon {
return new Weapon('Battle Rifle', 'rifle', 45, 4.0);
}
createHelmet(): Helmet {
return new Helmet('Ballistic Helmet', 20, 1.8);
}
}