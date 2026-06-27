 /*
* @author - Anusha N (anushaguptha16@gmail.com)
* @date - 2026-06-25
*/

/*Create common function and then based on below details, print whether user is eligible to get the loan
or not
customerName = "John Doe";
creditScore = 720;
income = 55000.0;
isEmployed = true;
debtToIncomeRatio = 35.0;
*/

let customerName : string ="John Doe";
let creditScore : number = 720;
let income : number = 55000.0;
let isEmployed : boolean = true;
let debtToIncomeRatio : number = 35.0;

//Nested If statement
if (creditScore >= 750){
console.log("the loan is approved ");
}else if (creditScore >= 650 && creditScore<=750 ){
    console.log("additional checks are performed");
    if(income >= 50000){
        console.log("loan is considered");
        if(isEmployed){
            console.log(`System checked and confimed that ${customerName} is employed`);
            if(debtToIncomeRatio < 40){
                console.log("the loan is approved")
            }
            else if(debtToIncomeRatio >= 40){
                console.log(" the loan is denied")                    
                }
            }
        }
        else{
            console.log("customer is unemployed, the loan is denied.");
        }
    }
    else if(creditScore < 650){
    console.log("loan is denied");
}
    