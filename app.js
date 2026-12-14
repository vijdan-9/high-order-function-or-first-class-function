// 1. What is the output?
// let greet = function() { console.log('Hello'); }; greet();
// A undefined
// B Hello
// C Error
// CORRECT ANSWER ... Hello

// 2. Which statement is correct about First-Class Functions?
// A Functions can only be called
// B Functions can be treated like values
// C Functions cannot be returned
// CORRECT ANSWER ... Functions can be treated like values.

// 3. What is the output?
// function add(a, b) { return a + b; } function run(fn) { return fn(4, 5); } console.log(run(add));
// A 9
// B 45
// C undefined
// CORRECT ANSWER ... 9

// 4. Which one is a Higher-Order Function?
// A function greet() { console.log('Hi'); }
// B function run(fn) { fn(); }
// C let age = 20;
// CORRECT ANSWER ... function run(fn) { fn(); }

// 5. What does this pass?
// runFunction(greet);
// A Function reference
// B Function's return value
// C A string
// CORRECT ANSWER ... Function reference

// 6. A Higher-Order Function can...
// A Only receive a function
// B Only return a function
// C Receive or return a function, or both
// CORRECT ANSWER ... Receive or return a function, or both.

// Main Function
function calculateFinalPrice(price, discountFunction) {

    console.log("Original Price: Rs. " + price);
    let discount = discountFunction(price);
    let finalPrice = price - discount;
    console.log("Final Price: Rs. " + finalPrice);
}
// 10% Discount Function
function discount10(price) {

    let discount = price * 10 / 100;
    console.log("10% Discount: Rs. " + discount);
    return discount;
}
// 20% Discount Function
function discount20(price) {

    let discount = price * 20 / 100;
    console.log("20% Discount: Rs. " + discount);
    return discount;
}
// Calling Functions
calculateFinalPrice(2000, discount10);
calculateFinalPrice(2000, discount20);