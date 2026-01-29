const arr=[];
const arr1=[1,2,3,4,5,6];
console.log(typeof(arr1))
console.log(arr1)

arr1.push(77);
console.log(arr1)
console.log(arr1.length)


 arr1.pop();
 console.log(arr1)

arr1.shift()
console.log(arr1)

arr1.unshift(6)
console.log(arr1)
  


//ass//
//string manplaction//
function mann(str) {
    console.log(str.toUpperCase());
    console.log(str.toLowerCase());
    console.log(str.length);
}

mann("Hello");

//object//
  function Student(name, roll) {
    this.name = name;
    this.roll = roll;
}

let s1 = new Student("Amit", 1);
let s2 = new Student("Neha", 2);
console.log(s1);
console.log(s2)


function Account(name, balance) {
    this.name = name;
    this.balance = balance;

    this.deposit = function(amount) {
        this.balance += amount;
    }
}

let acc1 = new Account("Ravi", 1000);
acc1.deposit(500)
console.log(acc1);


function Mobile(brand, price) {
    this.brand = brand;
    this.price = price;
}

let m1 = new Mobile("Samsung", 15000);
let m2 = new Mobile("Apple", 70000);
console.log(m1);
console.log(m2);


//array//
let numbers = [];
//Using FOR loop//
let arrr1 = [];
for (let i = 1; i <= 5; i++) {
    arrr1.push(i);
}
console.log(arrr1);

//Using WHILE loop //

let arr2= [];
let i1 = 1;
while (i1 <= 5) {
    arr2.push(i1* 2);
    i1++;
}
console.log(arr2);

//DO-WHILE loop//

let arr3 = [];
let i = 1;
do {
    arr3.push(i);
    i++;
} while (i <= 3);

console.log(arr3);

