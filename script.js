console.log("Delivery Package")

function keyPress() {

    const baseWeight = 10;
    const baseCost = 20000;
    let extraCharge = 5000;
    var baseDestination = "Lagos";
    var extraWeightFee = 2500; 
    
    let sum;
    sum = baseCost + extraCharge;
    let totalAmount;
    totalAmount = sum;

    const currentLocation = document.getElementById("elocation").value;
    const weight = document.getElementById("weight").value;
    const destination = document.getElementById("dest").value;
    const express = document.getElementById("checkBox").checked;

        console.log("Weight (kg):", weight);
        console.log("Location:", currentLocation);
        console.log("Destination:", destination);
        console.log("Express:", express);

        if (weight <= baseWeight && destination === baseDestination) console.log("The Total Amount without Express is " + (baseCost))
        if (destination !== baseDestination) console.log("The cost is " + (baseCost) + "+ extra delivery fee of " + (extraCharge))
        if (weight <= baseWeight && destination === baseDestination) console.log("The total amount without express = " + (baseCost))
        if (weight > baseWeight && destination === baseDestination) console.log("Weight Limit Exceeded: " + (baseCost)) + "Extra weight Charge of " +
            (extraWeightFee) + ". The total Amount without express is " (cost + extraWeightFee)
        if (weight <= baseWeight && destination !== baseDestination) console.log("Total Amount without express =" +(totalAmount))
        if (weight > baseWeight && destination !== baseDestination) console.log("Weight limit exceeded: " + (baseCost) + 
            "extra shipping fee of " + (extraCharge) + "Extra weight Charge of " + (extraWeightFee) + "The total amount without express is " + (totalAmount +extraWeightFee))     


            if (express) {
                if (weight <= baseWeight && destination === baseDestination) console.log("For express delivery The total amount is" + (baseCost * 1.5))
                if (weight > baseWeight && destination === baseDestination) console.log("For express delivery; Extra weight charge included, the tota amount is " +
                    ((basecost + extraWeightFee) * 1.5))
                if (weight <= baseWeight && destination !== baseDestination) console.log("For express delivery The total amount is " + (totalAmount * 1.5))
                if (weight > baseWeight && destination !== baseDestination) console.log("For express delivery an extra weight charge, the total amount is " + ((totalAmount + extraWeightFee) * 1.5))
                }
}