console.log("for loop");
console.log("display i values");
for(let i=0;i<5;i++){
    console.log(i);
}
console.log("while loop");
let j=0;
console.log("display j values");
while(j<5){
    console.log(j);
    j++;
}
console.log("for in loop");
console.log("dispaly array elements");
let arr= new Array(1,5635,3,53,535);
for(i in arr){
    console.log(arr[i]);
}
console.log("for of loop");
for(i of arr){
    console.log(i);
}