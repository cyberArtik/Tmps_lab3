import { Weapon } from '../../models/Weapon';

export interface IFiringStrategy {
    fire(weapon: Weapon): string;
    getModeName(): string;
    getROF(): number; // Rate of Fire (rounds per second)
    getAccuracy(): number; 
}

export class SingleShotStrategy implements IFiringStrategy {
    private readonly ROF = 0.5; // 0.5 rounds per second (one every 2 seconds)
    private readonly ACCURACY = 0.95; 

    fire(weapon: Weapon): string {
        const damageDealt = weapon.damage * this.ACCURACY;
        return `[SINGLE SHOT] ${weapon.name} fires with precision. Damage: ${damageDealt.toFixed(1)}`;
    }

    getModeName(): string {
        return 'Single Shot';
    }

    getROF(): number {
        return this.ROF;
    }

    getAccuracy(): number {
        return this.ACCURACY;
    }
}

export class BurstFireStrategy implements IFiringStrategy {
    private readonly ROF = 2.0; // 2 rounds per second
    private readonly ACCURACY = 0.75; // 75% accuracy (some spread)
    private readonly ROUNDS_PER_BURST = 3;

    fire(weapon: Weapon): string {
        const totalDamage = weapon.damage * this.ROUNDS_PER_BURST * this.ACCURACY;
        return `[BURST FIRE] ${weapon.name} fires ${this.ROUNDS_PER_BURST} rounds in quick succession. Total damage: ${totalDamage.toFixed(1)}`;
    }

    getModeName(): string {
        return 'Burst Fire';
    }

    getROF(): number {
        return this.ROF;
    }

    getAccuracy(): number {
        return this.ACCURACY;
    }
}

export class AutomaticFireStrategy implements IFiringStrategy {
    private readonly ROF = 6.0; // 6 rounds per second (600 RPM)
    private readonly ACCURACY = 0.55; // 55% accuracy (significant spread and recoil)
    private readonly ROUNDS_PER_VOLLEY = 10;

    fire(weapon: Weapon): string {
        const totalDamage = weapon.damage * this.ROUNDS_PER_VOLLEY * this.ACCURACY;
        return `[AUTOMATIC FIRE] ${weapon.name} unleashes ${this.ROUNDS_PER_VOLLEY} rounds automatically. Total damage: ${totalDamage.toFixed(1)}`;
    }

    getModeName(): string {
        return 'Automatic Fire';
    }

    getROF(): number {
        return this.ROF;
    }

    getAccuracy(): number {
        return this.ACCURACY;
    }
}


export class WeaponController {
    private strategy: IFiringStrategy;

    constructor(initialStrategy: IFiringStrategy = new SingleShotStrategy()) {
        this.strategy = initialStrategy;
    }


    setStrategy(strategy: IFiringStrategy): void {
        this.strategy = strategy;
    }

 
    fireWeapon(weapon: Weapon): string {
        return this.strategy.fire(weapon);
    }

    getStrategyInfo(): string {
        return `Mode: ${this.strategy.getModeName()} | ROF: ${this.strategy.getROF()} rps | Accuracy: ${(this.strategy.getAccuracy() * 100).toFixed(0)}%`;
    }

    getCurrentMode(): string {
        return this.strategy.getModeName();
    }

    getCurrentROF(): number {
        return this.strategy.getROF();
    }

    getCurrentAccuracy(): number {
        return this.strategy.getAccuracy();
    }
}
