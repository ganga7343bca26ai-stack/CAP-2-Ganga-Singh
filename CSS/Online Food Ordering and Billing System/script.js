let foodItems = [
    { id: 1, name: "Pizza", price: 250, available: true },
    { id: 2, name: "Burger", price: 150, available: true },
    { id: 3, name: "Sandwich", price: 100, available: true },
    { id: 4, name: "Pasta", price: 180, available: true },
    { id: 5, name: "French Fries", price: 80, available: false }
];

let restaurantName = "Food Corner";
let isOpen = true;
let emptyValue = null;
let undefinedValue;
let restaurant = { name: "Food Corner", location: "Rajpura" };
let foodArray = ["Pizza", "Burger", "Pasta"];

let menu = document.getElementById("menu");

foodItems.forEach(function(item) {
    menu.innerHTML +=
        "<p>Item ID: " + item.id +
        " | " + item.name +
        " | Price: Rs. " + item.price +
        " | Available: " + item.available + "</p>";
});

function placeOrder() {

    let customerName = prompt("Enter Customer Name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid name.");
        return;
    }

    let quantity = Number(prompt("Enter Quantity:"));

    if (!Number.isInteger(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    let itemId = Number(prompt("Enter Food Item ID (1-5):"));

    let selectedFood = foodItems.find(function(item) {
        return item.id === itemId;
    });

    if (!selectedFood) {
        alert("Invalid Food Item ID.");
        return;
    }

    if (!selectedFood.available) {
        alert("Sorry, this food item is unavailable.");
        return;
    }

    let isRegistered = confirm("Are you a Registered Member?");

    let totalAmount = selectedFood.price * quantity;

    let discountRate = 0;

    if (totalAmount >= 500 && isRegistered) {
        discountRate = 0.15;
    }
    else if (totalAmount >= 500 && !isRegistered) {
        discountRate = 0.05;
    }

    let discountAmount = totalAmount * discountRate;

    let finalAmount = totalAmount;

    finalAmount -= discountAmount;

    let membershipStatus = isRegistered ? "Registered Member" : "Non-Registered Member";

    let foodNames = foodItems.map(function(item) {
        return item.name;
    });

    let affordableFoods = foodItems.filter(function(item) {
        return item.price <= 200;
    });

    console.log("Food Item Names:", foodNames);

    console.log("Food Items Below Rs. 200:", affordableFoods);

    console.log("Available Food Items:");

    foodItems.forEach(function(item) {
        if (item.available) {
            console.log(item.name, item.price);
        }
    });

    let totalMenuValue = foodItems.reduce(function(total, item) {
        return total + item.price;
    }, 0);

    console.log("Total Menu Value:", totalMenuValue);

    console.log("Customer Name:", customerName);
    console.log("Quantity:", quantity);
    console.log("Selected Food:", selectedFood);
    console.log("Membership:", membershipStatus);
    console.log("Restaurant Open:", isOpen);
    console.log("Restaurant:", restaurant);
    console.log("Food Array:", foodArray);
    console.log("Null Value:", emptyValue);
    console.log("Undefined Value:", undefinedValue);

    let isEligible = isRegistered && totalAmount >= 500;

    console.log("Eligible for 15% Discount:", isEligible);

    alert(
        "FOOD ORDER BILL\n\n" +
        "Customer Name: " + customerName +
        "\nFood Item: " + selectedFood.name +
        "\nQuantity: " + quantity +
        "\nMembership: " + membershipStatus +
        "\nTotal Amount: Rs. " + totalAmount +
        "\nDiscount Received: Rs. " + discountAmount +
        "\nFinal Payable Amount: Rs. " + finalAmount
    );
}