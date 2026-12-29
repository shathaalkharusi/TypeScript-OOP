// Task 7: implements
// An interface says what a class must have. implements checks it.
//
// - Square implements Shape: name is "square", area is side * side.
// - Circle implements Shape: name is "circle", area is Math.PI * radius * radius.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// square 9.00
// circle 3.14

interface Shape {
  name: string;
  area(): number;
}

// Write the classes Square and Circle here.

class Square implements Shape{
  name = 'square';
  constructor(public side: number){}

  area(): number {
    return this.side * this.side;
  }

}

class Circle implements Shape{
  name = 'circle';
  constructor(public radius: number){}

  area(): number {
    return Math.PI * this.radius * this.radius;
  }

}

const shapes: Shape[] = [new Square(3), new Circle(1)];

shapes.forEach((shape) => console.log(shape.name + " " + shape.area().toFixed(2)));
