"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceLogger = exports.EmailNotifier = exports.InventoryCounter = exports.SecurityAlert = exports.InventoryManager = void 0;
/**
 * Subject: InventoryManager
 * Maintains a list of observers and notifies them when state changes
 */
class InventoryManager {
    constructor() {
        this.observers = [];
        this.weapons = [];
    }
    /**
     * Subscribe an observer to inventory notifications
     */
    subscribe(observer) {
        if (!this.observers.includes(observer)) {
            this.observers.push(observer);
        }
    }
    /**
     * Unsubscribe an observer from inventory notifications
     */
    unsubscribe(observer) {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }
    /**
     * Notify all observers of a change
     */
    notify(event) {
        this.observers.forEach(observer => observer.update(event));
    }
    /**
     * Add a weapon and notify observers
     */
    addWeapon(weapon) {
        this.weapons.push(weapon);
        this.notify({
            type: 'weapon-added',
            weapon,
            message: `Weapon added to inventory: ${weapon.describe()}`,
            timestamp: new Date()
        });
    }
    /**
     * Remove a weapon and notify observers
     */
    removeWeapon(weapon) {
        const index = this.weapons.indexOf(weapon);
        if (index > -1) {
            this.weapons.splice(index, 1);
            this.notify({
                type: 'weapon-removed',
                weapon,
                message: `Weapon removed from inventory: ${weapon.name}`,
                timestamp: new Date()
            });
            if (this.weapons.length === 0) {
                this.notify({
                    type: 'inventory-empty',
                    message: 'Inventory is now empty',
                    timestamp: new Date()
                });
            }
            return true;
        }
        return false;
    }
    /**
     * Notify observers of a weapon upgrade
     */
    notifyUpgrade(weapon) {
        this.notify({
            type: 'weapon-upgraded',
            weapon,
            message: `Weapon upgraded: ${weapon.describe()}`,
            timestamp: new Date()
        });
    }
    /**
     * Get current inventory size
     */
    getSize() {
        return this.weapons.length;
    }
    /**
     * Get all weapons
     */
    getWeapons() {
        return [...this.weapons];
    }
    /**
     * Get number of subscribers
     */
    getObserverCount() {
        return this.observers.length;
    }
}
exports.InventoryManager = InventoryManager;
/**
 * Concrete Observer: SecurityAlert
 * Notifies security personnel when weapons are added or removed
 */
class SecurityAlert {
    constructor() {
        this.alertLog = [];
    }
    update(event) {
        const logEntry = `[${event.timestamp.toLocaleTimeString()}] SECURITY: ${event.message}`;
        this.alertLog.push(logEntry);
    }
    getName() {
        return 'SecurityAlert';
    }
    getAlerts() {
        return [...this.alertLog];
    }
    getLastAlert() {
        return this.alertLog[this.alertLog.length - 1] || 'No alerts';
    }
}
exports.SecurityAlert = SecurityAlert;
/**
 * Concrete Observer: InventoryCounter
 * Tracks inventory statistics and monitors for low stock
 */
class InventoryCounter {
    constructor() {
        this.itemsAdded = 0;
        this.itemsRemoved = 0;
        this.upgradesPerformed = 0;
    }
    update(event) {
        switch (event.type) {
            case 'weapon-added':
                this.itemsAdded++;
                break;
            case 'weapon-removed':
                this.itemsRemoved++;
                break;
            case 'weapon-upgraded':
                this.upgradesPerformed++;
                break;
            case 'inventory-empty':
                // Handle empty inventory
                break;
        }
    }
    getName() {
        return 'InventoryCounter';
    }
    getStats() {
        return `Items Added: ${this.itemsAdded} | Items Removed: ${this.itemsRemoved} | Upgrades: ${this.upgradesPerformed}`;
    }
    reset() {
        this.itemsAdded = 0;
        this.itemsRemoved = 0;
        this.upgradesPerformed = 0;
    }
}
exports.InventoryCounter = InventoryCounter;
/**
 * Concrete Observer: EmailNotifier
 * Sends email notifications (simulated) when important inventory events occur
 */
class EmailNotifier {
    constructor() {
        this.notifications = [];
    }
    update(event) {
        if (event.type === 'weapon-added' || event.type === 'weapon-removed' || event.type === 'inventory-empty') {
            const notification = `[${event.timestamp.toLocaleTimeString()}] Email: ${event.message}`;
            this.notifications.push(notification);
        }
    }
    getName() {
        return 'EmailNotifier';
    }
    getNotifications() {
        return [...this.notifications];
    }
    getLastNotification() {
        return this.notifications[this.notifications.length - 1] || 'No notifications sent';
    }
}
exports.EmailNotifier = EmailNotifier;
/**
 * Concrete Observer: MaintenanceLogger
 * Logs weapon maintenance and upgrade information for record-keeping
 */
class MaintenanceLogger {
    constructor() {
        this.maintenanceLog = [];
    }
    update(event) {
        if (event.type === 'weapon-upgraded') {
            const logEntry = `[${event.timestamp.toLocaleTimeString()}] MAINTENANCE: ${event.message}`;
            this.maintenanceLog.push(logEntry);
        }
    }
    getName() {
        return 'MaintenanceLogger';
    }
    getLog() {
        return [...this.maintenanceLog];
    }
    getTotalMaintenanceEvents() {
        return this.maintenanceLog.length;
    }
}
exports.MaintenanceLogger = MaintenanceLogger;
