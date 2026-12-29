// Task 5: employees
// One base class and two classes that change one method.
//
// - Employee has name (public) and salary (protected is like private, but child classes can use it). pay() returns salary.
// - Manager also has a bonus. pay() returns salary plus bonus.
// - Intern pay() returns half of the salary. Use override.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Max: 1000
// Ana: 2500
// Ira: 500
// 4000

// Write the classes Employee, Manager and Intern here.
class Employee{
    constructor(public name: string, protected salary: number){}

    pay() {
        return this.salary;

    }

}
class Manager extends Employee {
    constructor( name: string, salary: number, public bonus: number){
        super(name, salary);
    }

    override pay(): number {
        return this.salary + this.bonus;
    }

}
class Intern extends Employee {
    override pay(): number{
        return this.salary / 2;
    }

}

const team: Employee[] = [new Employee("Max", 1000), new Manager("Ana", 2000, 500), new Intern("Ira", 1000)];

team.forEach((person) => console.log(person.name + ": " + person.pay()));
console.log(team.reduce((sum, person) => sum + person.pay(), 0));
