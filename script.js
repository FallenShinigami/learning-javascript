// let marks = 70;
// if (marks >= 90) {
//   console.log("Grade A");
// } else if (marks >= 75) {
//   console.log("Grade B");
// } else if (marks >= 40) {
//   console.log("Pass");
// } else {
//   console.log("Fail");
// }

// let loggedIn = true;
// let ispremium = false;
// if (loggedIn) {
//   if (ispremium) {
//     console.log("Premium Dashboard");
//   } else {
//     console.log("Free Dashboard");
//   }
// } else {
//   console.log("Please Login");
// }
// let temperature = 38;
// if (temperature >= 40) {
//   console.log("Very Hot");
// } else if (temperature >= 30) {
//   console.log("Hot");
// } else if (temperature >= 20) {
//   console.log("Pleasent");
// } else {
//   console.log("Cold");
// }
// function counter() {
//     let count = 0;

//     return function () {
//         count++;
//         console.log(count);
//     };
// }

// let c1 = counter();

// c1(); // 1
// c1(); // 2
// c1(); // 3

// function counter() {
//     let count = 0;

//     return function () {
//         count++;
//         console.log(count);
//     };
// }

// let c1 = counter();
// let c2 = counter();

// c1();
// c1();
// c2();
// c1();

// function counter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log(count);
//   };
// }

// let c1 = counter();

// c1(); // 1
// c1(); // 2
// c1(); // 3

// let a = [10 ,20 ,30 , 40]
// for (let i = 0 ;i < a.length; i++){
//   a[i] = a[i] * 2;
//   console.log(a)
// }

// let numbers = [10 ,20 ,30 , 40]
// for(let number of numbers){
//   console.log(number + 5)
// }
// console.log(numbers)

// let array = [5 ,10,15,20]
// for (let i = 0; i < array.length ; i++){
//   console.log(array + 5)
// }

// let array = [5, 10, 15, 20];
// for (let i = 0; i < array.length; i++) {
//   array[i] = array[i] + 5;
//   console.log(array);
// }

// let array = [5, 10, 15, 20, 25];
// for (let i = 0; i < array.length; i += 2) {
//   array[i] = array[i] + 10;
//   console.log(array);
// }

// let numbers = [10, 20, 30, 40, 50]
// for(let i = 0; i < numbers.length; i++){
//   numbers[i]= numbers[i] + 5;
//  console.log(numbers)
// }

// let numbers = [5, 10, 15, 20, 25, 30]
// for (let i = 0; i < numbers.length; i+=2){
//   numbers[i]= numbers[i]*2 ;
//   console.log(numbers)
// }

// let numbers = [5, 10, 15, 20, 25, 30];
// for (let i = 1; i < numbers.length; i += 2) {
//   numbers[i] = numbers[i] * 2;
//   console.log(numbers);
// }

// alert( "I'm JavaScript!" );
// let name = prompt("What is your name?", "");
// let age = prompt("What is your age?", "");
// if (age >= 18) {
//   alert("Welcome");
//   confirm(`Your name is ${name} and your age is ${age}`);
// } else {
//   alert("You should be above 18 years to enter");
// }
// let value = prompt("Write the value", "");
// if (value >= 0) {
//   alert(1);
// } else if (value <= 0) {
//   alert(-1);
// } else {
//   alert(0);
// }
// let login = prompt("Who are you?");
// let message =
//   login == "Employee"
//     ? "hello"
//     : login == "Director"
//       ? "Greetings"
//       : login == ""
//         ? "No Login"
//         : "";

// let login = prompt("Who is this?");
// if (login == "Admin") {
//   let password = prompt("Enter your password");
//   if ((password = "TheMaster")) {
//     alert("Welcome");
//   } else if (password == "" || password == null) {
//     alert("canceled");
//   } else {
//     alert("Wrong password");
//   }
// } else if (login == "" || login == null) {
//   alert("canceled");
// } else {
//   alert("i dont know you");
// }

// let browser= prompt("what is your browser",'Edge')
// if (browser=='Edge'){
//     alert("You've got the Edge!");
// }
// else if(browser = 'chrome'|| browser == 'firefox' ||browser== 'safari'||browser == 'opera'){
//     alert("Okay we support this browsers too");
// }
// else {
//     alert('We hope that this page looks ok!' );
// }

// let a = +prompt("a?", "");
// switch (a) {
//   case 0:
//     alert(0);
//     break;
//   case 1:
//     alert(1);
//     break;
//   case 2:
//   case 3:
//     alert("3");
//     break;
// }
// let user = {
//   name: "John",
//   surname: "Smith",
// };

// user.name = "Pete";
// delete user.name;

// let salaries = {
//   John: 100,
//   Ann: 160,
//   Pete: 130,
// };
// let sum = 0;
// for (let sal in salaries) {
//   sum += salaries[sal];
// }
// alert(sum);
// multipliernumber(obj){
//   for (let key of menu){
//     if (typeof obj[key] == 'number'){
//       obj[key] *= 2;
//     }

//   }
// }
// let menu = {
//   width : 400,
//   height : 300,
//   title : "My menu"
// };

// multipliernumber(menu)
// menu = {
//   width: 400,
//   height: 600,
//   title: "My menu"
// };

// num1 = +prompt("Enter num1=");
// num2 = +prompt("Enter num2=");
// alert(num1 + num2);

// function sumTo(num){
//     let sum = 0;
//     for(let i=0; i<=num; i++){
//         sum+=i
//     }
//     return sum;
// }

// alert(sumTo(100));

// function sumTo(num) {
//   if (num == 1) {
//     return 1;
//   }
//   return num + sumTo(num - 1);
// }
// alert(sumTo(5));

// function fibonaci(num){
//     if ( num== 1 ){
//         return 1;}
//     if (num == 0 ){
//         return 0

//     }

//     return fibonaci(num - 1) + fibonaci(num - 2);
//     }

// alert(fibonaci(9))

// function sum(...arg){
//     let total = 0
//     for (let num of arg){
//         total += num;

//     }
//     return total;
// }
// alert(sum(1,2,9,9))

// let numbers = [10, 20, 30];

// function add(a, b, c) {
//     return a + b + c;
// }

// alert(add(...numbers))

// let fruits = ["Apple", "Banana"];
// let vegetables = ["Potato", "Tomato"];
// let food = [...fruits, ...vegetables]
// alert((food))
// let word = "Hello";

// alert([...word]);
// alert([word]);

// let student = {
//     name: "Rahul",
//     age: 19,
//     marks: {
//         maths: 85,
//         science: 90
//     }
// };
// let updatedStudent ={
//     ...student ,
//     name: "Aman",
//     age: 20,
//     city: "Dehradun"

// };
// alert(JSON.stringify(updatedStudent, null, 2));

// let user = {
//   name: "Rahul",
//   sayhi() {
//     console.log("Hello " + this.name);
//   },
// };

// let greet = user.sayhi;
// greet();

// let user = {
//   name: "Rahul",
//   sayhi() {
//     console.log("Hello " + this.name);
//   },
// };
// greet = user.sayhi.bind(user);
// let anotheruser = {
//   name: "alex",
// };

// greet.call(anotheruser.name);
// function multiply(a,b){
//     return a*b;
// }

// let double = multiply.bind(10,2);
// console.log(double(5));
// console.log(double(6));

let user = {
  name: "Rahul",
  sayhi() {
    let greet = function () {
      console.log(this.name);
    };
    greet.call(user);
  },
};

user.sayhi();
