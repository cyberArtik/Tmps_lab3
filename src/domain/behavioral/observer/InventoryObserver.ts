import { Weapon } from '../../models/Weapon';

export interface IInventoryObserver {
    update(event: InventoryEvent): void;
    getName(): string;
}

export interface InventoryEvent {
    type: 'weapon-added' | 'weapon-removed' | 'weapon-upgraded' | 'inventory-empty';
    weapon?: Weapon;
    message: string;
    timestamp: Date;
}

export class InventoryManager {
    private observers: IInventoryObserver[] = [];
    private weapons: Weapon[] = [];

    subscribe(observer: IInventoryObserver): void {
        if (!this.observers.includes(observer)) {
            this.observers.push(observer);
        }
    }

    unsubscribe(observer: IInventoryObserver): void {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }

    private notify(event: InventoryEvent): void {
        this.observers.forEach(observer => observer.update(event));
    }

    addWeapon(weapon: Weapon): void {
        this.weapons.push(weapon);
        this.notify({
            type: 'weapon-added',
            weapon,
            message: `Weapon added to inventory: ${weapon.describe()}`,
            timestamp: new Date()
        });
    }

    removeWeapon(weapon: Weapon): boolean {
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

    notifyUpgrade(weapon: Weapon): void {
        this.notify({
            type: 'weapon-upgraded',
            weapon,
            message: `Weapon upgraded: ${weapon.describe()}`,
            timestamp: new Date()
        });
    }

    getSize(): number {
        return this.weapons.length;
    }

    getWeapons(): Weapon[] {
        return [...this.weapons];
    }
    getObserverCount(): number {
        return this.observers.length;
    }
}

export class SecurityAlert implements IInventoryObserver {
    private alertLog: string[] = [];

    update(event: InventoryEvent): void {
        const logEntry = `[${event.timestamp.toLocaleTimeString()}] SECURITY: ${event.message}`;
        this.alertLog.push(logEntry);
    }

    getName(): string {
        return 'SecurityAlert';
    }

    getAlerts(): string[] {
        return [...this.alertLog];
    }

    getLastAlert(): string {
        return this.alertLog[this.alertLog.length - 1] || 'No alerts';
    }
}

export class InventoryCounter implements IInventoryObserver {
    private itemsAdded: number = 0;
    private itemsRemoved: number = 0;
    private upgradesPerformed: number = 0;

    update(event: InventoryEvent): void {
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
                break;
        }
    }

    getName(): string {
        return 'InventoryCounter';
    }

    getStats(): string {
        return `Items Added: ${this.itemsAdded} | Items Removed: ${this.itemsRemoved} | Upgrades: ${this.upgradesPerformed}`;
    }

    reset(): void {
        this.itemsAdded = 0;
        this.itemsRemoved = 0;
        this.upgradesPerformed = 0;
    }
}

export class EmailNotifier implements IInventoryObserver {
    private notifications: string[] = [];

    update(event: InventoryEvent): void {
        if (event.type === 'weapon-added' || event.type === 'weapon-removed' || event.type === 'inventory-empty') {
            const notification = `[${event.timestamp.toLocaleTimeString()}] Email: ${event.message}`;
            this.notifications.push(notification);
        }
    }

    getName(): string {
        return 'EmailNotifier';
    }

    getNotifications(): string[] {
        return [...this.notifications];
    }

    getLastNotification(): string {
        return this.notifications[this.notifications.length - 1] || 'No notifications sent';
    }
}

export class MaintenanceLogger implements IInventoryObserver {
    private maintenanceLog: string[] = [];

    update(event: InventoryEvent): void {
        if (event.type === 'weapon-upgraded') {
            const logEntry = `[${event.timestamp.toLocaleTimeString()}] MAINTENANCE: ${event.message}`;
            this.maintenanceLog.push(logEntry);
        }
    }

    getName(): string {
        return 'MaintenanceLogger';
    }

    getLog(): string[] {
        return [...this.maintenanceLog];
    }

    getTotalMaintenanceEvents(): number {
        return this.maintenanceLog.length;
    }
}
