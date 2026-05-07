// Problem: 1

const filterEvenNumbers = (numbers: number[]): number[] => {
    return numbers.filter((num) => num % 2 === 0);
};

const sampleInput = [1, 2, 3, 4, 5, 6];
const evenNumbers = filterEvenNumbers(sampleInput);

// Problem: 2

function reverseString(str: string): string {
    return str.split("").reverse().join("");
}

const getInput = "typescript";
const getResult = reverseString(getInput);

// Problem: 3

type StringOrNumber = string | number;

const checkType = (input: StringOrNumber): "String" | "Number" => {
    if (typeof input === "string") {
        return "String";
    }
    else {
        return "Number";
    }
};

// Problem: 4

const getProperty = <T extends object, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key];
};

const user = { id: 1, Name: "John Doe", Age: 30 };
const userName = getProperty(user, "Name");
const userAge = getProperty(user, "Age");

// Problem: 5

interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
    return {
        ...book,
        isRead: true
    };
};

const myBook: Book = {
    title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024,
};

const updateBook = toggleReadStatus(myBook);

// Problem: 6

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name:${this.name},Age:${this.age},Grade:${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A");
const studentInfo = student.getDetails();

// Problem: 7

const getIntersection = (arr1: number[], arr2: number[]): number[] => {

    return arr1.filter((value) => arr2.includes(value));
};

const array1 = [1, 2, 3, 4, 5,];
const array2 = [3, 4, 5, 6, 7];
const intersection = getIntersection(array1, array2);


