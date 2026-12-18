function generateBill() {

    let customerName = prompt("Enter Customer Name:");

    let purchaseAmount = Number(prompt("Enter Purchase Amount:"));

    if (isNaN(purchaseAmount) || purchaseAmount < 0 || customerName === null || customerName.trim() === "") {
        alert("Please enter valid customer details.");
        return;
    }

    let isPremium = confirm("Are you a Premium Member?");

    let discountAmount = 0;
    let finalPayableAmount;

    let undefinedValue;
    let nullValue = null;

    let customer = {
        name: customerName,
        premiumMember: isPremium
    };

    let products = ["Laptop", "Mobile", "Headphones"];

    let eligible = purchaseAmount >= 2000;

    let specialDiscount = isPremium && eligible;

    let discountRate = purchaseAmount < 2000 ? 0 : isPremium ? 0.20 : 0.10;

    discountAmount = purchaseAmount * discountRate;

    finalPayableAmount = purchaseAmount;

    finalPayableAmount -= discountAmount;

    let membershipStatus = isPremium ? "Premium Member" : "Regular Member";

    let dataTypes = {
        number: purchaseAmount,
        string: customerName,
        boolean: isPremium,
        null: nullValue,
        undefined: undefinedValue,
        object: customer,
        array: products
    };

    console.log(dataTypes);
    console.log("Eligible for discount:", eligible);
    console.log("Special Discount:", specialDiscount);

    alert(
        "SHOPPING BILL SUMMARY\n\n" +
        "Customer Name: " + customerName +
        "\nMembership: " + membershipStatus +
        "\nPurchase Amount: Rs. " + purchaseAmount +
        "\nDiscount Received: Rs. " + discountAmount +
        "\nFinal Payable Amount: Rs. " + finalPayableAmount
    );
}