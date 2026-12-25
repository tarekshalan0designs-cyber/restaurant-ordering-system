
function addErrorSpan(parentElement, spanId) {
    var errorSpan = document.getElementById(spanId);

    if (errorSpan == null) {
        errorSpan = document.createElement("span");
        errorSpan.id = spanId;
        errorSpan.style.color = "red";
        errorSpan.style.display = "block";
        errorSpan.style.fontSize = "0.9em";
        parentElement.appendChild(errorSpan);
    }

    return errorSpan;
}


function addFieldError(inputId, spanId) {
    var inputElement = document.getElementById(inputId);

    if (inputElement != null) {
        addErrorSpan(inputElement.parentNode, spanId);
    }
}


function createReportArea(parentId, headingId, textareaId, headingText) {
    var parentElement = document.getElementById(parentId);

    if (parentElement != null && document.getElementById(textareaId) == null) {
        var reportHeading = document.createElement("h2");
        reportHeading.id = headingId;
        reportHeading.innerHTML = headingText;
        parentElement.appendChild(reportHeading);

        var reportArea = document.createElement("textarea");
        reportArea.id = textareaId;
        reportArea.rows = 12;
        reportArea.cols = 55;
        reportArea.readOnly = true;
        reportArea.style.width = "100%";
        reportArea.style.maxWidth = "650px";
        reportArea.style.display = "block";
        reportArea.value = "The report will appear here after a valid calculation.";

        parentElement.appendChild(reportArea);
    }
}


function money(value) {
    var cents = parseInt(value * 100 + 0.5);
    var dinars = parseInt(cents / 100);
    var fils = cents % 100;

    if (fils < 10) {
        fils = "0" + fils;
    }

    return dinars + "." + fils + " JOD";
}


function clearOrderErrors() {
    var errorIds = [
        "fullNameError", "phoneError", "emailError",
        "burgerError", "pizzaError", "saladError", "pastaError",
        "dishSelectionError", "orderTypeError", "dateError", "slotError",
        "areaError", "addressError", "paymentError", "notesError", "agreeError"
    ];

    for (var i = 0; i < errorIds.length; i++) {
        var errorElement = document.getElementById(errorIds[i]);

        if (errorElement != null) {
            errorElement.innerHTML = "";
        }
    }
}


function validateOrder() {
    clearOrderErrors();

    var valid = true;

  
    var fullName = document.getElementById("fullName").value.trim();

    if (fullName.length < 3) {
        document.getElementById("fullNameError").innerHTML =
            "Please enter your full name (at least 3 characters).";
        valid = false;
    }

    
    var phone = document.getElementById("phone").value.trim();

    if (phone.length != 10 ||
        phone.substring(0, 2) != "07" ||
        isNaN(phone)) {

        document.getElementById("phoneError").innerHTML =
            "Enter a valid 10-digit Jordan mobile number beginning with 07.";
        valid = false;
    }

    
    var email = document.getElementById("email").value.trim();
    var atPosition = email.indexOf("@");
    var textAfterAt = "";

    if (atPosition >= 0) {
        textAfterAt = email.substring(atPosition + 1);
    }

    if (email.length < 6 ||
        atPosition < 1 ||
        textAfterAt.indexOf(".") < 1 ||
        textAfterAt.charAt(textAfterAt.length - 1) == ".") {

        document.getElementById("emailError").innerHTML =
            "Please enter a valid email address.";
        valid = false;
    }

    
    var burgerValue = document.getElementById("qty_burger").value;
    var pizzaValue = document.getElementById("qty_pizza").value;
    var saladValue = document.getElementById("qty_salad").value;
    var pastaValue = document.getElementById("qty_pasta").value;

    var burgerQty = parseFloat(burgerValue);
    var pizzaQty = parseFloat(pizzaValue);
    var saladQty = parseFloat(saladValue);
    var pastaQty = parseFloat(pastaValue);

   
    if (burgerValue == "" || isNaN(burgerQty) ||
        burgerQty < 0 || burgerQty > 20 ||
        burgerQty != parseInt(burgerQty)) {

        document.getElementById("burgerError").innerHTML =
            "Enter a whole number from 0 to 20.";
        valid = false;
    }

   
    if (pizzaValue == "" || isNaN(pizzaQty) ||
        pizzaQty < 0 || pizzaQty > 20 ||
        pizzaQty != parseInt(pizzaQty)) {

        document.getElementById("pizzaError").innerHTML =
            "Enter a whole number from 0 to 20.";
        valid = false;
    }

  
    if (saladValue == "" || isNaN(saladQty) ||
        saladQty < 0 || saladQty > 20 ||
        saladQty != parseInt(saladQty)) {

        document.getElementById("saladError").innerHTML =
            "Enter a whole number from 0 to 20.";
        valid = false;
    }

    
    if (pastaValue == "" || isNaN(pastaQty) ||
        pastaQty < 0 || pastaQty > 20 ||
        pastaQty != parseInt(pastaQty)) {

        document.getElementById("pastaError").innerHTML =
            "Enter a whole number from 0 to 20.";
        valid = false;
    }

    
    if (isNaN(burgerQty)) {
        burgerQty = 0;
    }

    if (isNaN(pizzaQty)) {
        pizzaQty = 0;
    }

    if (isNaN(saladQty)) {
        saladQty = 0;
    }

    if (isNaN(pastaQty)) {
        pastaQty = 0;
    }

    var numberOfDishes = burgerQty + pizzaQty + saladQty + pastaQty;

    if (numberOfDishes == 0) {
        document.getElementById("dishSelectionError").innerHTML =
            "Please choose at least one dish.";
        valid = false;
    }

    
    var extras = document.getElementsByName("extras");
    var extrasTotal = 0;
    var extrasText = "None";

    for (var j = 0; j < extras.length; j++) {

        if (extras[j].checked) {

            if (extrasText == "None") {
                extrasText = extras[j].value;
            } else {
                extrasText = extrasText + ", " + extras[j].value;
            }

            if (extras[j].value == "Extra sauce") {
                extrasTotal = extrasTotal + 0.50;
            } else if (extras[j].value == "Soft drink") {
                extrasTotal = extrasTotal + 1.00;
            } else if (extras[j].value == "Dessert") {
                extrasTotal = extrasTotal + 2.50;
            }
        }
    }

   
    var orderTypes = document.getElementsByName("orderType");
    var selectedOrderType = "";

    for (var k = 0; k < orderTypes.length; k++) {

        if (orderTypes[k].checked) {
            selectedOrderType = orderTypes[k].value;
        }
    }

    if (selectedOrderType == "") {
        document.getElementById("orderTypeError").innerHTML =
            "Please select pick up, dine in or delivery.";
        valid = false;
    }

    
    var dateValue = document.getElementById("date").value;

    if (dateValue == "") {
        document.getElementById("dateError").innerHTML =
            "Please choose an order date.";
        valid = false;

    } else {

        var today = new Date();
        var month = today.getMonth() + 1;
        var day = today.getDate();

        if (month < 10) {
            month = "0" + month;
        }

        if (day < 10) {
            day = "0" + day;
        }

        var todayText = today.getFullYear() + "-" + month + "-" + day;

        if (dateValue < todayText) {
            document.getElementById("dateError").innerHTML =
                "The order date cannot be in the past.";
            valid = false;
        }
    }

    
    var slot = document.getElementById("slot").value;

    if (slot == "") {
        document.getElementById("slotError").innerHTML =
            "Please select a time slot.";
        valid = false;
    }

   
    var payment = document.getElementById("payment").value;

    if (payment == "") {
        document.getElementById("paymentError").innerHTML =
            "Please select a payment method.";
        valid = false;
    }

   
    var area = document.getElementById("area").value.trim();
    var address = document.getElementById("address").value.trim();

    if (selectedOrderType == "delivery") {

        if (area == "") {
            document.getElementById("areaError").innerHTML =
                "Please enter your delivery area.";
            valid = false;
        }

        if (address.length < 5) {
            document.getElementById("addressError").innerHTML =
                "Please enter your street, building and address details.";
            valid = false;
        }
    }

    
    var notes = document.getElementById("notes").value.trim();

    if (notes.length > 200) {
        document.getElementById("notesError").innerHTML =
            "Notes must not exceed 200 characters.";
        valid = false;
    }

    
    var agreed = document.getElementById("agree").checked;

    if (agreed == false) {
        document.getElementById("agreeError").innerHTML =
            "Please confirm that your details are correct.";
        valid = false;
    }

    // Stop if validation fails.
    if (valid == false) {
        alert("Please correct the highlighted fields before submitting your order.");
        return false;
    }

    // 12. Calculate the order price.
    var foodSubtotal =
        burgerQty * 5.50 +
        pizzaQty * 6.00 +
        saladQty * 3.50 +
        pastaQty * 5.00;

    var deliveryFee = 0;

    if (selectedOrderType == "delivery") {
        deliveryFee = 2.00;
    }

    var finalTotal = foodSubtotal + extrasTotal + deliveryFee;

    var orderTypeText = selectedOrderType;

    if (selectedOrderType == "pickup") {
        orderTypeText = "Pick up";
    } else if (selectedOrderType == "dine") {
        orderTypeText = "Dine in";
    } else if (selectedOrderType == "delivery") {
        orderTypeText = "Delivery";
    }

    // 13. Generate the order report.
    var report = "VELORA RESTAURANT - ORDER REPORT\n";

    report = report + "----------------------------------\n";
    report = report + "Customer name: " + fullName + "\n";
    report = report + "Phone: " + phone + "\n";
    report = report + "Email: " + email + "\n\n";

    report = report + "DISHES\n";

    report = report + "Ember Burger: " + burgerQty +
        " x 5.50 JOD = " + money(burgerQty * 5.50) + "\n";

    report = report + "Olive Pizza: " + pizzaQty +
        " x 6.00 JOD = " + money(pizzaQty * 6.00) + "\n";

    report = report + "Garden Salad: " + saladQty +
        " x 3.50 JOD = " + money(saladQty * 3.50) + "\n";

    report = report + "Creamy Pasta: " + pastaQty +
        " x 5.00 JOD = " + money(pastaQty * 5.00) + "\n";

    report = report + "Total number of dishes: " + numberOfDishes + "\n";

    report = report + "Food subtotal: " + money(foodSubtotal) + "\n\n";

    report = report + "Extras: " + extrasText + "\n";
    report = report + "Extras total: " + money(extrasTotal) + "\n";

    report = report + "Order type: " + orderTypeText + "\n";

    var areaReport = "Not required";
    var addressReport = "Not required";

    if (selectedOrderType == "delivery") {
        areaReport = area;
        addressReport = address;
    }

    report = report + "Delivery area: " + areaReport + "\n";
    report = report + "Address: " + addressReport + "\n";

    report = report + "Delivery fee: " + money(deliveryFee) + "\n";
    report = report + "Date: " + dateValue + "\n";
    report = report + "Time slot: " + slot + "\n";
    report = report + "Payment method: " + payment + "\n";

    report = report + "Customer confirmation: Yes\n";

    var notesText = notes;

    if (notesText == "") {
        notesText = "None";
    }

    report = report + "Notes: " + notesText + "\n\n";

    report = report + "FINAL TOTAL: " + money(finalTotal) + "\n";
    report = report + "----------------------------------\n";
    report = report + "Thank you for choosing VELORA!";

    // Display the report inside the textarea.
    document.getElementById("orderReport").value = report;

    alert("Your order details are valid. Your total is " +
        money(finalTotal) +
        ". The report is displayed below the form.");

    return false;
}

// Clear bill splitter error messages.
function clearBillErrors() {
    document.getElementById("billError").innerHTML = "";
    document.getElementById("peopleError").innerHTML = "";
}

// Validate bill splitter and calculate each person's share.
function splitBill() {
    clearBillErrors();

    var billValue = document.getElementById("bill").value;
    var peopleValue = document.getElementById("people").value;

    var bill = parseFloat(billValue);
    var people = parseFloat(peopleValue);

    var valid = true;

    // Validate bill amount.
    if (billValue == "" || isNaN(bill) ||
        bill < 1 || bill > 1000) {

        document.getElementById("billError").innerHTML =
            "Enter a bill between 1 and 1000 JOD.";

        valid = false;
    }

    // Validate number of people.
    if (peopleValue == "" || isNaN(people) ||
        people < 1 || people > 20 ||
        people != parseInt(people)) {

        document.getElementById("peopleError").innerHTML =
            "Enter a whole number of people from 1 to 20.";

        valid = false;
    }

    if (valid == false) {
        alert("Please correct the bill splitter inputs.");
        return false;
    }

    // Calculate the tip and each person's share.
    var tipRate = parseFloat(document.getElementById("tip").value);

    var tipAmount = bill * tipRate / 100;
    var totalWithTip = bill + tipAmount;
    var share = totalWithTip / people;

    // Generate bill report.
    var report = "VELORA BILL SPLITTER\n";

    report = report + "--------------------\n";
    report = report + "Original bill: " + money(bill) + "\n";
    report = report + "Number of people: " + people + "\n";
    report = report + "Tip: " + tipRate + "%\n";
    report = report + "Tip amount: " + money(tipAmount) + "\n";
    report = report + "Bill including tip: " + money(totalWithTip) + "\n";
    report = report + "Each person pays: " + money(share);

    document.getElementById("billSplitReport").value = report;

    alert("Each person pays " + money(share) + ".");

    return false;
}

// Run after the page has loaded.
window.onload = function () {

    // Order form page.
    if (document.getElementById("fullName") != null) {

        addFieldError("fullName", "fullNameError");
        addFieldError("phone", "phoneError");
        addFieldError("email", "emailError");

        addFieldError("qty_burger", "burgerError");
        addFieldError("qty_pizza", "pizzaError");
        addFieldError("qty_salad", "saladError");
        addFieldError("qty_pasta", "pastaError");

        addFieldError("date", "dateError");
        addFieldError("slot", "slotError");
        addFieldError("area", "areaError");
        addFieldError("address", "addressError");
        addFieldError("payment", "paymentError");
        addFieldError("notes", "notesError");

        var burgerCell =
            document.getElementById("qty_burger").parentNode.parentNode.parentNode.parentNode;

        addErrorSpan(burgerCell, "dishSelectionError");

        var orderTypes = document.getElementsByName("orderType");

        if (orderTypes.length > 0) {
            addErrorSpan(orderTypes[0].parentNode.parentNode, "orderTypeError");
        }

        var agreeInput = document.getElementById("agree");

        addErrorSpan(agreeInput.parentNode, "agreeError");

        createReportArea(
            "content",
            "orderReportHeading",
            "orderReport",
            "Order Calculation Report"
        );
    }

    // Bill splitter page.
    if (document.getElementById("bill") != null) {

        addFieldError("bill", "billError");
        addFieldError("people", "peopleError");

        createReportArea(
            "splitter",
            "billSplitHeading",
            "billSplitReport",
            "Bill Split Report"
        );
    }
};
