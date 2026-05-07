QUESTION NO: 4
The Four Pillars of OOP in TypeScript: Managing Complexity

Introduction: As TypeScript projects grow into thousands of lines of code, managing logic becomes a massive challenge. Object-Oriented Programming (OOP) offers a structured approach to deal with this complexity. By using the four pillars—Inheritance, Polymorphism, Abstraction, and Encapsulation—developers can create modular, scalable, and predictable systems.

1. Encapsulation: Encapsulation is about hiding the internal state and requiring all interaction to be performed through well-defined methods. In TypeScript, we use access modifiers like private and protected.

TypeScript:
class BankAccount {
    private _balance: number = 0;

    public deposit(amount: number): void {
        if (amount > 0) this._balance += amount;
    }

    public get balance(): number {
        return this._balance;
    }
}

2. Abstraction: Abstraction hides complex implementation details and only shows the necessary features of an object. We achieve this using interfaces or abstract classes.

TypeScript:
abstract class MailService {
    abstract send(): void;
    
    protected connect(): void {
        console.log("Connecting to server...");
    }
}

class EmailService extends MailService {
    send() {
        this.connect();
        console.log("Sending Email...");
    }
}

3. Inheritance: Inheritance allows one class to acquire the properties and methods of another. It promotes code reuse.

TypeScript:
class Animal {
    move() { console.log("Moving..."); }
}

class Dog extends Animal {
    bark() { console.log("Woof!"); }
}
const myDog = new Dog();
myDog.move(); 
myDog.bark(); 

4. Polymorphism: Polymorphism means "many forms." It allows a single interface to represent different underlying forms (data types).

TypeScript:
class Shape {
    draw() { console.log("Drawing a shape"); }
}

class Circle extends Shape {
    draw() { console.log("Drawing a circle"); }
}

class Square extends Shape {
    draw() { console.log("Drawing a square"); }
}
const shapes: Shape[] = [new Circle(), new Square()];
shapes.forEach(s => s.draw());

Conclusion: The four pillars of OOP are essential for large-scale TypeScript development. Encapsulation protects your data, Abstraction simplifies your interface, Inheritance reduces redundancy, and Polymorphism provides the flexibility to extend your system without breaking existing code.