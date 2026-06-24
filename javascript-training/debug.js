console.log("Hello Playwright world");
console.log("Executing line 1")
console.log("Executing line 2")
console.log("Executing line 3")
sumOfNumbers(5,10);
console.info("Executing line 4")
console.log("Executing line 5")
console.log("Executing line 6")
console.log("Executing line 7");
console.log("Executing line 8");
console.log("Executing line 9");

//Debugging the program step by step

// 1. Add the beak points (before the line where you want to manually execute the program) 
// 2. Run the program in debug mode

// in dubug mode, we can see 6 options - 
// Continue(F5) the execution till next break point.
// Stop (shift + F5) - stop the execution of the program completly.
// Restart (ctrl + shift + F5) -  Restart the execution of the program from the begining.
// Step over (F10) - Execute the currentline and move to the next line 
// Stepinto - go internal function and check in the code 
// stepout - comeout from perticular logic to main program




function sumOfNumbers(a,b){
    c=a+b;
    console.log(c);
}


