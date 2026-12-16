let marks: number[] = [70, 85, 30, 90, 45];

function addMarks(mark: number): void {
    marks.push(mark);
    console.log("Mark added successfully",marks);
}

function removeMarks(): void {
    marks.pop();
    console.log("Last mark removed",marks);
}

function displayMarks(): void {
    console.log("All Marks:");
    marks.forEach((mark) => {
        console.log(mark);
    });
}

function calculateTotal(): number {
    let total = 0;

    marks.forEach((mark) => {
        total = total + mark;
    });

    return total;
}

function calculateAverage(): number {
    return calculateTotal() / marks.length;
}

function passedMarks(): void {
    let passed = marks.filter((mark) => mark >= 35);
    console.log("Passed Marks:", passed);
}

function failedMarks(): void {
    let failed = marks.filter((mark) => mark < 35);
    console.log("Failed Marks:", failed);
}

function searchMarks(mark: number): void {
    if (marks.includes(mark)) {
        console.log("Mark Found:", mark);
    } else {
        console.log("Mark Not Found");
    }
}

addMarks(80);
removeMarks();
displayMarks();

console.log("Total:", calculateTotal());
console.log("Average:", calculateAverage());

passedMarks();
failedMarks();
searchMarks(85);
