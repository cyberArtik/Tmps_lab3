import { Weapon } from '../../models/Weapon';
import { IWeaponComponent } from '../../decorator/WeaponDecorator';

export interface ICommand {
    execute(): string;
    undo(): string;
    getDescription(): string;
}

export class WeaponExecutor {
    private ammoLoaded: number = 30;
    private maxAmmo: number = 30;

    fire(): string {
        if (this.ammoLoaded > 0) {
            this.ammoLoaded--;
            return `BANG! Weapon fired. Ammo remaining: ${this.ammoLoaded}/${this.maxAmmo}`;
        }
        return 'CLICK! Magazine is empty. Reload required.';
    }

    reload(): string {
        this.ammoLoaded = this.maxAmmo;
        return `CLACK! Weapon reloaded. Full magazine: ${this.ammoLoaded}/${this.maxAmmo}`;
    }

    checkStatus(): string {
        const percentage = ((this.ammoLoaded / this.maxAmmo) * 100).toFixed(0);
        return `Status: ${this.ammoLoaded}/${this.maxAmmo} rounds (${percentage}%)`;
    }

    toggleSafety(safetyOn: boolean): string {
        return safetyOn ? 'Safety: ON - Weapon secured' : 'Safety: OFF - Weapon ready to fire';
    }

    getAmmo(): number {
        return this.ammoLoaded;
    }

    setAmmo(amount: number): void {
        this.ammoLoaded = Math.min(amount, this.maxAmmo);
    }
}

export class FireCommand implements ICommand {
    private executor: WeaponExecutor;
    private previousAmmo: number = 0;

    constructor(executor: WeaponExecutor) {
        this.executor = executor;
        this.previousAmmo = executor.getAmmo();
    }

    execute(): string {
        this.previousAmmo = this.executor.getAmmo();
        return this.executor.fire();
    }

    undo(): string {
        this.executor.setAmmo(this.previousAmmo);
        return 'Fire command undone - ammo restored';
    }

    getDescription(): string {
        return 'Fire weapon';
    }
}

export class ReloadCommand implements ICommand {
    private executor: WeaponExecutor;
    private previousAmmo: number = 0;

    constructor(executor: WeaponExecutor) {
        this.executor = executor;
    }

    execute(): string {
        this.previousAmmo = this.executor.getAmmo();
        return this.executor.reload();
    }

    undo(): string {
        this.executor.setAmmo(this.previousAmmo);
        return 'Reload command undone - ammo reverted';
    }

    getDescription(): string {
        return 'Reload weapon';
    }
}

export class CheckStatusCommand implements ICommand {
    private executor: WeaponExecutor;

    constructor(executor: WeaponExecutor) {
        this.executor = executor;
    }

    execute(): string {
        return this.executor.checkStatus();
    }

    undo(): string {
        return 'Cannot undo status check';
    }

    getDescription(): string {
        return 'Check weapon status';
    }
}

export class RapidFireCommand implements ICommand {
    private executor: WeaponExecutor;
    private rounds: number;
    private previousAmmo: number = 0;

    constructor(executor: WeaponExecutor, rounds: number = 3) {
        this.executor = executor;
        this.rounds = rounds;
    }

    execute(): string {
        this.previousAmmo = this.executor.getAmmo();
        const results: string[] = [];

        for (let i = 0; i < this.rounds; i++) {
            results.push(this.executor.fire());
        }

        return `[RAPID FIRE SEQUENCE]\n${results.join('\n')}`;
    }

    undo(): string {
        this.executor.setAmmo(this.previousAmmo);
        return `Rapid fire sequence undone - fired ${this.rounds} rounds restored`;
    }

    getDescription(): string {
        return `Rapid fire (${this.rounds} rounds)`;
    }
}

export class CommandQueue {
    private commandQueue: ICommand[] = [];
    private commandHistory: ICommand[] = [];
    private executionResults: string[] = [];

    queueCommand(command: ICommand): void {
        this.commandQueue.push(command);
    }

    executeQueue(): string[] {
        const results: string[] = [];

        while (this.commandQueue.length > 0) {
            const command = this.commandQueue.shift()!;
            const result = command.execute();
            results.push(result);
            this.commandHistory.push(command);
            this.executionResults.push(result);
        }

        return results;
    }

    execute(command: ICommand): string {
        const result = command.execute();
        this.commandHistory.push(command);
        this.executionResults.push(result);
        return result;
    }

    undoLast(): string {
        if (this.commandHistory.length > 0) {
            const command = this.commandHistory.pop()!;
            const result = command.undo();
            this.executionResults.pop();
            return result;
        }
        return 'Nothing to undo';
    }

    undoN(n: number): string[] {
        const results: string[] = [];
        for (let i = 0; i < n && this.commandHistory.length > 0; i++) {
            const command = this.commandHistory.pop()!;
            results.push(command.undo());
            this.executionResults.pop();
        }
        return results;
    }

    getQueueSize(): number {
        return this.commandQueue.length;
    }

    getHistory(): string[] {
        return this.commandHistory.map(cmd => cmd.getDescription());
    }

    getResults(): string[] {
        return [...this.executionResults];
    }

    clearQueue(): void {
        this.commandQueue = [];
    }

    getHistorySize(): number {
        return this.commandHistory.length;
    }
}
