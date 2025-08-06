
//Write a function that simply repeats the string a given number of times:
//repeatString('hey', 3) // returns 'heyheyhey'
//This function will take two arguments, string and num.
//Use loops to implement repeatString rather than using the builtin String.prototype.repeat which has the same behaviour.

const repeatString=function(str,num){
    let emp=""
for(let i=0;i<num;i++){
    emp=emp+str
}
return emp
}
console.log(repeatString("hey",3))

//reverseString('hello there') // returns 'ereht olleh'

const reverseString=function(str){

  let newStr=[...str]
  let temp=[]
for(let i=0;i<str.length;i++){
    temp.unshift(str[i])
}
return temp.join("")
}

console.log(reverseString('hello there'))
console.log(reverseString('hello'))

const reverseString1 = function (string) {
  return string.split("")
  .reverse().join("");
};

console.log(reverseString1('hello thereeee'))

//Implement a function that takes an array and some other arguments then removes the other arguments from that array:

//removeFromArray([1, 2, 3, 4], 3); // should remove 3 and return [1,2,4]
const removeFromArray = function(arr, ...num) {
  return arr.filter(value => !num.includes(value));
};

console.log(removeFromArray([1, 2, 3, 4], 2, 3)); // Output: [1, 4]

//sumAll(1, 4) // returns the sum of 1 + 2 + 3 + 4 which is 10

function sumAll(a,b){
    let sum=0
    for(let i=a ;i<=b;i++){
sum=sum+i
    }
    return sum
}

console.log(sumAll(1,4)) //10

//Create a function that determines whether or not a given year is a leap year. 
// Leap years are determined by the following rules:

//Leap years are years divisible by four (like 1984 and 2004). However,
//  years divisible by 100 are not leap years (such as 1800 and 1900) unless they are divisible by 400 (like 1600 and 2000, which were in
//  fact leap years). (Yes, it's all pretty confusing)

//leapYears(2000) // is a leap year: returns true
////leapYears(1985) // is not a leap year: returns false
function leapYears(year) {
  if (year % 4 !== 0) return `${year} is not a leap year: false`;
  else if (year % 100 !== 0) return `${year} is a leap year: true`;
  else if (year % 400 === 0) return `${year} is a leap year: true`;
  else return `${year} is not a leap year: false`;
}

console.log(leapYears(2000)); //true
console.log(leapYears(1985)); 
console.log(leapYears(1900)); 
console.log(leapYears(2004)); 

//Write two functions that convert temperatures from Fahrenheit to Celsius, and vice versa:
//convertToCelsius(32) // fahrenheit to celsius, should return 0
//convertToFahrenheit(0) // celsius to fahrenheit, should return 32
//Because we are human, we want the result temperature to be rounded to one decimal place: 
//i.e., convertToCelsius(100) should return 37.8 and not 37.77777777777778.

const convertToCelsius = function (fahrenheit) {
  return Math.round((fahrenheit - 32) * (5 / 9) * 10) / 10;
};

const convertToFahrenheit = function (celsius) {
  return Math.round(((celsius * 9) / 5 + 32) * 10) / 10;
};
