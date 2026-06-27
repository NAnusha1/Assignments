/*
* @author - Anusha N (anushaguptha16@gmail.com)
* @date - 2026-06-27
*/

/*
Bank Transactions
Positive value refers Credit and Negative refers Debit Transaction
Transactions Amount
1 50000
2 -2000
3 3000
4 -15000
5 -200
6 -300
7 4000
8 -3000
First Store all the transactions in any data structure of Your Choice from collections, and by using
Loops and conditional statements
1. Print total number of credit and debit transactions completed
2. Print the total amount credited and debited in account
3. Print total amount remaining at the end in Bank Account
4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
Transaction with Amount” and also print total number of suspicious transactions
*/

let transactions : number[] =[50000,-2000,3000,-15000,-200,-300,4000,-3000];
let creditTransactions : number[] = [];
let debitTransactions : number[]= [];
let num :number=0;
let csumAmount: number=0;
let dsumAmount: number=0;
let dsuspiciouscount :number[]=[];
let csuspiciouscount :number[]=[];

for (let i:number=0;i<transactions.length;i++){
    if(transactions[i]>0){
    console.log(`these are credit trasactions ${transactions[i]}`)
    num=transactions[i];
    creditTransactions[i] = num;
    csumAmount+=num;
    if(transactions[i]>10000){
        console.log(`suspicious credit transaction ${transactions[i]}`)
        num =transactions[i];
        csuspiciouscount[i] =num;
    }

}
else{
    console.log(`these values are debit transactions = ${transactions[i]}`)
    num=transactions[i];
   debitTransactions[i] = num;
   dsumAmount+=num;
   if(transactions[i]<=-10000){
        console.log(`suspicious dedit transaction ${transactions[i]}`)
        num =transactions[i];
        dsuspiciouscount[i] =num;
    }
}
}
console.log(creditTransactions)
console.log(debitTransactions)
console.log(`total number credit transactions ${creditTransactions.length}`)
console.log(`totanl number debit transactions ${debitTransactions.length}`)
console.log(`credit transactions are ${csumAmount}`);
console.log(`debit transactions are ${dsumAmount}`);
let remainingAmount : number =dsumAmount+csumAmount;
console.log(`the reamining balance in account is ${remainingAmount}`)
console.log(`credit and debit suspicious transactions counts are ${csuspiciouscount.length} and ${dsuspiciouscount.length}`)

/*
****************************************************************
// Hi Bharath, here showing error at transactions[i] line even after value assigned and 
// while adding/counting credit and debit values in array, it is adding/counting empty items. how to avoid these issues ? 
ex : [50000, <1 empty item>, 3000, <3 empty items>, 4000 ]]
// Could you please clear the doubts!
************************************************* */