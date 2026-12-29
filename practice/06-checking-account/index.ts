// Task 6: checking-account
// A child changes the rule of its parent.
//
// - CheckingAccount extends Account.
// - Its withdraw(amount) takes the amount plus 1 as a fee. Use super.withdraw().
// - It returns false when there is not enough money for both.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// true
// 69
// false
// 69



class Account {
  protected money = 0;

  deposit(amount: number): void {
    this.money += amount;
  }

  withdraw(amount: number): boolean {
    if (amount > this.money) {
      return false;
    }

    this.money -= amount;
    return true;
  }

  get total(): number {
    return this.money;
  }
}

// Write the class CheckingAccount here.
class CheckingAccount extends  Account {
  static FEE =1;
  
  override withdraw(amount: number): boolean {
    return super.withdraw(amount + CheckingAccount.FEE);
  }

}

const account = new CheckingAccount();
account.deposit(100);

console.log(account.withdraw(30));
console.log(account.total);
console.log(account.withdraw(69));
console.log(account.total);
