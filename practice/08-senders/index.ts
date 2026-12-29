// Task 8: senders
// A class can receive another object and use it. Angular does this with services.
//
// - EmailSender implements Sender. send returns: Email to <to>: <text>
// - SmsSender implements Sender. send returns: SMS to <to>: <text>
// - Notifier receives a Sender in the constructor (private). welcome(to) calls send with the text Welcome!
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Email to ana@shop.example: Welcome!
// SMS to +100200: Welcome!

interface Sender {
  send(to: string, text: string): string;
}

// Write the classes EmailSender, SmsSender and Notifier here.
class EmailSender implements Sender{
  send(to: string, text: string): string {
    return `Email to ${to}: ${text}`;
  }
}
class SmsSender implements Sender{
  send(to: string, text: string): string {
    return `SMS to ${to}: ${text}`;
  }
}
class Notifier {
  constructor(private sender: Sender){}

  welcome(to: string){
    return this.sender.send(to, 'Welcome!');
  }
}

const email = new Notifier(new EmailSender());
const sms = new Notifier(new SmsSender());

console.log(email.welcome("ana@shop.example"));
console.log(sms.welcome("+100200"));
