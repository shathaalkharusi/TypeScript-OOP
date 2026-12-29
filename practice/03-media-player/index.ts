// Task 3: media-player
// The same method name does a different thing in each class. This is polymorphism.
//
// - Song extends Media and has one more field: artist (text).
// - Its play() returns: Playing Hello by Adele
// - Video extends Media and has one more field: seconds (number).
// - Its play() returns the parent text and then the time, for example "Playing Trip (90s)". Use super.play().
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Playing Hello by Adele
// Playing Trip (90s)
// Playing Noise

class Media {
  constructor(public title: string) {}

  play(): string {
    return "Playing " + this.title;
  }
}

// Write the classes Song and Video here.

const playlist: Media[] = [new Song("Hello", "Adele"), new Video("Trip", 90), new Media("Noise")];

playlist.forEach((item) => console.log(item.play()));
