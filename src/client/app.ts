import { GunShopFacade } from '../domain/facade/GunShopFacade';
import { WeaponLeaf, WeaponKit } from '../domain/composite/WeaponComposite';


console.log('\n' + '='.repeat(80));
console.log('           GUN SHOP MANAGEMENT SYSTEM - COMPLETE DEMO');
console.log('           Structural & Behavioral Design Patterns Implementation');
console.log('='.repeat(80) + '\n');

const gunShop = new GunShopFacade(10, 30);

console.log('System initialized successfully!\n');
console.log(gunShop.getSystemStatus());

console.log('\n' + '─'.repeat(80));
console.log('DEMO 1: FACADE PATTERN - Simplified System Access');
console.log('─'.repeat(80));

console.log('>>> Creating standard weapons (Factory Method hidden by Facade)...');
const pistol1 = gunShop.createStandardPistol('Glock 19');
const rifle1 = gunShop.createStandardRifle('M4A1');
const knife1 = gunShop.createStandardKnife('Combat Knife');

console.log('  Created:', pistol1.describe());
console.log('  Created:', rifle1.describe());
console.log('  Created:', knife1.describe());

console.log('\n>>> Purchasing equipment packages (Abstract Factory hidden)...');
const civPackage = gunShop.purchaseCivilianPackage();
const milPackage = gunShop.purchaseMilitaryPackage();

console.log('  Civilian Package:', civPackage.weapon.describe(), '|', civPackage.helmet.describe());
console.log('  Military Package:', milPackage.weapon.describe(), '|', milPackage.helmet.describe());

console.log('\n>>> Building custom weapon (Builder pattern hidden)...');
const customWeapon = gunShop.buildCustomWeapon(
    'Desert Eagle .50',
    'pistol',
    60,
    2.5,
    ['Gold Plating', 'Extended Barrel', 'Custom Grip']
);
console.log('  Custom Built:', customWeapon.describe());

// DEMONSTRATION 2: DECORATOR PATTERN
console.log('\n' + '─'.repeat(80));
console.log('DEMO 2: DECORATOR PATTERN - Dynamic Weapon Upgrades');
console.log('─'.repeat(80));

console.log('>>> Creating base rifle...');
const baseRifle = gunShop.createStandardRifle('AK-47');
console.log('  Base Weapon:', baseRifle.describe());
console.log(`  Base Stats: Damage=${baseRifle.damage}, Weight=${baseRifle.weight}kg`);

console.log('\n>>> Applying single upgrade (Scope)...');
const withScope = gunShop.upgradeWeapon(baseRifle, ['scope']);
console.log('  Upgraded:', withScope.describe());
console.log(`  New Stats: Damage=${withScope.getDamage()}, Weight=${withScope.getWeight()}kg`);

console.log('\n>>> Applying multiple upgrades (Scope + Silencer + Extended Mag)...');
const fullyUpgraded = gunShop.upgradeWeapon(baseRifle, ['scope', 'silencer', 'extendedmag']);
console.log('  Fully Upgraded:', fullyUpgraded.describe());
console.log(`  Final Stats: Damage=${fullyUpgraded.getDamage()}, Weight=${fullyUpgraded.getWeight()}kg`);
console.log(`  Damage Increase: +${fullyUpgraded.getDamage() - baseRifle.damage} (+${Math.round((fullyUpgraded.getDamage() - baseRifle.damage) / baseRifle.damage * 100)}%)`);

console.log('\n>>> Upgrading pistol with tactical attachments...');
const tacticalPistol = gunShop.createStandardPistol('SIG P226');
const upgradedPistol = gunShop.upgradeWeapon(tacticalPistol, ['laser', 'silencer', 'extendedmag']);
console.log('  Base:', tacticalPistol.describe());
console.log('  Tactical Version:', upgradedPistol.describe());
console.log(`  Stats: Damage=${upgradedPistol.getDamage()}, Weight=${upgradedPistol.getWeight().toFixed(1)}kg`);

// DEMONSTRATION 3: ADAPTER PATTERN
console.log('\n' + '─'.repeat(80));
console.log('DEMO 3: ADAPTER PATTERN - Legacy System Integration');
console.log('─'.repeat(80));

console.log('>>> Importing weapons from legacy database...');
console.log('    (Legacy system uses: attackPower, mass, weaponCategory)');
console.log('    (Modern system uses: damage, weight, type)\n');

const legacy1 = gunShop.importLegacyWeapon(
    'Colt M1911',
    'Semi-Automatic Pistol',
    35,
    1.1,
    ['Original Grips']
);
console.log('  Imported:', legacy1.describe());
console.log('  Legacy Info:', legacy1.getLegacyInfo());

const legacy2 = gunShop.importLegacyWeapon(
    'Thompson M1928',
    'Submachine Gun',
    40,
    4.9,
    ['Drum Magazine']
);
console.log('  Imported:', legacy2.describe());

const legacy3 = gunShop.importLegacyWeapon(
    'Winchester Model 1897',
    'Pump-Action Shotgun',
    55,
    3.6
);
console.log('  Imported:', legacy3.describe());

const legacy4 = gunShop.importLegacyWeapon(
    'M1 Garand',
    'Battle Rifle',
    50,
    4.3,
    ['Bayonet']
);
console.log('  Imported:', legacy4.describe());

console.log('\n>>> All legacy weapons now work seamlessly with modern system!');

// DEMONSTRATION 4: COMPOSITE PATTERN
console.log('\n' + '─'.repeat(80));
console.log('DEMO 4: COMPOSITE PATTERN - Weapon Kits & Loadouts');
console.log('─'.repeat(80));

console.log('>>> Creating weapons for loadouts...');
const scar = new WeaponLeaf(gunShop.createStandardRifle('SCAR-L'));
const p226 = new WeaponLeaf(gunShop.createStandardPistol('P226'));
const karambit = new WeaponLeaf(gunShop.createStandardKnife('Karambit'));

console.log('\n>>> Creating Assault Loadout (Composite)...');
const assaultLoadout = new WeaponKit('Assault Loadout');
assaultLoadout.add(scar);
assaultLoadout.add(p226);
assaultLoadout.add(karambit);

console.log(assaultLoadout.describe());
console.log(`  Statistics: ${assaultLoadout.getItemCount()} items, ${assaultLoadout.getTotalDamage()} total damage, ${assaultLoadout.getTotalWeight().toFixed(1)}kg total weight`);

console.log('\n>>> Creating Sniper Loadout (Composite)...');
const sniperRifle = new WeaponLeaf(
    gunShop.buildCustomWeapon('Barrett M82', 'rifle', 120, 14.0, ['Long Range Scope', 'Bipod'])
);
const sidearm = new WeaponLeaf(gunShop.createStandardPistol('FN Five-Seven'));
const tacKnife = new WeaponLeaf(gunShop.createStandardKnife('Tactical Knife'));

const sniperLoadout = new WeaponKit('Sniper Loadout');
sniperLoadout.add(sniperRifle);
sniperLoadout.add(sidearm);
sniperLoadout.add(tacKnife);

console.log(sniperLoadout.describe());

console.log('\n>>> Creating Mission Gear (Composite of Composites)...');
const missionGear = new WeaponKit('Full Mission Gear');
missionGear.add(assaultLoadout);
missionGear.add(sniperLoadout);

console.log(missionGear.describe());
console.log(`   Total: ${missionGear.getItemCount()} weapons, ${missionGear.getTotalDamage()} combined damage`);

// DEMONSTRATION 8: STRATEGY PATTERN - Behavioral Pattern #1
console.log('\n' + '─'.repeat(80));
console.log('DEMO 5: STRATEGY PATTERN - Dynamic Firing Modes (Behavioral Pattern #1)');
console.log('─'.repeat(80));

console.log('>>> Weapon equipped with firing mode selector...\n');
const demoRifle = gunShop.createStandardRifle('HK416');
console.log('Rifle:', demoRifle.describe());

console.log('\n>>> Switching to SINGLE SHOT mode...');
gunShop.setSingleShotMode();
console.log('Current Mode:', gunShop.getCurrentFiringMode());
console.log('  Result:', gunShop.fireWeapon(demoRifle));

console.log('\n>>> Switching to BURST FIRE mode...');
gunShop.setBurstFireMode();
console.log('Current Mode:', gunShop.getCurrentFiringMode());
console.log('  Result:', gunShop.fireWeapon(demoRifle));

console.log('\n>>> Switching to AUTOMATIC FIRE mode...');
gunShop.setAutomaticFireMode();
console.log('Current Mode:', gunShop.getCurrentFiringMode());
console.log('  Result:', gunShop.fireWeapon(demoRifle));

console.log('\n>>> Back to SINGLE SHOT for precision...');
gunShop.setSingleShotMode();
console.log('Current Mode:', gunShop.getCurrentFiringMode());
console.log('  Result:', gunShop.fireWeapon(demoRifle));

// DEMONSTRATION 9: OBSERVER PATTERN - Behavioral Pattern #2
console.log('\n' + '─'.repeat(80));
console.log('DEMO 6: OBSERVER PATTERN - Inventory Notifications (Behavioral Pattern #2)');
console.log('─'.repeat(80));

console.log('>>> Setting up observers for inventory monitoring...\n');

const securityAlert = gunShop.createSecurityAlert();
const inventoryCounter = gunShop.createInventoryCounter();
const emailNotifier = gunShop.createEmailNotifier();
const maintenanceLog = gunShop.createMaintenanceLogger();

console.log(`Registered ${gunShop.getObserverCount()} observers (Security, Counter, Email, Maintenance)\n`);

console.log('>>> Adding new weapon to inventory (all observers notified)...');
const newWeapon = gunShop.createStandardRifle('FN SCAR');
gunShop.addWeaponWithNotification(newWeapon);
console.log('  Security Alert:', securityAlert.getLastAlert());
console.log('  Inventory Stats:', inventoryCounter.getStats());
console.log('  Email Sent:', emailNotifier.getLastNotification());

console.log('\n>>> Upgrading weapon (maintenance logger notified)...');
const upgradedWeapon = gunShop.upgradeWeapon(newWeapon, ['scope', 'laser']);
gunShop.notifyWeaponUpgrade(newWeapon);
console.log('  Maintenance Log Entry:', maintenanceLog.getLog()[0]);

console.log('\n>>> Adding another weapon...');
const anotherWeapon = gunShop.createStandardPistol('Beretta M9');
gunShop.addWeaponWithNotification(anotherWeapon);
console.log('  Total Events Tracked:', inventoryCounter.getStats());

// DEMONSTRATION 10: COMMAND PATTERN - Behavioral Pattern #3
console.log('\n' + '─'.repeat(80));
console.log('DEMO 7: COMMAND PATTERN - Command Queue & Operations (Behavioral Pattern #3)');
console.log('─'.repeat(80));

console.log('>>> Weapon operational sequence with command queue...\n');

console.log('>>> Initial Status:');
console.log(' ', gunShop.executeStatusCheck());

console.log('\n>>> Queuing firing commands...');
gunShop.queueFireCommand();
gunShop.queueFireCommand();
gunShop.queueFireCommand();
console.log('  Queue Size:', gunShop.getQueueSize(), 'commands waiting');

console.log('\n>>> Executing all queued commands...');
const results = gunShop.executeCommandQueue();
results.forEach((result, i) => {
    console.log(`  Command ${i + 1}:`, result);
});

console.log('\n>>> Command history:');
gunShop.getCommandHistory().forEach((cmd, i) => {
    console.log(`  ${i + 1}. ${cmd}`);
});

console.log('\n>>> Reloading weapon (immediate command)...');
console.log(' ', gunShop.executeReload());

console.log('\n>>> Checking status after reload...');
console.log(' ', gunShop.executeStatusCheck());

console.log('\n>>> Executing rapid fire sequence...');
gunShop.queueRapidFireCommand(5);
const rapidResults = gunShop.executeCommandQueue();
rapidResults.forEach(r => console.log(' ', r));

console.log('\n>>> Final Status:');
console.log(' ', gunShop.executeStatusCheck());

console.log('\n>>> Command execution results summary:');
console.log('  Total Commands Executed:', gunShop.getCommandHistory().length);

console.log('\n>>> Testing undo functionality...');
console.log('  Current ammo:', gunShop.executeStatusCheck());
console.log('  Firing one round...');
gunShop.executeFire();
console.log('  After fire:', gunShop.executeStatusCheck());
console.log('  Undoing last fire command...');
console.log(' ', gunShop.undoLastCommand());
console.log('  After undo:', gunShop.executeStatusCheck());

// DEMONSTRATION 11: INTEGRATED USAGE - All Patterns Together
console.log('\n' + '─'.repeat(80));
console.log('DEMO 8: INTEGRATED USAGE - All Patterns Working Together');
console.log('─'.repeat(80));
console.log('Demonstrating how all patterns integrate seamlessly\n');

console.log('>>> Step 1: Import legacy weapon (Adapter)...');
const vintageRevolver = gunShop.importLegacyWeapon(
    'Colt Python .357',
    'Revolver',
    45,
    1.3
);
console.log('  ', vintageRevolver.describe());

console.log('\n>>> Step 2: Upgrade with modern attachments (Decorator)...');
const modernizedRevolver = gunShop.upgradeWeapon(vintageRevolver, ['laser', 'foregrip']);
console.log('  ', modernizedRevolver.describe());

console.log('\n>>> Step 3: Create copy for backup (Prototype)...');
const backupRevolver = gunShop.duplicateWeapon(vintageRevolver);
console.log('  ', backupRevolver.describe());

console.log('\n>>> Step 4: Build custom weapon (Builder)...');
const customRifle = gunShop.buildCustomWeapon(
    'Tactical M16A4',
    'rifle',
    55,
    3.8,
    ['ACOG Scope', 'Foregrip', 'Flashlight']
);
console.log('  ', customRifle.describe());

console.log('\n>>> Step 5: Organize into special operations loadout (Composite)...');
const specialOpsKit = new WeaponKit('Special Operations Kit');
specialOpsKit.add(new WeaponLeaf(customRifle));
specialOpsKit.add(new WeaponLeaf(vintageRevolver));
specialOpsKit.add(new WeaponLeaf(backupRevolver));

console.log(specialOpsKit.describe());

// DEMONSTRATION 12: INVENTORY MANAGEMENT
console.log('\n' + '─'.repeat(80));
console.log('DEMO 9: INVENTORY MANAGEMENT (Singleton via Facade)');
console.log('─'.repeat(80) + '\n');

console.log(gunShop.getInventorySummary());

// DEMONSTRATION 13: AMMO POOL MANAGEMENT
console.log('\n' + '─'.repeat(80));
console.log('DEMO 10: AMMO POOL MANAGEMENT (Object Pool via Facade)');
console.log('─'.repeat(80) + '\n');

console.log('>>> Acquiring ammo clips from pool...');
const clip1 = gunShop.getAmmoClip();
const clip2 = gunShop.getAmmoClip();
const clip3 = gunShop.getAmmoClip();

console.log(`  Acquired clip 1: ${clip1 !== null ? 'Success' : 'Failed'} (${clip1?.rounds} rounds)`);
console.log(`  Acquired clip 2: ${clip2 !== null ? 'Success' : 'Failed'} (${clip2?.rounds} rounds)`);
console.log(`  Acquired clip 3: ${clip3 !== null ? 'Success' : 'Failed'} (${clip3?.rounds} rounds)`);

console.log('\n>>> Returning clip back to pool...');
if (clip1) {
    gunShop.returnAmmoClip(clip1);
    console.log('  Clip 1 returned and reloaded');
}

console.log('\n>>> Re-acquiring clip after return...');
const clip4 = gunShop.getAmmoClip();
console.log(`  Acquired clip 4: ${clip4 !== null ? 'Success (reused from pool)' : 'Failed'}`);

console.log('\n' + '='.repeat(80));
console.log('           DEMONSTRATION COMPLETE');
console.log('           All design patterns successfully demonstrated!');
console.log('='.repeat(80) + '\n');
