/*
    Module 02 Assignment
    Demonstrates variables, constants, user input, and calculations
*/

// Ask the user for their first name
let Fname = prompt("Please enter your first name:");

// Create constant for Pi (7 significant digits)
const myPi = 3.1415926;

// Ask for favorite number
let myFavNum = prompt("Please enter your favorite number:");

// Convert input from string to number
myFavNum = parseFloat(myFavNum);

// Calculate area of circle (A = πr²)
let myArea = (myPi * (myFavNum * myFavNum)).toFixed(2);

// Display results on webpage
document.write("<h2>Program Results</h2>");
document.write("First Name (Fname): " + Fname + "<br>");
document.write("Value of Pi (myPi): " + myPi + "<br>");
document.write("Favorite Number (myFavNum): " + myFavNum + "<br>");
document.write("Calculated Circle Area (myArea): " + myArea + "<br><br>");

document.write("Hello " + Fname +
    ", you entered " + myFavNum +
    " as your favorite number. If that was the radius of a circle, the circle's area would be " +
    myArea + ".");