////////////////////////////////Higher Order Function/////////////////////////////////////////////
//Q1
//Higher order functions are function that accept function one or more as arguments,

//Q2
// Yes

//Q3
// No

//Q4,6
// let nameFunc=()=>{
//     return "Abdullah"
//  }
// let mainFunc=(userName)=>{
//   console.log(`Hello ${userName()}`);
// }
// mainFunc(nameFunc)

//Q5
//A Callback function is a function which is called inside a function passed through a argument

//Q7
// Filter method is used to filter out values from a array that match the given condition and returns a array

//Q8
//Reduce is a higher order method which reduces a number array into single value

//Q9
//Find method find one value,the first value which matches the condition ,,, While filter returns a array of values which matches the given condition

//Q10
//Map is a function which runs as a loop through the array takes each value help u modify and returns a new array of medified values ,,, for each method goes through each value of a array and gives it but doesnt return anything
 
//////////////////////////////Map Method///////////////////////////////////////////////////

//Q1
// let numArr=[1,2,3,4];
// let numArrModified=numArr.map((a)=>{
//  return a+a
// }
// )
// console.log(numArrModified);

//Q2
// let arrOfName=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
// let arrOfNameModified=arrOfName.map((a)=>{
//  return a.toUpperCase()
// }
// )
// console.log(arrOfNameModified);

//Q3
// let priceArr=[100,250,340,230];
// let priceArrModified=priceArr.map((a)=>{
//   return a+10
// })
// console.log(priceArrModified);

//Q4
// let arrOfName=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
// let arrOfNameModified=arrOfName.map((a)=>{
//  return `Mr ${a}`
// }
// )
// console.log(arrOfNameModified);

//Q5
// let numArr=[1,2,3,4];
// let numArrModified=numArr.map((a)=>{
//  return a*a
// }
// )
// console.log(numArrModified);

////////////////////////////////Filter/////////////////////////////////////////////
//Q1

// let numArr=[1,2,3,4,5,6];
// let numArrModified=numArr.filter((a)=>{
//   if (a%2==0) return a
// });
// console.log(numArrModified);

//Q2
// let arrOfName=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
// let arrOfNameModified=arrOfName.filter((a)=>{
//  if(a.length >5) return a
// });
// console.log(arrOfNameModified);

//Q3
// let priceArr=[100,250,340,230];
// let priceArrModified=priceArr.filter((a)=>{
//   if(a>100) return a
// })
// console.log(priceArrModified);

//Q4
// let arrOfName=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
// let priceArrModified=priceArr.filter((a)=>{

//  })
// console.log(priceArrModified);

//Q5
// let priceArr=[-1,-2,-3,4,5,6];
// let priceArrModified=priceArr.filter((a)=>{
//   if(a<0) return a
//  })
// console.log(priceArrModified);

///////////////////////////////forEach////////////////////////////////////////////////
//Q1

// let arrOfName=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
//  arrOfName.forEach((a)=>{
//     console.log(a);
//  });

// Q2
// let fruitArr=["Apple","Mangoes","Banana","Pomogranate"];
// fruitArr.findIndex((val,index)=>{
//   console.log(`The fruit name is ${val} and the index number is ${index}`);
// })
//Q3
// let users=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
// users.forEach((a)=>{
//   console.log(`Welcome ${a}`);
// })
//Q4
// let values=[100,250,340,230];
// let totalVal=0
// values.forEach((a)=>{
//  totalVal+=a;
// });
// console.log(totalVal);
//Q5
// let users=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
// users.forEach((a)=>{
//   console.log(a.toUpperCase());
// });

//////////////////////////////Find///////////////////////////////////////////////////////
//Q1
// let nums=[10,20,30,40];
// console.log(nums.findLast((a) => a > 25));

//Q2
let users=["Abdullah","Bilal","Asif","Hasan","Sufiyan"];
let val=users.find(a=> a=="Bilal");
console.log(val===undefined? "Not Found" : "Found");
 

