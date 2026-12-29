// Task 2: premium-user
// A child adds a field and uses the parent method.
//
// - PremiumUser extends User and has the field level (number) from the constructor.
// - Its info() returns the parent text plus " (premium 2)", with its own level. Use super.info().
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Max: max@shop.example
// Ana: ana@shop.example (premium 2)

class User {
  constructor(public name: string, public email: string) {}

  info(): string {
    return `${this.name}: ${this.email}`;
  }
}

// Write the class PremiumUser here.
class PremiumUser extends User{
  constructor(name: string, email: string, public level: number ){
    super(name, email);
  }

  override info(): string {
    return super.info() + ` (premium ${this.level})`;
  }
}

const users: User[] = [new User("Max", "max@shop.example"), new PremiumUser("Ana", "ana@shop.example", 2)];

users.forEach((user) => console.log(user.info()));
