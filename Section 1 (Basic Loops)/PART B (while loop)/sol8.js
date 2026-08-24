// sum of even numbers 

let totalSum = 0;
let i = 1;
while(i <= 20){
    if(i % 2 === 0){
        totalSum += i;
    }
    i++;  
}
console.log("Sum of even numbers:",totalSum);