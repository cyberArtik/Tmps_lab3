"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GunShopFacade = void 0;
const ConcreteCreators_1 = require("../../factory/factoryMethod/ConcreteCreators");
const CivilianFactory_1 = require("../../factory/abstractFactory/CivilianFactory");
const MilitaryFactory_1 = require("../../factory/abstractFactory/MilitaryFactory");
const weaponBuilder_1 = require("../../builder/weaponBuilder");
const Inventory_1 = require("../inventory/Inventory");
const AmmoClipPool_1 = require("../inventory/AmmoClipPool");
const prototype_1 = require("../../prototype/prototype");
const WeaponDecorator_1 = require("../decorator/WeaponDecorator");
const LegacyWeaponAdapter_1 = require("../adapter/LegacyWeaponAdapter");
const FiringStrategy_1 = require("../behavioral/strategy/FiringStrategy");
const InventoryObserver_1 = require("../behavioral/observer/InventoryObserver");
const WeaponCommand_1 = require("../behavioral/command/WeaponCommand");
class GunShopFacade {
    constructor(ammoPoolSize = 10, ammoClipCapacity = 30) {
        // Initialize all subsystems
        this.inventory = Inventory_1.Inventory.getInstance();
        this.ammoPool = new AmmoClipPool_1.AmmoClipPool(ammoPoolSize, ammoClipCapacity);
        this.civilianFactory = new CivilianFactory_1.CivilianFactory();
        this.militaryFactory = new MilitaryFactory_1.MilitaryFactory();
        // Initialize behavioral pattern components
        this.inventoryManager = new InventoryObserver_1.InventoryManager();
        this.weaponExecutor = new WeaponCommand_1.WeaponExecutor();
        this.commandQueue = new WeaponCommand_1.CommandQueue();
        this.weaponController = new FiringStrategy_1.WeaponController();
    }
    // ==================== WEAPON CREATION (Simplified Factory Methods) ====================
    /**
     * Create a standard pistol using Factory Method pattern
     */
    createStandardPistol(name) {
        const creator = new ConcreteCreators_1.PistolCreator();
        const pistol = creator.orderWeapon(name);
        this.inventory.add(pistol);
        return pistol;
    }
    /**
     * Create a standard rifle using Factory Method pattern
     */
    createStandardRifle(name) {
        const creator = new ConcreteCreators_1.RifleCreator();
        const rifle = creator.orderWeapon(name);
        this.inventory.add(rifle);
        return rifle;
    }
    /**
     * Create a standard knife using Factory Method pattern
     */
    createStandardKnife(name) {
        const creator = new ConcreteCreators_1.KnifeCreator();
        const knife = creator.orderWeapon(name);
        this.inventory.add(knife);
        return knife;
    }
    // ==================== PACKAGE DEALS (Simplified Abstract Factory) ====================
    /**
     * Purchase civilian package using Abstract Factory pattern
     * Returns weapon and helmet suitable for civilian use
     */
    purchaseCivilianPackage() {
        const weapon = this.civilianFactory.createWeapon();
        const helmet = this.civilianFactory.createHelmet();
        this.inventory.add(weapon);
        return { weapon, helmet };
    }
    /**
     * Purchase military package using Abstract Factory pattern
     * Returns weapon and helmet suitable for military use
     */
    purchaseMilitaryPackage() {
        const weapon = this.militaryFactory.createWeapon();
        const helmet = this.militaryFactory.createHelmet();
        this.inventory.add(weapon);
        return { weapon, helmet };
    }
    // ==================== CUSTOM WEAPON BUILDING (Simplified Builder) ====================
    /**
     * Build a completely custom weapon using Builder pattern
     */
    buildCustomWeapon(name, type, damage, weight, attachments = []) {
        const builder = new weaponBuilder_1.WeaponBuilder();
        builder
            .setName(name)
            .setType(type)
            .setDamage(damage)
            .setWeight(weight);
        // Add all attachments
        attachments.forEach(attachment => builder.addAttachment(attachment));
        const weapon = builder.build();
        this.inventory.add(weapon);
        return weapon;
    }
    // ==================== WEAPON UPGRADES (Simplified Decorator) ====================
    /**
     * Upgrade a weapon with multiple attachments using Decorator pattern
     * Available upgrades: 'scope', 'silencer', 'extendedmag', 'laser', 'foregrip'
     */
    upgradeWeapon(weapon, upgrades) {
        let component = new WeaponDecorator_1.WeaponComponent(weapon);
        // Apply each decorator based on upgrade name
        upgrades.forEach(upgrade => {
            const normalizedUpgrade = upgrade.toLowerCase().trim();
            switch (normalizedUpgrade) {
                case 'scope':
                    component = new WeaponDecorator_1.ScopeDecorator(component);
                    break;
                case 'silencer':
                    component = new WeaponDecorator_1.SilencerDecorator(component);
                    break;
                case 'extendedmag':
                case 'extended-mag':
                case 'extmag':
                    component = new WeaponDecorator_1.ExtendedMagDecorator(component);
                    break;
                case 'laser':
                case 'lasersight':
                case 'laser-sight':
                    component = new WeaponDecorator_1.LaserSightDecorator(component);
                    break;
                case 'foregrip':
                case 'grip':
                    component = new WeaponDecorator_1.ForegripDecorator(component);
                    break;
                default:
                    console.warn(`Unknown upgrade: ${upgrade}`);
            }
        });
        return component;
    }
    // ==================== WEAPON CLONING (Simplified Prototype) ====================
    /**
     * Duplicate a weapon using Prototype pattern
     */
    duplicateWeapon(weapon) {
        const copy = (0, prototype_1.duplicateWeapon)(weapon);
        this.inventory.add(copy);
        return copy;
    }
    // ==================== LEGACY WEAPON IMPORT (Simplified Adapter) ====================
    /**
     * Import a weapon from legacy system using Adapter pattern
     */
    importLegacyWeapon(name, category, attackPower, mass, modifications = []) {
        const legacyWeapon = new LegacyWeaponAdapter_1.LegacyWeapon(name, category, attackPower, mass, modifications);
        const adaptedWeapon = new LegacyWeaponAdapter_1.LegacyWeaponAdapter(legacyWeapon);
        this.inventory.add(adaptedWeapon);
        return adaptedWeapon;
    }
    // ==================== INVENTORY MANAGEMENT (Simplified Singleton) ====================
    /**
     * Get all weapons in inventory
     */
    listInventory() {
        return this.inventory.list();
    }
    /**
     * Remove weapon from inventory by ID
     */
    removeFromInventory(weaponId) {
        this.inventory.remove(weaponId);
    }
    /**
     * Get formatted inventory summary
     */
    getInventorySummary() {
        const weapons = this.inventory.list();
        if (weapons.length === 0) {
            return '📦 Inventory: EMPTY';
        }
        const header = `📦 Inventory: ${weapons.length} weapon(s)\n${'='.repeat(60)}`;
        const items = weapons.map((w, i) => `${i + 1}. ${w.describe()}`).join('\n');
        return `${header}\n${items}`;
    }
    /**
     * Clear entire inventory
     */
    clearInventory() {
        const weapons = this.inventory.list();
        weapons.forEach(weapon => this.inventory.remove(weapon.id));
    }
    // ==================== AMMO MANAGEMENT (Simplified Object Pool) ====================
    /**
     * Acquire an ammo clip from the pool
     */
    getAmmoClip() {
        return this.ammoPool.acquire();
    }
    /**
     * Return ammo clip to the pool
     */
    returnAmmoClip(clip) {
        this.ammoPool.release(clip);
    }
    /**
     * Get ammo pool status
     */
    getAmmoPoolStatus() {
        // This is a simplified status - you might want to add more details
        return '🔫 Ammo pool active';
    }
    // ==================== UTILITY METHODS ====================
    /**
     * Get full system status
     */
    getSystemStatus() {
        const inventoryCount = this.inventory.list().length;
        return `
╔════════════════════════════════════════╗
║       GUN SHOP SYSTEM STATUS          ║
╚════════════════════════════════════════╝
  Inventory: ${inventoryCount} weapons
  Ammo Pool: Active
  Status: Operational
`;
    }
    // ==================== BEHAVIORAL PATTERNS ====================
    // -------- STRATEGY PATTERN: Firing Strategies --------
    /**
     * Set firing strategy for the weapon controller
     */
    setFiringStrategy(strategy) {
        this.weaponController.setStrategy(strategy);
    }
    /**
     * Set single shot firing mode
     */
    setSingleShotMode() {
        this.weaponController.setStrategy(new FiringStrategy_1.SingleShotStrategy());
    }
    /**
     * Set burst fire mode
     */
    setBurstFireMode() {
        this.weaponController.setStrategy(new FiringStrategy_1.BurstFireStrategy());
    }
    /**
     * Set automatic fire mode
     */
    setAutomaticFireMode() {
        this.weaponController.setStrategy(new FiringStrategy_1.AutomaticFireStrategy());
    }
    /**
     * Fire weapon with current strategy
     */
    fireWeapon(weapon) {
        return this.weaponController.fireWeapon(weapon);
    }
    /**
     * Get current firing strategy information
     */
    getCurrentFiringMode() {
        return this.weaponController.getStrategyInfo();
    }
    // -------- OBSERVER PATTERN: Inventory Notifications --------
    /**
     * Subscribe an observer to inventory changes
     */
    subscribeToInventory(observer) {
        this.inventoryManager.subscribe(observer);
    }
    /**
     * Unsubscribe an observer from inventory changes
     */
    unsubscribeFromInventory(observer) {
        this.inventoryManager.unsubscribe(observer);
    }
    /**
     * Create and register a security alert observer
     */
    createSecurityAlert() {
        const alert = new InventoryObserver_1.SecurityAlert();
        this.subscribeToInventory(alert);
        return alert;
    }
    /**
     * Create and register an inventory counter observer
     */
    createInventoryCounter() {
        const counter = new InventoryObserver_1.InventoryCounter();
        this.subscribeToInventory(counter);
        return counter;
    }
    /**
     * Create and register an email notifier observer
     */
    createEmailNotifier() {
        const notifier = new InventoryObserver_1.EmailNotifier();
        this.subscribeToInventory(notifier);
        return notifier;
    }
    /**
     * Create and register a maintenance logger observer
     */
    createMaintenanceLogger() {
        const logger = new InventoryObserver_1.MaintenanceLogger();
        this.subscribeToInventory(logger);
        return logger;
    }
    /**
     * Add weapon to inventory and notify observers
     */
    addWeaponWithNotification(weapon) {
        this.inventoryManager.addWeapon(weapon);
        this.inventory.add(weapon);
    }
    /**
     * Remove weapon from inventory and notify observers
     */
    removeWeaponWithNotification(weapon) {
        this.inventoryManager.removeWeapon(weapon);
        this.inventory.remove(weapon.id);
    }
    /**
     * Notify observers of weapon upgrade
     */
    notifyWeaponUpgrade(weapon) {
        this.inventoryManager.notifyUpgrade(weapon);
    }
    /**
     * Get number of active observers
     */
    getObserverCount() {
        return this.inventoryManager.getObserverCount();
    }
    // -------- COMMAND PATTERN: Weapon Operations --------
    /**
     * Queue a fire command
     */
    queueFireCommand() {
        this.commandQueue.queueCommand(new WeaponCommand_1.FireCommand(this.weaponExecutor));
    }
    /**
     * Queue a reload command
     */
    queueReloadCommand() {
        this.commandQueue.queueCommand(new WeaponCommand_1.ReloadCommand(this.weaponExecutor));
    }
    /**
     * Queue a status check command
     */
    queueStatusCheckCommand() {
        this.commandQueue.queueCommand(new WeaponCommand_1.CheckStatusCommand(this.weaponExecutor));
    }
    /**
     * Queue a rapid fire command
     */
    queueRapidFireCommand(rounds = 3) {
        this.commandQueue.queueCommand(new WeaponCommand_1.RapidFireCommand(this.weaponExecutor, rounds));
    }
    /**
     * Execute all queued commands
     */
    executeCommandQueue() {
        return this.commandQueue.executeQueue();
    }
    /**
     * Execute a single fire command immediately
     */
    executeFire() {
        const command = new WeaponCommand_1.FireCommand(this.weaponExecutor);
        return this.commandQueue.execute(command);
    }
    /**
     * Execute a single reload command immediately
     */
    executeReload() {
        const command = new WeaponCommand_1.ReloadCommand(this.weaponExecutor);
        return this.commandQueue.execute(command);
    }
    /**
     * Execute a single status check command immediately
     */
    executeStatusCheck() {
        const command = new WeaponCommand_1.CheckStatusCommand(this.weaponExecutor);
        return this.commandQueue.execute(command);
    }
    /**
     * Undo the last command
     */
    undoLastCommand() {
        return this.commandQueue.undoLast();
    }
    /**
     * Undo multiple commands
     */
    undoCommands(count) {
        return this.commandQueue.undoN(count);
    }
    /**
     * Get command history
     */
    getCommandHistory() {
        return this.commandQueue.getHistory();
    }
    /**
     * Get queue size (commands waiting to be executed)
     */
    getQueueSize() {
        return this.commandQueue.getQueueSize();
    }
    /**
     * Get all command execution results
     */
    getCommandResults() {
        return this.commandQueue.getResults();
    }
    /**
     * Clear the command queue (not executed commands)
     */
    clearCommandQueue() {
        this.commandQueue.clearQueue();
    }
}
exports.GunShopFacade = GunShopFacade;
