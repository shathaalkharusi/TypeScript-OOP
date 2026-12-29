// Task 4: savings-account
// A child class uses the protected data of its parent.
//
// - SavingsAccount extends Account. The constructor takes percent (private) and calls super().
// - Its deposit adds the amount and then the percent of this amount. Use override.
// - Its info() returns the parent text plus " (savings)". Use super.info().
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Balance: 100
// Balance: 110 (savings)

class Account {
  protected balance = 0;

  deposit(amount: number): void {
    this.balance += amount;
  }

  info(): string {
    return "Balance: " + this.balance;
  }
}

// Write the class SavingsAccount here.
class SavingsAccount extends Account {
  constructor(private percent: number){
    super();
  }
  override deposit(amount: number): void {
    this.balance +=(amount + amount * (this.percent / 100));
  }
  override info(): string {
    return super.info() + ' (savings)';
  }
}

const accounts: Account[] = [new Account(), new SavingsAccount(10)];

accounts.forEach((account) => account.deposit(100));
accounts.forEach((account) => console.log(account.info()));
