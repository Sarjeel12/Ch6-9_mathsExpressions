// Qno1
// var a = 10;
// console.log("the value of a is " + a);
// console.log("the value of a after preincreamnt is " + (++a) );
// console.log("Now the value of a is " + a);
// console.log("the value of a after postincreamnt is " + (a++));
// console.log("Now the value of a is " + a);
// console.log("the value of a after predecreament is " + (--a));
// console.log("Now the value of a is " + a);
// console.log("the value of a after postdecreament is " + (a--));
// console.log("Now the value of a is " + a);

// Qno2
// var a = 2, b = 1;
// console.log("value of a " + a + " value of b " + b)
// var result = --a - --b + ++b + b--;
// console.log("--a at this point a becomes 1");
// console.log("--b at this point b becomes 0");
// console.log("++b at this point b becomes 1");
// console.log("b-- at this point b becomes 0");
// console.log( a , b ,result);

// Qno3
// var username = prompt("What is your name?");
// alert("Hello " + username);

// Qno4
// var num = prompt("Enter a number you want table of ");

// if(num === "" || num === null){
//     num = 5
// }else(
//     num = Number (num)
// )

// console.log("Multiplication table of " + num);

// for( var a = 1; a <= 10; a++){
//     console.log(num + " x " + a + " = " + (num * a))
// }

// Qno5
var sub1 = prompt("Enter your Subject 1st ")
var sub2 = prompt("Enter your Subject 2nd ")
var sub3 = prompt("Enter your Subject 3rd ")

var totalMarksEach = 100;

var marks1 = +prompt("Enter obtained marks for " + sub1 + ":");
var marks2 = +prompt("Enter obtained marks for " + sub2 + ":");
var marks3 = +prompt("Enter obtained marks for " + sub3 + ":");

var totalMarks = totalMarksEach * 3;
var obtMarks = marks1 + marks2 + marks3;

var percentage = (obtMarks / totalMarks) * 100;
console.log("Subject 1: " + sub1 + " - Marks: " + marks1);
console.log("Subject 2: " + sub2 + " - Marks: " + marks2);
console.log("Subject 3: " + sub3 + " - Marks: " + marks3);
console.log("Total Marks: " + totalMarks);
console.log("Obtained Marks: " + obtMarks);
console.log("Percentage: " + percentage + "%");