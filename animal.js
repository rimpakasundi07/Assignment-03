/** Problem 06 :  (Current Salary )  */


var experience = 40 ;
var startingSalary = 30000;
var CurrentSalary = startingSalary;

for(let i = 1; i<= experience ;i++ ){
    CurrentSalary = CurrentSalary +(CurrentSalary * 0.05)

}

newSalary = CurrentSalary.toFixed(2)
console.log(newSalary)
 