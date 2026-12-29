// Task 1: animals
// Two children change one method.
//
// - Dog and Cat extend Animal.
// - Dog.sound() returns "Woof". Cat.sound() returns "Meow".
// - Do not change Animal. Use override.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Rex says Woof
// Tom says Meow
// Bob says ...

class Animal {
  constructor(public name: string) {}

  sound(): string {
    return "...";
  }

  speak(): string {
    return this.name + " says " + this.sound();
  }
}

// Write the classes Dog and Cat here.

const animals: Animal[] = [new Dog("Rex"), new Cat("Tom"), new Animal("Bob")];

animals.forEach((animal) => console.log(animal.speak()));
