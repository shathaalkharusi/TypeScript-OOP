// Task 1: extends
// A class can take everything from another class and add its own.
//
// - Admin extends User and has one more field: permissions (array of texts).
// - The constructor calls super(name).
// - Admin has its own describe() with the word override. It returns: User Ana (admin: edit, delete). Use super.describe().
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// User Max
// User Ana (admin: edit, delete)

class User {
  constructor(public name: string) {}

  describe(): string {
    return "User " + this.name;
  }
}

// Write the class Admin here.
class Admin extends User{
  constructor(name: string, public permissions: string[]){
    super(name);
  }

  override describe(): string {
    return super.describe() + `(admin: ${this.permissions.join(', ')})`;
  }
}

const people: User[] = [new User("Max"), new Admin("Ana", ["edit", "delete"])];

people.forEach((person) => console.log(person.describe()));
