"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandQueue = exports.RapidFireCommand = exports.CheckStatusCommand = exports.ReloadCommand = exports.FireCommand = exports.WeaponExecutor = void 0;
/**
 * Receiver: WeaponExecutor
 * Knows how to perform the actual work associated with commands
 */
class WeaponExecutor {
    constructor() {
        this.ammoLoaded = 30;
        this.maxAmmo = 30;
    }
    /**
     * Fire the weapon
     */
    fire() {
        if (this.ammoLoaded > 0) {
            this.ammoLoaded--;
            return `BANG! Weapon fired. Ammo remaining: ${this.ammoLoaded}/${this.maxAmmo}`;
        }
        return 'CLICK! Magazine is empty. Reload required.';
    }
    /**
     * Reload the weapon
     */
    reload() {
        this.ammoLoaded = this.maxAmmo;
        return `CLACK! Weapon reloaded. Full magazine: ${this.ammoLoaded}/${this.maxAmmo}`;
    }
    /**
     * Check weapon status
     */
    checkStatus() {
        const percentage = ((this.ammoLoaded / this.maxAmmo) * 100).toFixed(0);
        return `Status: ${this.ammoLoaded}/${this.maxAmmo} rounds (${percentage}%)`;
    }
    /**
     * Safety on/off
     */
    toggleSafety(safetyOn) {
        return safetyOn ? 'Safety: ON - Weapon secured' : 'Safety: OFF - Weapon ready to fire';
    }
    /**
     * Get current ammo
     */
    getAmmo() {
        return this.ammoLoaded;
    }
    /**
     * Set ammo (for undo operations)
     */
    setAmmo(amount) {
        this.ammoLoaded = Math.min(amount, this.maxAmmo);
    }
}
exports.WeaponExecutor = WeaponExecutor;
/**
 * Concrete Command: Fire Command
 * Encapsulates the action of firing the weapon
 */
class FireCommand {
    constructor(executor) {
        this.previousAmmo = 0;
        this.executor = executor;
        this.previousAmmo = executor.getAmmo();
    }
    execute() {
        this.previousAmmo = this.executor.getAmmo();
        return this.executor.fire();
    }
    undo() {
        this.executor.setAmmo(this.previousAmmo);
        return 'Fire command undone - ammo restored';
    }
    getDescription() {
        return 'Fire weapon';
    }
}
exports.FireCommand = FireCommand;
/**
 * Concrete Command: Reload Command
 * Encapsulates the action of reloading the weapon
 */
class ReloadCommand {
    constructor(executor) {
        this.previousAmmo = 0;
        this.executor = executor;
    }
    execute() {
        this.previousAmmo = this.executor.getAmmo();
        return this.executor.reload();
    }
    undo() {
        this.executor.setAmmo(this.previousAmmo);
        return 'Reload command undone - ammo reverted';
    }
    getDescription() {
        return 'Reload weapon';
    }
}
exports.ReloadCommand = ReloadCommand;
/**
 * Concrete Command: Check Status Command
 * Encapsulates the action of checking weapon status
 */
class CheckStatusCommand {
    constructor(executor) {
        this.executor = executor;
    }
    execute() {
        return this.executor.checkStatus();
    }
    undo() {
        return 'Cannot undo status check';
    }
    getDescription() {
        return 'Check weapon status';
    }
}
exports.CheckStatusCommand = CheckStatusCommand;
/**
 * Concrete Command: Rapid Fire Command
 * Encapsulates multiple fire commands in sequence
 */
class RapidFireCommand {
    constructor(executor, rounds = 3) {
        this.previousAmmo = 0;
        this.executor = executor;
        this.rounds = rounds;
    }
    execute() {
        this.previousAmmo = this.executor.getAmmo();
        const results = [];
        for (let i = 0; i < this.rounds; i++) {
            results.push(this.executor.fire());
        }
        return `[RAPID FIRE SEQUENCE]\n${results.join('\n')}`;
    }
    undo() {
        this.executor.setAmmo(this.previousAmmo);
        return `Rapid fire sequence undone - fired ${this.rounds} rounds restored`;
    }
    getDescription() {
        return `Rapid fire (${this.rounds} rounds)`;
    }
}
exports.RapidFireCommand = RapidFireCommand;
/**
 * Invoker: CommandQueue
 * Maintains a queue of commands and executes them
 * Also maintains history for undo functionality
 */
class CommandQueue {
    constructor() {
        this.commandQueue = [];
        this.commandHistory = [];
        this.executionResults = [];
    }
    /**
     * Queue a command for execution
     */
    queueCommand(command) {
        this.commandQueue.push(command);
    }
    /**
     * Execute all queued commands in order
     */
    executeQueue() {
        const results = [];
        while (this.commandQueue.length > 0) {
            const command = this.commandQueue.shift();
            const result = command.execute();
            results.push(result);
            this.commandHistory.push(command);
            this.executionResults.push(result);
        }
        return results;
    }
    /**
     * Execute a single command immediately
     */
    execute(command) {
        const result = command.execute();
        this.commandHistory.push(command);
        this.executionResults.push(result);
        return result;
    }
    /**
     * Undo the last executed command
     */
    undoLast() {
        if (this.commandHistory.length > 0) {
            const command = this.commandHistory.pop();
            const result = command.undo();
            this.executionResults.pop();
            return result;
        }
        return 'Nothing to undo';
    }
    /**
     * Undo multiple commands
     */
    undoN(n) {
        const results = [];
        for (let i = 0; i < n && this.commandHistory.length > 0; i++) {
            const command = this.commandHistory.pop();
            results.push(command.undo());
            this.executionResults.pop();
        }
        return results;
    }
    /**
     * Get the command queue size
     */
    getQueueSize() {
        return this.commandQueue.length;
    }
    /**
     * Get history of executed commands
     */
    getHistory() {
        return this.commandHistory.map(cmd => cmd.getDescription());
    }
    /**
     * Get execution results
     */
    getResults() {
        return [...this.executionResults];
    }
    /**
     * Clear the queue (not executed commands)
     */
    clearQueue() {
        this.commandQueue = [];
    }
    /**
     * Get total commands in history
     */
    getHistorySize() {
        return this.commandHistory.length;
    }
}
exports.CommandQueue = CommandQueue;
