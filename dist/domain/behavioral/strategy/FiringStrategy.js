"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeaponController = exports.AutomaticFireStrategy = exports.BurstFireStrategy = exports.SingleShotStrategy = void 0;
/**
 * Concrete Strategy: Single Shot Firing
 * Fires one round at a time - highest accuracy, lowest ROF
 */
class SingleShotStrategy {
    constructor() {
        this.ROF = 0.5; // 0.5 rounds per second (one every 2 seconds)
        this.ACCURACY = 0.95; // 95% accuracy
    }
    fire(weapon) {
        const damageDealt = weapon.damage * this.ACCURACY;
        return `[SINGLE SHOT] ${weapon.name} fires with precision. Damage: ${damageDealt.toFixed(1)}`;
    }
    getModeName() {
        return 'Single Shot';
    }
    getROF() {
        return this.ROF;
    }
    getAccuracy() {
        return this.ACCURACY;
    }
}
exports.SingleShotStrategy = SingleShotStrategy;
/**
 * Concrete Strategy: Burst Fire
 * Fires multiple rounds in quick succession - balanced ROF and accuracy
 */
class BurstFireStrategy {
    constructor() {
        this.ROF = 2.0; // 2 rounds per second
        this.ACCURACY = 0.75; // 75% accuracy (some spread)
        this.ROUNDS_PER_BURST = 3;
    }
    fire(weapon) {
        const totalDamage = weapon.damage * this.ROUNDS_PER_BURST * this.ACCURACY;
        return `[BURST FIRE] ${weapon.name} fires ${this.ROUNDS_PER_BURST} rounds in quick succession. Total damage: ${totalDamage.toFixed(1)}`;
    }
    getModeName() {
        return 'Burst Fire';
    }
    getROF() {
        return this.ROF;
    }
    getAccuracy() {
        return this.ACCURACY;
    }
}
exports.BurstFireStrategy = BurstFireStrategy;
/**
 * Concrete Strategy: Automatic Fire
 * Sustained rapid fire - lowest accuracy, highest ROF
 */
class AutomaticFireStrategy {
    constructor() {
        this.ROF = 6.0; // 6 rounds per second (600 RPM)
        this.ACCURACY = 0.55; // 55% accuracy (significant spread and recoil)
        this.ROUNDS_PER_VOLLEY = 10;
    }
    fire(weapon) {
        const totalDamage = weapon.damage * this.ROUNDS_PER_VOLLEY * this.ACCURACY;
        return `[AUTOMATIC FIRE] ${weapon.name} unleashes ${this.ROUNDS_PER_VOLLEY} rounds automatically. Total damage: ${totalDamage.toFixed(1)}`;
    }
    getModeName() {
        return 'Automatic Fire';
    }
    getROF() {
        return this.ROF;
    }
    getAccuracy() {
        return this.ACCURACY;
    }
}
exports.AutomaticFireStrategy = AutomaticFireStrategy;
/**
 * Context: WeaponController
 * Maintains a reference to a strategy and delegates firing to it
 */
class WeaponController {
    constructor(initialStrategy = new SingleShotStrategy()) {
        this.strategy = initialStrategy;
    }
    /**
     * Set a new firing strategy at runtime
     * This is the key benefit of Strategy pattern - behavior can be changed dynamically
     */
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    /**
     * Execute the current strategy
     */
    fireWeapon(weapon) {
        return this.strategy.fire(weapon);
    }
    /**
     * Get information about current strategy
     */
    getStrategyInfo() {
        return `Mode: ${this.strategy.getModeName()} | ROF: ${this.strategy.getROF()} rps | Accuracy: ${(this.strategy.getAccuracy() * 100).toFixed(0)}%`;
    }
    getCurrentMode() {
        return this.strategy.getModeName();
    }
    getCurrentROF() {
        return this.strategy.getROF();
    }
    getCurrentAccuracy() {
        return this.strategy.getAccuracy();
    }
}
exports.WeaponController = WeaponController;
