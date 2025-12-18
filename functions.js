function fun(){
    console.log("hello world");
}
function fun1( a,b){
    a+=b;
    console.log(a);
}
function fun2(a,b){
    return a+b;
}
let mul=function fun3(a,b){
    return a+b;
}
console.log("arrow function");
let ar=(a,b)=>
    console.log(a+b);
console.log("normal function");
fun();
console.log("parameters function");
fun1(2,5);
console.log("return function");
fun2(3,5);
console.log("multiple function");
mul(2,5);
console.log("arrow function");
ar(2,5);
