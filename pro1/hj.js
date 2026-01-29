
let x = 10;
if (x > 6) console.log("Greater");

let n = 7;
if (n % 2 == 0) console.log("Even");

let age1 = 19;
if (age1 >= 18) console.log("Eligible");

let y = 0;
if (y == 0) console.log("Zero");

let marks = 86;
if (marks > 35) console.log("Pass");

let temp = 30;
if (temp > 25) console.log("Hot");

let num = -5;
if (num < 0) console.log("Negative");
console.log("--------------------------");



let p = 3;
if (p > 5) console.log("Big");
else console.log("Small");

let q = 7;
if (q % 2 == 0) console.log("Even");
else console.log("Odd");

let age2 = 16;
if (age2 >= 18) console.log("Adult");
else console.log("Minor");

let m1 = 30;
if (m1 >= 35) console.log("Pass");
else console.log("Fail");

let z = 0;
if (z > 0) console.log("Positive");
else console.log("Zero or Negative");

let pass = "1234";
if (pass == "1234") console.log("Correct");
else console.log("Wrong");

let rain = false;
if (rain) console.log("Umbrella");
else console.log("No Umbrella");
console.log("--------------------------");

/***********************
5C) ELSE IF (7)
***********************/
let score = 75;
if (score >= 90) console.log("A");
else if (score >= 60) console.log("B");
else console.log("C");

let num2 = 0;
if (num2 > 0) console.log("Positive");
else if (num2 < 0) console.log("Negative");
else console.log("Zero");

let age3 = 65;
if (age3 < 18) console.log("Child");
else if (age3 < 60) console.log("Adult");
else console.log("Senior");

let time = 14;
if (time < 12) console.log("Morning");
else if (time < 18) console.log("Afternoon");
else console.log("Night");

let temp2 = 15;
if (temp2 > 30) console.log("Hot");
else if (temp2 > 20) console.log("Warm");
else console.log("Cold");

let day1 = 6;
if (day1 == 1) console.log("Monday");
else if (day1 == 6) console.log("Saturday");
else console.log("Other");
console.log("--------------------------");

/***********************
5D) SWITCH (7)
***********************/
let day = 1;
switch (day) {
  case 1: console.log("Monday"); break;
  default: console.log("Other Day");
}

let ch = 'a';
switch (ch) {
  case 'a': console.log("Vowel"); break;
  default: console.log("Consonant");
}

let num3 = 2;
switch (num3) {
  case 1: console.log("One"); break;
  case 2: console.log("Two"); break;
}

let color = "red";
switch (color) {
  case "red": console.log("Stop"); break;
}

let grade = "A";
switch (grade) {
  case "A": console.log("Excellent"); break;
}

let signal = "green";
switch (signal) {
  case "green": console.log("Go"); break;
}

let op = "+";
switch (op) {
  case "+": console.log(5 + 3); break;
}
console.log("--------------------------");

/***********************
5E) LOOPS (7)
***********************/
for (let i = 1; i <= 5; i++) console.log(i);

let i1 = 1;
while (i1 <= 5) {
  console.log(i1);
  i1++;
}

let i2 = 5;
do {
  console.log(i2);
  i2--;
} while (i2 > 0);

for (let i = 2; i <= 10; i += 2) console.log(i);

for (let i = 1; i <= 5; i++) console.log(i * i);

for (let i = 1; i <= 10; i++) console.log(5 * i);

for (let i = 10; i >= 1; i--) console.log(i);