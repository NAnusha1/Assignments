/*
* @author - Anusha N (anushaguptha16@gmail.com)
* @date - 2026-06-27
*/

/*Create two arrays to store student names ["Suresh","Mahesh","Naresh"] and
marks [75, 80, 82] Add 10 marks to each students using assignment operators and
store it into another array, after adding 10 marks identify the average marks of all
students
*/

let studentNames : string[]=["Suresh","Mahesh","Naresh"];
let studentMarks : number[] =[75, 80, 82];
let store :number[]=[];
let increment : number;
let add :number=0;
let avg :number;
console.log(`number of students ${studentNames.length} and ${studentNames} and their marks ${studentMarks}`)
for(let j=0;j<studentMarks.length;j++){ 
    //let inc : number=studentMarks[j]+10;
    increment=studentMarks[j]+10;
    console.log(increment)
    store[j]=increment;
    add+=increment;   //adding all values
    console.log(`adding each value of student marks ${j} = ${add}`)

if((j==studentMarks.length-1)){ //added condition, when it reached to its highest length then only enter in to the condition 
     avg=add/3;
     console.log(`average value of student marks ${avg}`);
}         
}
console.log(`after student marks increased ${store}`);



