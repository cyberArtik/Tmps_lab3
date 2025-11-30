import { Weapon } from '../models/Weapon';
import { Helmet } from '../models/Helmet';
import { PistolCreator, RifleCreator, KnifeCreator } from '../../factory/factoryMethod/ConcreteCreators';
import { CivilianFactory } from '../../factory/abstractFactory/CivilianFactory';
import { MilitaryFactory } from '../../factory/abstractFactory/MilitaryFactory';
import { WeaponBuilder } from '../../builder/weaponBuilder';
import { Inventory } from '../inventory/Inventory';
import { AmmoClipPool, AmmoClip } from '../inventory/AmmoClipPool';
import { duplicateWeapon } from '../../prototype/prototype'
import {
    IWeaponComponent,
    WeaponComponent,
    ScopeDecorator,
    SilencerDecorator,
    ExtendedMagDecorator,
    LaserSightDecorator,
    ForegripDecorator
} from '../decorator/WeaponDecorator';
import { LegacyWeapon, LegacyWeaponAdapter } from '../adapter/LegacyWeaponAdapter';
import {
    IFiringStrategy,
    SingleShotStrategy,
    BurstFireStrategy,
    AutomaticFireStrategy,
    WeaponController
} from '../behavioral/strategy/FiringStrategy';
import {
    InventoryManager,
    IInventoryObserver,
    SecurityAlert,
    InventoryCounter,
    EmailNotifier,
    MaintenanceLogger
} from '../behavioral/observer/InventoryObserver';
import {
    WeaponExecutor,
    FireCommand,
    ReloadCommand,
    CheckStatusCommand,
    RapidFireCommand,
    CommandQueue
} from '../behavioral/command/WeaponCommand';



export interface IPackage {
    weapon: Weapon;
    helmet: Helmet;
}

export class GunShopFacade {
    // Subsystem components (hidden from client)
    private inventory: Inventory;
    private ammoPool: AmmoClipPool;
    private civilianFactory: CivilianFactory;
    private militaryFactory: MilitaryFactory;

    // Behavioral patterns components
    private inventoryManager: InventoryManager;
    private weaponExecutor: WeaponExecutor;
    private commandQueue: CommandQueue;
    private weaponController: WeaponController;

    constructor(ammoPoolSize: number = 10, ammoClipCapacity: number = 30) {
        // Initialize all subsystems
        this.inventory = Inventory.getInstance();
        this.ammoPool = new AmmoClipPool(ammoPoolSize, ammoClipCapacity);
        this.civilianFactory = new CivilianFactory();
        this.militaryFactory = new MilitaryFactory();

        // Initialize behavioral pattern components
        this.inventoryManager = new InventoryManager();
        this.weaponExecutor = new WeaponExecutor();
        this.commandQueue = new CommandQueue();
        this.weaponController = new WeaponController();
    }

    // ==================== WEAPON CREATION (Simplified Factory Methods) ====================

    /**
     * Create a standard pistol using Factory Method pattern
     */
    createStandardPistol(name?: string): Weapon {
        const creator = new PistolCreator();
        const pistol = creator.orderWeapon(name);
        this.inventory.add(pistol);
        return pistol;
    }

    /**
     * Create a standard rifle using Factory Method pattern
     */
    createStandardRifle(name?: string): Weapon {
        const creator = new RifleCreator();
        const rifle = creator.orderWeapon(name);
        this.inventory.add(rifle);
        return rifle;
    }

    /**
     * Create a standard knife using Factory Method pattern
     */
    createStandardKnife(name?: string): Weapon {
        const creator = new KnifeCreator();
        const knife = creator.orderWeapon(name);
        this.inventory.add(knife);
        return knife;
    }

    // ==================== PACKAGE DEALS (Simplified Abstract Factory) ====================

    /**
     * Purchase civilian package using Abstract Factory pattern
     * Returns weapon and helmet suitable for civilian use
     */
    purchaseCivilianPackage(): IPackage {
        const weapon = this.civilianFactory.createWeapon();
        const helmet = this.civilianFactory.createHelmet();
        this.inventory.add(weapon);
        return { weapon, helmet };
    }

    /**
     * Purchase military package using Abstract Factory pattern
     * Returns weapon and helmet suitable for military use
     */
    purchaseMilitaryPackage(): IPackage {
        const weapon = this.militaryFactory.createWeapon();
        const helmet = this.militaryFactory.createHelmet();
        this.inventory.add(weapon);
        return { weapon, helmet };
    }

    // ==================== CUSTOM WEAPON BUILDING (Simplified Builder) ====================

    /**
     * Build a completely custom weapon using Builder pattern
     */
    buildCustomWeapon(
        name: string,
        type: 'pistol' | 'rifle' | 'knife',
        damage: number,
        weight: number,
        attachments: string[] = []
    ): Weapon {
        const builder = new WeaponBuilder();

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
    upgradeWeapon(weapon: Weapon, upgrades: string[]): IWeaponComponent {
        let component: IWeaponComponent = new WeaponComponent(weapon);

        // Apply each decorator based on upgrade name
        upgrades.forEach(upgrade => {
            const normalizedUpgrade = upgrade.toLowerCase().trim();

            switch (normalizedUpgrade) {
                case 'scope':
                    component = new ScopeDecorator(component);
                    break;
                case 'silencer':
                    component = new SilencerDecorator(component);
                    break;
                case 'extendedmag':
                case 'extended-mag':
                case 'extmag':
                    component = new ExtendedMagDecorator(component);
                    break;
                case 'laser':
                case 'lasersight':
                case 'laser-sight':
                    component = new LaserSightDecorator(component);
                    break;
                case 'foregrip':
                case 'grip':
                    component = new ForegripDecorator(component);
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
    duplicateWeapon(weapon: Weapon): Weapon {
        const copy = duplicateWeapon(weapon);
        this.inventory.add(copy);
        return copy;
    }

    // ==================== LEGACY WEAPON IMPORT (Simplified Adapter) ====================

    /**
     * Import a weapon from legacy system using Adapter pattern
     */
    importLegacyWeapon(
        name: string,
        category: string,
        attackPower: number,
        mass: number,
        modifications: string[] = []
    ): LegacyWeaponAdapter {
        const legacyWeapon = new LegacyWeapon(name, category, attackPower, mass, modifications);
        const adaptedWeapon = new LegacyWeaponAdapter(legacyWeapon);
        this.inventory.add(adaptedWeapon);
        return adaptedWeapon;
    }

    // ==================== INVENTORY MANAGEMENT (Simplified Singleton) ====================

    /**
     * Get all weapons in inventory
     */
    listInventory(): Weapon[] {
        return this.inventory.list();
    }

    /**
     * Remove weapon from inventory by ID
     */
    removeFromInventory(weaponId: string): void {
        this.inventory.remove(weaponId);
    }

    /**
     * Get formatted inventory summary
     */
    getInventorySummary(): string {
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
    clearInventory(): void {
        const weapons = this.inventory.list();
        weapons.forEach(weapon => this.inventory.remove(weapon.id));
    }

    // ==================== AMMO MANAGEMENT (Simplified Object Pool) ====================

    /**
     * Acquire an ammo clip from the pool
     */
    getAmmoClip(): AmmoClip | null {
        return this.ammoPool.acquire();
    }

    /**
     * Return ammo clip to the pool
     */
    returnAmmoClip(clip: AmmoClip): void {
        this.ammoPool.release(clip);
    }

    /**
     * Get ammo pool status
     */
    getAmmoPoolStatus(): string {
        // This is a simplified status - you might want to add more details
        return '🔫 Ammo pool active';
    }

    // ==================== UTILITY METHODS ====================

    /**
     * Get full system status
     */
    getSystemStatus(): string {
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
    setFiringStrategy(strategy: IFiringStrategy): void {
        this.weaponController.setStrategy(strategy);
    }

    /**
     * Set single shot firing mode
     */
    setSingleShotMode(): void {
        this.weaponController.setStrategy(new SingleShotStrategy());
    }

    /**
     * Set burst fire mode
     */
    setBurstFireMode(): void {
        this.weaponController.setStrategy(new BurstFireStrategy());
    }

    /**
     * Set automatic fire mode
     */
    setAutomaticFireMode(): void {
        this.weaponController.setStrategy(new AutomaticFireStrategy());
    }

    /**
     * Fire weapon with current strategy
     */
    fireWeapon(weapon: Weapon): string {
        return this.weaponController.fireWeapon(weapon);
    }

    /**
     * Get current firing strategy information
     */
    getCurrentFiringMode(): string {
        return this.weaponController.getStrategyInfo();
    }

    // -------- OBSERVER PATTERN: Inventory Notifications --------

    /**
     * Subscribe an observer to inventory changes
     */
    subscribeToInventory(observer: IInventoryObserver): void {
        this.inventoryManager.subscribe(observer);
    }

    /**
     * Unsubscribe an observer from inventory changes
     */
    unsubscribeFromInventory(observer: IInventoryObserver): void {
        this.inventoryManager.unsubscribe(observer);
    }

    /**
     * Create and register a security alert observer
     */
    createSecurityAlert(): SecurityAlert {
        const alert = new SecurityAlert();
        this.subscribeToInventory(alert);
        return alert;
    }

    /**
     * Create and register an inventory counter observer
     */
    createInventoryCounter(): InventoryCounter {
        const counter = new InventoryCounter();
        this.subscribeToInventory(counter);
        return counter;
    }

    /**
     * Create and register an email notifier observer
     */
    createEmailNotifier(): EmailNotifier {
        const notifier = new EmailNotifier();
        this.subscribeToInventory(notifier);
        return notifier;
    }

    /**
     * Create and register a maintenance logger observer
     */
    createMaintenanceLogger(): MaintenanceLogger {
        const logger = new MaintenanceLogger();
        this.subscribeToInventory(logger);
        return logger;
    }

    /**
     * Add weapon to inventory and notify observers
     */
    addWeaponWithNotification(weapon: Weapon): void {
        this.inventoryManager.addWeapon(weapon);
        this.inventory.add(weapon);
    }

    /**
     * Remove weapon from inventory and notify observers
     */
    removeWeaponWithNotification(weapon: Weapon): void {
        this.inventoryManager.removeWeapon(weapon);
        this.inventory.remove(weapon.id);
    }

    /**
     * Notify observers of weapon upgrade
     */
    notifyWeaponUpgrade(weapon: Weapon): void {
        this.inventoryManager.notifyUpgrade(weapon);
    }

    /**
     * Get number of active observers
     */
    getObserverCount(): number {
        return this.inventoryManager.getObserverCount();
    }

    // -------- COMMAND PATTERN: Weapon Operations --------

    /**
     * Queue a fire command
     */
    queueFireCommand(): void {
        this.commandQueue.queueCommand(new FireCommand(this.weaponExecutor));
    }

    /**
     * Queue a reload command
     */
    queueReloadCommand(): void {
        this.commandQueue.queueCommand(new ReloadCommand(this.weaponExecutor));
    }

    /**
     * Queue a status check command
     */
    queueStatusCheckCommand(): void {
        this.commandQueue.queueCommand(new CheckStatusCommand(this.weaponExecutor));
    }

    /**
     * Queue a rapid fire command
     */
    queueRapidFireCommand(rounds: number = 3): void {
        this.commandQueue.queueCommand(new RapidFireCommand(this.weaponExecutor, rounds));
    }

    /**
     * Execute all queued commands
     */
    executeCommandQueue(): string[] {
        return this.commandQueue.executeQueue();
    }

    /**
     * Execute a single fire command immediately
     */
    executeFire(): string {
        const command = new FireCommand(this.weaponExecutor);
        return this.commandQueue.execute(command);
    }

    /**
     * Execute a single reload command immediately
     */
    executeReload(): string {
        const command = new ReloadCommand(this.weaponExecutor);
        return this.commandQueue.execute(command);
    }

    /**
     * Execute a single status check command immediately
     */
    executeStatusCheck(): string {
        const command = new CheckStatusCommand(this.weaponExecutor);
        return this.commandQueue.execute(command);
    }

    /**
     * Undo the last command
     */
    undoLastCommand(): string {
        return this.commandQueue.undoLast();
    }

    /**
     * Undo multiple commands
     */
    undoCommands(count: number): string[] {
        return this.commandQueue.undoN(count);
    }

    /**
     * Get command history
     */
    getCommandHistory(): string[] {
        return this.commandQueue.getHistory();
    }

    /**
     * Get queue size (commands waiting to be executed)
     */
    getQueueSize(): number {
        return this.commandQueue.getQueueSize();
    }

    /**
     * Get all command execution results
     */
    getCommandResults(): string[] {
        return this.commandQueue.getResults();
    }

    /**
     * Clear the command queue (not executed commands)
     */
    clearCommandQueue(): void {
        this.commandQueue.clearQueue();
    }
}