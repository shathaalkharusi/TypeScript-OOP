// Task 3: game-characters
// Children use protected data of the parent.
//
// - Character has a public name, a protected health = 100 and a protected power = 10.
// - attack(other) calls other.hit(this.power). hit(damage) takes damage from health. The getter hp returns health.
// - Warrior has power 20. Its hit takes only half of the damage.
// - Mage has power 30.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 85
// 80

// Write the classes Character, Warrior and Mage here.

const warrior = new Warrior("Bor");
const mage = new Mage("Lia");

mage.attack(warrior);
warrior.attack(mage);

console.log(warrior.hp);
console.log(mage.hp);
