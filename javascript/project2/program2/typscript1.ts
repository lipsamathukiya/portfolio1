let products: string[] = ["Mobile", "Laptop", "Mouse"];
let prices: number[] = [15000, 40000, 500];

function addProduct(name: string, price: number): void {
    products.push(name);
    prices.push(price);

    console.log("Product Added Successfully",products);
}

function removeProduct(): void {
    products.pop();
    prices.pop();

    console.log("Last Product Removed",products);
}

function displayProducts(): void {
    console.log("Shopping Cart:");

    products.forEach((product, index) => {
        console.log(product + " - Rs." + prices[index]);
    });
}

function totalBill(): number {
    let total = 0;

    prices.forEach((price) => {
        total = total + price;
    });

    return total;
}

function searchProduct(name: string): void {
    if (products.includes(name)) {
        console.log("Product Found:", name);
    } 
    else {
        console.log("Product Not Found");
    }
}
function menu(choice: number): void {
    switch (choice) {
        case 1:
            addProduct("Keyboard", 1000);
            break;

        case 2:
            removeProduct();
            break;

        case 3:
            displayProducts();
            break;

        case 4:
            console.log("Total Bill:", totalBill());
            break;

        case 5:
            searchProduct("Laptop");
            break;

        default:
            console.log("Invalid Choice");
    }
}

// menu(1);
menu(3);
// menu(4);
// menu(5);
