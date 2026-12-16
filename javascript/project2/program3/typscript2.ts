let employees: string[] = ["lipsa", "pinal", "dharmi", "ruchi"];
let salaries: number[] = [15000, 25000, 30000, 18000];

function addEmployee(name: string, salary: number): void {
    employees.push(name);
    salaries.push(salary);

    console.log("Employee Added Successfully");
}

function removeEmployee(): void {
    employees.pop();
    salaries.pop();

    console.log("Employee Removed Successfully");
}

function displayEmployees(): void {
    employees.forEach((name, index) => {
        console.log(name + " - Rs." + salaries[index]);
    });
}

function calculateBonus(): void {
    let bonus = salaries.map((salary) => {
        return salary * 0.10;
    });

    console.log("Employee Bonuses:", bonus);
}

function highSalaryEmployees(): void {
    let result = salaries.filter((salary) => {
        return salary > 20000;
    });

    console.log("Salaries Above 20000:", result);
}

function searchEmployee(name: string): void {
    let index = employees.findIndex((employee) => {
        return employee === name;
    });

    if (index !== -1) {
        console.log("Employee Found:", employees[index]);
        console.log("Salary:", salaries[index]);
    } else {
        console.log("Employee Not Found");
    }
}

function checkLowSalary(): void {
    let result = salaries.some((salary) => {
        return salary < 10000;
    });

    console.log("Any Salary Below 10000:", result);
}

addEmployee("mansvi", 22000);

console.log("Employee Details:");
displayEmployees();

calculateBonus();
highSalaryEmployees();
searchEmployee("dharmi");
checkLowSalary();
