
let numbers: number[] = [10, 15, 20, 25, 30];

function addNumber(num: number): void {
    numbers.push(num);
    console.log("Number Added Successfully");
}

function removeNumber(): void {
    numbers.pop();
    console.log("Last Number Removed");
}

function displayNumbers(): void {
    console.log("All Numbers:");

    numbers.forEach((num) => {
        console.log(num);
    });
}

function evenNumbers(): void {
    let even = numbers.filter((num) => {
        return num % 2 === 0;
    });

    console.log("Even Numbers:", even);
}

function oddNumbers(): void {
    let odd = numbers.filter((num) => {
        return num % 2 !== 0;
    });

    console.log("Odd Numbers:", odd);
}

function squareNumbers(): void {
    let square = numbers.map((num) => {
        return num * num;
    });

    console.log("Square Numbers:", square);
}

function searchNumber(num: number): void {
    if (numbers.includes(num)) {
        console.log("Number Found:", num);
    } else {
        console.log("Number Not Found");
    }
}

function checkPositive(): void {
    let result = numbers.every((num) => {
        return num > 0;
    });

    console.log("All Numbers Are Positive:", result);
}

function checkNegative(): void {
    let result = numbers.some((num) => {
        return num < 0;
    });

    console.log("Any Negative Number:", result);
}

addNumber(40);

displayNumbers();
evenNumbers();
oddNumbers();
squareNumbers();

searchNumber(20);

checkPositive();
checkNegative();

