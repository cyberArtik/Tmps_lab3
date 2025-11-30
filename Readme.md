# Laboratory Work #3: Behavioral Design Patterns

**Course:** TMPS (Principles of Object-Oriented Programming & Design Patterns)  
**Student:** Ilico Artemie  
**Group:** FAF-231  

---

## Table of Contents

1. [Introduction](#introduction)
2. [Theory & Background](#theory--background)
3. [Implemented Behavioral Patterns](#implemented-behavioral-patterns)
   - [Strategy Pattern](#1-strategy-pattern)
   - [Observer Pattern](#2-observer-pattern)
   - [Command Pattern](#3-command-pattern)
4. [Project Structure](#project-structure)
5. [Implementation Details](#implementation-details)
6. [Usage Examples](#usage-examples)
7. [Results & Observations](#results--observations)
8. [Conclusions](#conclusions)

---

## Introduction

This laboratory work extends the gun shop management system by implementing three essential behavioral design patterns. Building on the foundation of creational patterns (from Lab 1) and structural patterns (from Lab 2), this work focuses on establishing flexible communication mechanisms between software entities.

### Motivation

In complex systems, controlling how objects communicate is as important as controlling their creation and composition. Behavioral design patterns solve this by:

- Encapsulating behavior variations
- Enabling runtime algorithm selection
- Creating loose coupling between communicating entities
- Supporting efficient event notification systems
- Enabling operation queuing and execution control

In the context of our gun shop system, behavioral patterns address:
- **Dynamic firing modes** for weapons (different attack strategies)
- **Inventory event notifications** to multiple interested parties
- **Weapon operation sequencing** with undo/redo capabilities

---

## Theory & Background

### What are Behavioral Design Patterns?

Behavioral patterns are concerned with object collaboration and the distribution of responsibility. They define how objects interact, describe how to compose objects into larger structures, and specify how control flows through a system.

Key characteristics:
- Focus on communication between objects
- Define patterns of responsibility
- Describe not just structures, but the dynamic aspects and patterns of control flow
- Often involve run-time decisions about object interactions

### Categories of Behavioral Patterns

1. **Chain of Responsibility** - Pass requests along a chain of handlers
2. **Command** - Encapsulate a request as an object
3. **Interpreter** - Define a grammar for a language
4. **Iterator** - Access elements of a collection sequentially
5. **Mediator** - Define an object that encapsulates how a set of objects interact
6. **Memento** - Capture and restore object state
7. **Observer** - Notify multiple objects about state changes
8. **State** - Allow object behavior to change with internal state
9. **Strategy** - Encapsulate interchangeable algorithms
10. **Template Method** - Define algorithm skeleton in a method
11. **Visitor** - Represent operations on elements of a structure

---

## Implemented Behavioral Patterns

### 1. Strategy Pattern

#### Purpose

The Strategy pattern defines a family of algorithms, encapsulates each one, and makes them interchangeable. It lets the algorithm vary independently from clients that use it.

#### Problem Solved

In the gun shop system, weapons need different firing capabilities:
- Single shot (high precision, slow rate of fire)
- Burst fire (medium precision, medium rate of fire)
- Automatic fire (low precision, high rate of fire)

Without the Strategy pattern, we would need multiple `Weapon` subclasses for each combination, leading to class explosion and tight coupling.

#### Implementation

**Location:** `src/domain/behavioral/strategy/FiringStrategy.ts`

**Key Components:**

1. **Strategy Interface** (`IFiringStrategy`)
   ```typescript
   export interface IFiringStrategy {
       fire(weapon: Weapon): string;
       getModeName(): string;
       getROF(): number;      // Rate of Fire
       getAccuracy(): number;  // Accuracy percentage
   }
   ```

2. **Concrete Strategies:**
   - `SingleShotStrategy` - High accuracy (95%), low ROF (0.5 rps)
   - `BurstFireStrategy` - Medium accuracy (75%), medium ROF (2 rps)
   - `AutomaticFireStrategy` - Low accuracy (55%), high ROF (6 rps)

3. **Context** (`WeaponController`)
   ```typescript
   export class WeaponController {
       private strategy: IFiringStrategy;
       
       setStrategy(strategy: IFiringStrategy): void {
           this.strategy = strategy;
       }
       
       fireWeapon(weapon: Weapon): string {
           return this.strategy.fire(weapon);
       }
   }
   ```

#### Key Benefits

- **Runtime Flexibility:** Switch firing modes at runtime without changing weapon code
- **Encapsulation:** Each strategy encapsulates its algorithm completely
- **Open/Closed Principle:** Easy to add new strategies without modifying existing code
- **Testability:** Each strategy can be tested independently
- **Eliminates Conditionals:** No need for if-else chains in weapon firing logic

#### Usage Example

```typescript
// Initialize weapon
const rifle = gunShop.createStandardRifle('HK416');

// Set to single shot mode
gunShop.setSingleShotMode();
console.log(gunShop.fireWeapon(rifle));
// Output: [SINGLE SHOT] HK416 fires with precision. Damage: 38.0

// Switch to automatic mode
gunShop.setAutomaticFireMode();
console.log(gunShop.fireWeapon(rifle));
// Output: [AUTOMATIC FIRE] HK416 unleashes 10 rounds automatically. Total damage: 220.0

// Get current strategy info
console.log(gunShop.getCurrentFiringMode());
// Output: Mode: Automatic Fire | ROF: 6 rps | Accuracy: 55%
```

---

### 2. Observer Pattern

#### Purpose

The Observer pattern defines a one-to-many dependency between objects such that when one object changes state, all its dependents are notified automatically and updated.

#### Problem Solved

In the gun shop inventory system, multiple parties need to be notified of inventory changes:
- **Security Personnel** - Need alerts when weapons are added/removed
- **Inventory Management** - Track statistics on weapon additions and removals
- **Email System** - Send notifications to authorized personnel
- **Maintenance Department** - Log all weapon upgrades

Without the Observer pattern, the inventory system would need to know about all these dependencies, creating tight coupling and making it difficult to add new observers.

#### Implementation

**Location:** `src/domain/behavioral/observer/InventoryObserver.ts`

**Key Components:**

1. **Observer Interface** (`IInventoryObserver`)
   ```typescript
   export interface IInventoryObserver {
       update(event: InventoryEvent): void;
       getName(): string;
   }
   ```

2. **Event Structure** (`InventoryEvent`)
   ```typescript
   export interface InventoryEvent {
       type: 'weapon-added' | 'weapon-removed' | 'weapon-upgraded' | 'inventory-empty';
       weapon?: Weapon;
       message: string;
       timestamp: Date;
   }
   ```

3. **Subject** (`InventoryManager`)
   ```typescript
   export class InventoryManager {
       private observers: IInventoryObserver[] = [];
       
       subscribe(observer: IInventoryObserver): void { }
       unsubscribe(observer: IInventoryObserver): void { }
       private notify(event: InventoryEvent): void { }
   }
   ```

4. **Concrete Observers:**
   - `SecurityAlert` - Logs security events with timestamps
   - `InventoryCounter` - Tracks statistics (additions, removals, upgrades)
   - `EmailNotifier` - Simulates sending email notifications
   - `MaintenanceLogger` - Records maintenance/upgrade events

#### Key Benefits

- **Loose Coupling:** Inventory system doesn't need to know observer details
- **Dynamic Subscriptions:** Observers can be added/removed at runtime
- **Automatic Notification:** When state changes, all observers are updated automatically
- **Separation of Concerns:** Each observer handles its own responsibility
- **Reusability:** Same observer can work with different subjects

#### Usage Example

```typescript
// Create and register observers
const securityAlert = gunShop.createSecurityAlert();
const inventoryCounter = gunShop.createInventoryCounter();
const emailNotifier = gunShop.createEmailNotifier();
const maintenanceLog = gunShop.createMaintenanceLogger();

console.log(`Registered ${gunShop.getObserverCount()} observers`);

// Add weapon - all observers are notified automatically
const newWeapon = gunShop.createStandardRifle('FN SCAR');
gunShop.addWeaponWithNotification(newWeapon);

// All observers received the notification
console.log(securityAlert.getLastAlert());
// Output: [10:52:46] SECURITY: Weapon added to inventory: FN SCAR (rifle)

console.log(inventoryCounter.getStats());
// Output: Items Added: 1 | Items Removed: 0 | Upgrades: 0

console.log(emailNotifier.getLastNotification());
// Output: [10:52:46] Email: Weapon added to inventory: FN SCAR (rifle)

// Upgrade weapon - maintenance logger is notified
gunShop.notifyWeaponUpgrade(newWeapon);
console.log(maintenanceLog.getLog()[0]);
// Output: [10:52:46] MAINTENANCE: Weapon upgraded: FN SCAR (rifle)
```

---

### 3. Command Pattern

#### Purpose

The Command pattern encapsulates a request as an object, thereby letting you parameterize clients with different requests, queue requests, and support undoable operations.

#### Problem Solved

In the gun shop system, we need to:
- **Queue operations** - Execute commands in specific order
- **Log operations** - Maintain history of all weapon actions
- **Undo operations** - Reverse previous commands (e.g., restore ammo after firing)
- **Schedule operations** - Execute multiple commands sequentially

Without the Command pattern, we would need special methods for each operation combination and would struggle with undoable operations.

#### Implementation

**Location:** `src/domain/behavioral/command/WeaponCommand.ts`

**Key Components:**

1. **Command Interface** (`ICommand`)
   ```typescript
   export interface ICommand {
       execute(): string;
       undo(): string;
       getDescription(): string;
   }
   ```

2. **Receiver** (`WeaponExecutor`)
   ```typescript
   export class WeaponExecutor {
       private ammoLoaded: number = 30;
       private maxAmmo: number = 30;
       
       fire(): string { }
       reload(): string { }
       checkStatus(): string { }
   }
   ```

3. **Concrete Commands:**
   - `FireCommand` - Fire one round
   - `ReloadCommand` - Reload magazine
   - `CheckStatusCommand` - Check weapon status
   - `RapidFireCommand` - Fire multiple rounds in sequence

4. **Invoker** (`CommandQueue`)
   ```typescript
   export class CommandQueue {
       private commandQueue: ICommand[] = [];
       private commandHistory: ICommand[] = [];
       
       queueCommand(command: ICommand): void { }
       executeQueue(): string[] { }
       execute(command: ICommand): string { }
       undoLast(): string { }
       undoN(n: number): string[] { }
   }
   ```

#### Key Benefits

- **Encapsulation:** Each operation is encapsulated as a command object
- **Queuing:** Commands can be queued and executed in order
- **Undo/Redo:** Easy to implement undo functionality with command history
- **Logging:** Full history of operations is automatically maintained
- **Decoupling:** Invoker doesn't need to know concrete command details
- **Macro Commands:** Can compose commands into sequences

#### Usage Example

```typescript
// Queue multiple commands
gunShop.queueFireCommand();
gunShop.queueFireCommand();
gunShop.queueFireCommand();

// Execute all queued commands
const results = gunShop.executeCommandQueue();
results.forEach((result, i) => {
    console.log(`Command ${i + 1}:`, result);
});
// Output:
// Command 1: BANG! Weapon fired. Ammo remaining: 29/30
// Command 2: BANG! Weapon fired. Ammo remaining: 28/30
// Command 3: BANG! Weapon fired. Ammo remaining: 27/30

// Check command history
console.log(gunShop.getCommandHistory());
// Output: ['Check weapon status', 'Fire weapon', 'Fire weapon', 'Fire weapon']

// Execute rapid fire and then undo
gunShop.queueRapidFireCommand(5);
gunShop.executeCommandQueue();

console.log(gunShop.executeStatusCheck());
// Output: Status: 25/30 rounds (83%)

// Undo last command
console.log(gunShop.undoLastCommand());
// Output: Rapid fire sequence undone - fired 5 rounds restored
```

---

## Project Structure

```
src/
├── client/
│   └── app.ts                          (Main client - demonstrates all patterns)
├── domain/
│   ├── models/
│   │   ├── Weapon.ts                   (Core weapon model)
│   │   └── Helmet.ts
│   ├── behavioral/                      (NEW - Behavioral Patterns)
│   │   ├── strategy/
│   │   │   └── FiringStrategy.ts       (Strategy Pattern Implementation)
│   │   ├── observer/
│   │   │   └── InventoryObserver.ts    (Observer Pattern Implementation)
│   │   └── command/
│   │       └── WeaponCommand.ts        (Command Pattern Implementation)
│   ├── facade/
│   │   └── GunShopFacade.ts            (UPDATED - Integrates behavioral patterns)
│   ├── decorator/
│   │   └── WeaponDecorator.ts          (Structural pattern)
│   ├── composite/
│   │   └── WeaponComposite.ts          (Structural pattern)
│   ├── adapter/
│   │   └── LegacyWeaponAdapter.ts      (Structural pattern)
│   └── inventory/
│       ├── Inventory.ts
│       └── AmmoClipPool.ts
├── factory/
│   ├── abstractFactory/
│   │   ├── CivilianFactory.ts
│   │   ├── IGunShopFactory.ts
│   │   └── MilitaryFactory.ts
│   └── factoryMethod/
│       ├── ConcreteCreators.ts
│       └── WeaponCreator.ts
├── prototype/
│   └── prototype.ts
└── utils/
    └── id.ts
```

---

## Implementation Details

### Integration with Facade Pattern

All behavioral patterns are integrated through the `GunShopFacade` class, which provides a clean interface to the client:

```typescript
// Strategy Pattern Methods
setFiringStrategy(strategy: IFiringStrategy): void
setSingleShotMode(): void
setBurstFireMode(): void
setAutomaticFireMode(): void
fireWeapon(weapon: Weapon): string
getCurrentFiringMode(): string

// Observer Pattern Methods
subscribeToInventory(observer: IInventoryObserver): void
unsubscribeFromInventory(observer: IInventoryObserver): void
createSecurityAlert(): SecurityAlert
createInventoryCounter(): InventoryCounter
createEmailNotifier(): EmailNotifier
createMaintenanceLogger(): MaintenanceLogger
addWeaponWithNotification(weapon: Weapon): void
removeWeaponWithNotification(weapon: Weapon): void
notifyWeaponUpgrade(weapon: Weapon): void
getObserverCount(): number

// Command Pattern Methods
queueFireCommand(): void
queueReloadCommand(): void
queueStatusCheckCommand(): void
queueRapidFireCommand(rounds: number): void
executeCommandQueue(): string[]
executeFire(): string
executeReload(): string
executeStatusCheck(): string
undoLastCommand(): string
undoCommands(count: number): string[]
getCommandHistory(): string[]
getQueueSize(): number
getCommandResults(): string[]
clearCommandQueue(): void
```

### Single Client Architecture

The application follows the principle of having a single client (`app.ts`) that uses the `GunShopFacade` to interact with the entire system. The facade abstracts:
- Factory Method (creational)
- Abstract Factory (creational)
- Builder (creational)
- Prototype (creational)
- Singleton (creational)
- Decorator (structural)
- Adapter (structural)
- Composite (structural)
- Facade (structural)
- **Strategy (behavioral)** - NEW
- **Observer (behavioral)** - NEW
- **Command (behavioral)** - NEW

---

## Usage Examples

### Example 1: Strategy Pattern for Different Engagement Scenarios

```typescript
// Long-range engagement - use single shot for accuracy
gunShop.setSingleShotMode();
const sniper = gunShop.createStandardRifle('Barrett M82');
console.log(gunShop.fireWeapon(sniper));
// Single shot with 95% accuracy

// Medium-range engagement - use burst fire for balance
gunShop.setBurstFireMode();
const assault = gunShop.createStandardRifle('M4A1');
console.log(gunShop.fireWeapon(assault));
// 3-round burst with 75% accuracy

// Close quarters - use automatic fire for suppression
gunShop.setAutomaticFireMode();
const submachine = gunShop.createStandardRifle('MP5');
console.log(gunShop.fireWeapon(submachine));
// Full auto with 55% accuracy
```

### Example 2: Observer Pattern for Inventory Management

```typescript
// Initialize monitoring system
const security = gunShop.createSecurityAlert();
const counter = gunShop.createInventoryCounter();
const email = gunShop.createEmailNotifier();

// As weapons are added, all observers track the events automatically
gunShop.addWeaponWithNotification(rifle1);
gunShop.addWeaponWithNotification(pistol1);
gunShop.addWeaponWithNotification(knife1);

// Query observer data
console.log(counter.getStats());
// Items Added: 3 | Items Removed: 0 | Upgrades: 0

console.log(email.getNotifications().length);
// 3 notifications sent

// Observers don't interfere with each other - each tracks independently
```

### Example 3: Command Pattern for Weapon Operation Sequencing

```typescript
// Build a complex firing sequence
gunShop.queueStatusCheckCommand();      // Check ammo
gunShop.queueFireCommand();              // Fire
gunShop.queueFireCommand();              // Fire again
gunShop.queueReloadCommand();           // Reload
gunShop.queueStatusCheckCommand();      // Check ammo again

// Execute entire sequence
const results = gunShop.executeCommandQueue();
// All commands execute in order

// Can undo individual operations
gunShop.undoLastCommand();              // Undo last status check

// Or batch undo
gunShop.undoCommands(3);                // Undo last 3 commands
```

---

## Results & Observations

### Pattern Effectiveness

1. **Strategy Pattern**
   - Successfully demonstrates runtime algorithm selection
   - Eliminates class explosion from multiple weapon subclasses
   - Each strategy is fully independent and testable
   - Easy to add new firing modes (e.g., semi-auto, burst-2-round)

2. **Observer Pattern**
   - Multiple observers can be added without modifying inventory code
   - Each observer maintains its own state independently
   - Notifications happen automatically and consistently
   - Easy to add new observers (e.g., analytics, logging)

3. **Command Pattern**
   - Provides full operation history and undo capability
   - Commands can be queued and executed in precise order
   - Separates the requester from the executor
   - Enables sophisticated weapon operation sequences

### System Benefits

- **Flexibility:** System can adapt to changing requirements easily
- **Maintainability:** Each pattern handles its concern independently
- **Extensibility:** New strategies, observers, or commands can be added without modifying existing code
- **Testability:** Each component can be tested in isolation
- **Reusability:** Patterns follow standard interfaces, making them interchangeable

### Performance Observations

- Strategy switching is O(1) constant time
- Observer notification is O(n) where n is number of observers
- Command queuing and execution scale linearly with command count
- Memory overhead is minimal - patterns use composition over inheritance

---

## Behavioral Patterns in Action

The demonstration in `app.ts` shows all three patterns working together:

### Demo 5: Strategy Pattern
- Demonstrates switching between Single Shot, Burst Fire, and Automatic Fire modes
- Shows how accuracy and ROF change with each strategy
- Illustrates runtime switching without code modification

### Demo 6: Observer Pattern
- Creates 4 different observers: Security, Counter, Email, Maintenance
- Shows how they react to inventory events
- Demonstrates independent tracking and notification

### Demo 7: Command Pattern
- Queues multiple firing commands
- Shows command history and undo functionality
- Demonstrates rapid fire sequences and reversal

### Demo 8: Integrated Usage
- Shows all patterns working together seamlessly
- Demonstrates how behavioral patterns complement structural patterns

---

## Conclusions

### Key Learnings

1. **Behavioral patterns focus on object communication** - They solve problems related to how objects interact and collaborate.

2. **Strategy Pattern enables algorithm flexibility** - Perfect for scenarios where you need to select from multiple algorithms at runtime.

3. **Observer Pattern creates automatic notifications** - Enables loose coupling between event sources and handlers.

4. **Command Pattern provides operation control** - Enables queuing, logging, undo/redo, and macro capabilities.

5. **Patterns work best together** - The three behavioral patterns, combined with structural and creational patterns from previous labs, create a robust, flexible system.

### Real-World Applications

The patterns implemented here have direct applications:

- **Strategy:** Database selection (MySQL, PostgreSQL, MongoDB), payment processors (PayPal, Stripe, Square), compression algorithms
- **Observer:** Event handling systems, UI frameworks (MVC/MVVM), publish-subscribe message brokers
- **Command:** Undo/redo systems, task queues, macro recording, transaction logging

### Future Enhancements

Potential extensions to this system:

1. **Add Iterator Pattern** - Iterate through weapon collections in different orders
2. **Add State Pattern** - Manage weapon states (loaded, jammed, overheated)
3. **Add Chain of Responsibility** - Process weapon upgrade requests through approval chain
4. **Add Mediator Pattern** - Coordinate complex interactions between multiple weapon systems
5. **Add Template Method** - Define common weapon operation sequences

---

## How to Run

```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Run the application
npm start

# Or build and run in one command
npm run dev
```

The application will display comprehensive demonstrations of all patterns with real output showing how they work.

---

## Pattern Summary Table

| Pattern | Purpose | Location | Key Classes |
|---------|---------|----------|-------------|
| **Strategy** | Runtime algorithm selection | `src/domain/behavioral/strategy/` | `IFiringStrategy`, `WeaponController`, Strategy implementations |
| **Observer** | Automatic event notification | `src/domain/behavioral/observer/` | `IInventoryObserver`, `InventoryManager`, Observer implementations |
| **Command** | Request encapsulation & queuing | `src/domain/behavioral/command/` | `ICommand`, `CommandQueue`, Command implementations |

---

**Author:** Ilico Artemie  
**Date:** November 2025  
**Course:** TMPS - Design Patterns  
**Laboratory:** #3 - Behavioral Design Patterns

## Introduction

Building upon the gun shop management system developed in previous laboratory works, this project extends the functionality by implementing structural design patterns. While creational patterns (Factory Method, Abstract Factory, Builder, Prototype, Singleton, Object Pool) addressed object creation mechanisms, structural patterns focus on composing objects and classes to form larger, more flexible structures.

The gun shop system needed enhancements in several areas:
- **Dynamic modification** of weapons without changing their core implementation
- **Integration** of legacy weapon systems with different interfaces
- **Simplified access** to the increasingly complex subsystem
- **Hierarchical organization** of weapons into loadouts and kits

Structural design patterns provide elegant solutions to these challenges while maintaining loose coupling and high cohesion.

## Theory

### Structural Design Patterns Overview
Structural patterns explain how to assemble objects and classes into larger structures while keeping these structures flexible and efficient. They use inheritance and composition to create new functionality.

### Implemented Patterns

#### 1. **Decorator Pattern**
The Decorator pattern allows behavior to be added to individual objects dynamically without affecting other objects of the same class. It provides a flexible alternative to subclassing for extending functionality.

**Key Benefits:**
- Add responsibilities to objects dynamically
- Avoid class explosion from multiple combinations
- Follow Open/Closed Principle
- More flexible than inheritance

#### 2. **Adapter Pattern**
The Adapter pattern allows incompatible interfaces to work together. It acts as a bridge between two incompatible interfaces by wrapping an existing class with a new interface.

**Key Benefits:**
- Integrate legacy code without modification
- Enable reuse of existing functionality
- Separate interface adaptation from business logic
- Follow Single Responsibility Principle

#### 3. **Facade Pattern**
The Facade pattern provides a simplified interface to a complex subsystem. It defines a higher-level interface that makes the subsystem easier to use by hiding its complexity.

**Key Benefits:**
- Simplify complex systems
- Reduce coupling between subsystems
- Provide a clean API for clients
- Hide implementation details

#### 4. **Composite Pattern** (Bonus)
The Composite pattern composes objects into tree structures to represent part-whole hierarchies. It allows clients to treat individual objects and compositions uniformly.

**Key Benefits:**
- Treat individual objects and compositions uniformly
- Create hierarchical structures
- Simplify client code
- Easy to add new component types

## Implementation & Explanation

### 1. Decorator Pattern

**Location:** `domain/decorator/WeaponDecorator.ts`

**Purpose:** Enable dynamic weapon upgrades without modifying the original `Weapon` class.

**Implementation:**

```typescript
// Base component interface
export interface IWeaponComponent {
  describe(): string;
  getDamage(): number;
  getWeight(): number;
  getName(): string;
}

// Concrete decorators add functionality
export class ScopeDecorator extends WeaponDecorator {
  getDamage(): number {
    return this.component.getDamage() + 15; // Adds damage
  }
  
  getWeight(): number {
    return this.component.getWeight() + 0.5; // Adds weight
  }
}
```

**Motivation:**
In a real gun shop, customers often want to modify weapons with attachments like scopes, silencers, or extended magazines. Creating a subclass for every possible combination would lead to class explosion. The Decorator pattern allows stacking modifications dynamically:

```typescript
let weapon = new WeaponComponent(baseRifle);
weapon = new ScopeDecorator(weapon);
weapon = new SilencerDecorator(weapon);
weapon = new ExtendedMagDecorator(weapon);
```

**Key Features:**
- Each decorator adds specific functionality (damage boost, weight change)
- Decorators can be stacked in any order
- Original weapon object remains unchanged
- New decorators can be added without modifying existing code

---

### 2. Adapter Pattern

**Location:** `domain/adapter/LegacyWeaponAdapter.ts`

**Purpose:** Integrate legacy weapon systems that use different naming conventions and interfaces.

**Implementation:**

```typescript
// Legacy system with incompatible interface
export class LegacyWeapon {
  getWeaponName(): string { /* ... */ }
  getAttackPower(): number { /* ... */ }  // Not "damage"
  getMass(): number { /* ... */ }          // Not "weight"
}

// Adapter converts legacy to modern interface
export class LegacyWeaponAdapter extends Weapon {
  constructor(legacyWeapon: LegacyWeapon) {
    super(
      legacyWeapon.getWeaponName(),
      LegacyWeaponAdapter.mapCategory(legacyWeapon.getWeaponCategory()),
      legacyWeapon.getAttackPower(), // Maps to damage
      legacyWeapon.getMass()         // Maps to weight
    );
  }
}
```

When acquiring weapons from external vendors or integrating historical weapon databases, the data format often differs from our system's interface. The Adapter pattern allows seamless integration without:
- Modifying the legacy system
- Changing our modern `Weapon` interface
- Duplicating weapon data

The adapter translates between interfaces, mapping `attackPower` → `damage`, `mass` → `weight`, and converting category strings to our `WeaponType` enum.

---

### 3. Facade Pattern

**Location:** `domain/facade/GunShopFacade.ts`

**Purpose:** Provide a simplified, unified interface to the complex gun shop subsystem.

**Implementation:**

```typescript
export class GunShopFacade {
  private inventory: Inventory;
  private ammoPool: AmmoClipPool;
  private civFactory: CivilianFactory;
  private milFactory: MilitaryFactory;

  // Simple interface methods
  createStandardPistol(name?: string): Weapon {
    const pistol = new PistolCreator().orderWeapon(name);
    this.inventory.add(pistol);
    return pistol;
  }

  upgradeWeapon(weapon: Weapon, upgrades: string[]): IWeaponComponent {
    let component: IWeaponComponent = new WeaponComponent(weapon);
    upgrades.forEach(upgrade => {
      switch (upgrade.toLowerCase()) {
        case 'scope': component = new ScopeDecorator(component); break;
        // ... other upgrades
      }
    });
    return component;
  }
}
```

As the system grew with multiple factories, builders, decorators, adapters, and inventory management, the client code became increasingly complex. Without the facade, creating and upgrading a weapon required:

```typescript
// Without Facade - Complex
const creator = new RifleCreator();
const weapon = creator.orderWeapon('AK-47');
const inventory = Inventory.getInstance();
inventory.add(weapon);
let component = new WeaponComponent(weapon);
component = new ScopeDecorator(component);
component = new SilencerDecorator(component);
```

With the facade, this simplifies to:

```typescript
// With Facade - Simple
const weapon = gunShop.createStandardRifle('AK-47');
const upgraded = gunShop.upgradeWeapon(weapon, ['scope', 'silencer']);
```

The facade hides complexity, manages subsystem coordination, and provides a clean API.

**Key Features:**
- Single point of entry for the system
- Encapsulates subsystem complexity
- Automatically manages inventory
- Simplifies decorator application
- Handles ammo pool management

---

### 4. Composite Pattern

**Location:** `domain/composite/WeaponComposite.ts`

**Purpose:** Organize weapons into hierarchical kits and loadouts, treating individual weapons and weapon collections uniformly.

**Implementation:**

```typescript
// Component interface
export interface IWeaponKit {
  getTotalDamage(): number;
  getTotalWeight(): number;
  describe(): string;
}

// Leaf: individual weapon
export class WeaponLeaf implements IWeaponKit {
  constructor(private weapon: Weapon) {}
  getTotalDamage(): number { return this.weapon.damage; }
}

// Composite: weapon kit
export class WeaponKit implements IWeaponKit {
  private items: IWeaponKit[] = [];
  
  add(item: IWeaponKit): void { this.items.push(item); }
  
  getTotalDamage(): number {
    return this.items.reduce((sum, item) => sum + item.getTotalDamage(), 0);
  }
}
```

Military and tactical operations require organizing weapons into loadouts (e.g., "Assault Loadout" with rifle, pistol, knife). The Composite pattern allows:
- Treating single weapons and weapon kits uniformly
- Creating hierarchical structures (kits within kits)
- Calculating aggregate statistics (total damage, weight)
- Easy management of complex weapon packages

**Usage Example:**

```typescript
const assaultLoadout = new WeaponKit('Assault Loadout');
assaultLoadout.add(new WeaponLeaf(rifle));
assaultLoadout.add(new WeaponLeaf(pistol));
assaultLoadout.add(new WeaponLeaf(knife));

const missionGear = new WeaponKit('Mission Gear');
missionGear.add(assaultLoadout);        // Kit in kit
missionGear.add(sniperLoadout);
console.log(missionGear.getTotalDamage()); // Recursive calculation
```

---

## Project Structure

The project follows a clean, organized structure grouped by responsibilities:

```
project/
├── client/
│   └── client.ts              # Single unified client
├── domain/
│   ├── models/
│   │   ├── Weapon.ts          # Core weapon model
│   │   └── Helmet.ts          # Helmet model
│   ├── factory/
│   │   ├── factoryMethod/
│   │   │   ├── WeaponCreator.ts
│   │   │   └── ConcreteCreators.ts
│   │   └── abstractFactory/
│   │       ├── IGunShopFactory.ts
│   │       ├── CivilianFactory.ts
│   │       └── MilitaryFactory.ts
│   ├── builder/
│   │   └── weaponBuilder.ts
│   ├── prototype/
│   │   └── prototype.ts
│   ├── inventory/
│   │   ├── Inventory.ts       # Singleton
│   │   └── AmmoClipPool.ts    # Object Pool
│   ├── decorator/             # NEW: Structural pattern
│   │   └── WeaponDecorator.ts
│   ├── adapter/               # NEW: Structural pattern
│   │   └── LegacyWeaponAdapter.ts
│   ├── facade/                # NEW: Structural pattern
│   │   └── GunShopFacade.ts
│   └── composite/             # NEW: Structural pattern
│       └── WeaponComposite.ts
└── utilities/
    └── id.ts
```

---

## Results & Demonstration

### Console Output Example

```
=== GUN SHOP SYSTEM - STRUCTURAL PATTERNS DEMO ===

--- 1. FACADE PATTERN: Simplified System Access ---
Created: Glock 19 (pistol) – dmg:25 w:1.2 atts:[]
Created: M4A1 (rifle) – dmg:40 w:3.5 atts:[]
Custom built: Desert Eagle (pistol) – dmg:50 w:2.2 atts:[Gold Plating,Extended Barrel]

--- 2. DECORATOR PATTERN: Dynamic Weapon Upgrades ---
Base weapon: AK-47 (rifle) – dmg:40 w:3.5 atts:[]
Base damage: 40 Base weight: 3.5

Upgraded weapon: AK-47 (rifle) – dmg:40 w:3.5 atts:[] + [Scope: +15 dmg, +0.5kg] + [Silencer: -5 dmg, +0.3kg, stealth] + [Extended Mag: +5 dmg, +0.4kg]
New damage: 55 New weight: 4.7

--- 3. ADAPTER PATTERN: Legacy System Integration ---
Imported legacy weapon: Thompson M1928 (rifle) – dmg:35 w:4.8 atts:[Legacy Import] [Adapted from legacy system]

--- 4. COMPOSITE PATTERN: Weapon Kits/Loadouts ---
Kit: Assault Loadout
  Total Damage: 80
  Total Weight: 5.2kg
  Contents:
  SCAR-L (rifle) – dmg:40 w:3.5 atts:[]
  P226 (pistol) – dmg:25 w:1.2 atts:[]
  Karambit (knife) – dmg:15 w:0.5 atts:[]

Kit: Full Mission Gear
  Total Damage: 225
  Total Weight: 19.2kg
  [Contains multiple loadouts]
```

### Pattern Benefits Demonstrated

1. **Decorator Pattern:**
   - Dynamically added scope (+15 dmg, +0.5kg)
   - Added silencer (-5 dmg, +0.3kg, stealth)
   - Added extended mag (+5 dmg, +0.4kg)
   - Final stats: 55 damage, 4.7kg (from base 40 damage, 3.5kg)

2. **Adapter Pattern:**
   - Successfully imported "Thompson M1928" from legacy system
   - Mapped "Submachine Gun" category to "rifle" type
   - Converted incompatible interface seamlessly

3. **Facade Pattern:**
   - Single line weapon creation: `gunShop.createStandardPistol()`
   - Simplified upgrades: `gunShop.upgradeWeapon(weapon, ['scope', 'laser'])`
   - Automatic inventory management
   - Clean API hiding subsystem complexity

4. **Composite Pattern:**
   - Created hierarchical weapon loadouts
   - Calculated aggregate statistics across kits
   - Treated individual weapons and kits uniformly
   - Built composite of composites (mission gear containing loadouts)

---

## Conclusions

### Achievements

1. **Successfully implemented 4 structural design patterns:**
   - Decorator: Dynamic weapon modification
   - Adapter: Legacy system integration
   - Facade: Simplified system interface
   - Composite: Hierarchical weapon organization

2. **Integration with creational patterns:**
   - Facade encapsulates all creational patterns
   - Decorators enhance factory-created weapons
   - Adapters work with prototype pattern
   - Composites organize builder-created weapons

3. **Single client principle:**
   - All functionality accessible through `client.ts`
   - Facade serves as single system entry point
   - Client code is clean and maintainable

4. **Clean architecture:**
   - Proper package organization
   - Clear separation of concerns
   - Follows SOLID principles
   - Easy to extend and maintain

### Key Learnings

1. **Decorator vs Inheritance:** Decorators provide much more flexibility than creating subclasses for every weapon variant. We can now create thousands of weapon configurations without class explosion.

2. **Adapter Value:** Legacy integration doesn't require modifying old code. The adapter pattern enabled seamless integration of incompatible systems.

3. **Facade Importance:** As systems grow complex, a facade becomes essential. It dramatically simplifies client code and provides a stable interface even as the subsystem evolves.

4. **Composite Power:** Hierarchical structures are naturally modeled with the Composite pattern. Uniform treatment of leaves and composites simplifies code significantly.

### Real-World Applications

- **Decorator:** UI components, stream processors, middleware chains
- **Adapter:** Third-party API integration, legacy system modernization
- **Facade:** Library interfaces, microservice APIs, complex subsystem access
- **Composite:** File systems, GUI widgets, organizational hierarchies

### Future Enhancements

1. **Proxy Pattern:** Add lazy loading for weapon data, access control for restricted weapons
2. **Bridge Pattern:** Separate weapon implementation from platform (PC, console, mobile)
3. **Flyweight Pattern:** Optimize memory for weapons with shared characteristics
4. **Chain of Responsibility:** Implement weapon upgrade approval workflow

---

## References

- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software*
- Refactoring.Guru - Structural Design Patterns: https://refactoring.guru/design-patterns/structural-patterns
- Freeman, E., & Freeman, E. (2004). *Head First Design Patterns*

---

