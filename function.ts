// // function add(a:number,b:number):void{
// //    let  c:number=a+b;
// //    console.log(c);

// // }

// // console.log("program started");
// // add(3,2)
// // add(4,5)
// // console.log("program ended ")

// // function fun():void{
// //     console.log("this is ganga")
// // }
// // console.log("start")
// // console.log("end")

// // function fun1():void{
// //     console.log("this is ganga")
// // }
// // console.log("start")
// // fun1()
// // console.log("end")
// function multiply(x:number,y:number)
// {
//    let z:number=x*y;
//    console.log(z)
// }
// console.log("start")
// multiply(2,3)
// multiply(9,8)
// console.log("end")

// function simpleintertest(p:number,r:number,t:number){
//     let SI:number=(p*r*t)/100
//     console.log(SI)
// // }
// // console.log("start")
// // simpleintertest(1000,2,3)
// // simpleintertest(2000,4,5)
// // console.log("end")
// // let amount:number=1000
// // let rate:number=4
// // let time:number=7
// // simpleintertest(amount,rate,time)

// // function printarray(n:number[]){
// //     for(let i:number=0;i<n.length;i++)
// //     {
// //         console.log(n[i])
// //     }
// // }
// // console.log("start")
// // let arr:number[]=[10,20,30,40,50]
// // printarray(arr)
// // console.log("end")
//  function sumofarray(n:number[]){
//     let sum:number=0;
//     for(let i:number=0;i<n.length;i++)
//     {
//         sum=sum+n[i]
//     }
//     console.log(sum)
//  }
//  console.log("start")
//  let arr:number[]=[10,20,30,40,50,60]
//  sumofarray(arr)
//  console.log("end")

//  function greet(){
//     console.log("hi")
//  }
//  greet()

//  function add(a:number,b:number)
//  {
//     let c:number=a+b;
//     console.log(c)
//  }
// //  add(7,8)

// function print(a?:string){
//    console.log(a)
// }
// print("ganga")

// function print1(a:number,b?:number,c?:number){
//    console.log(a)
//    console.log(b)
//    console.log(c)
// }
// print1(10,20,30)
// print1(10)


//default parameters
// function EnterCountry(city:string="india"){
//    console.log(city)
// }
// EnterCountry("canada")
// EnterCountry("germany")
// EnterCountry()

//function return
// function mul(a:number,b:number):number
// {
//    let c:number=a*b;
//    console.log(c)
// }
// console.log("end")
// let x:number=mul(2,3)
// console.log(x)
// console.log(mul(3,4))
// mul(5,2)
// console.log("end")

let a:number=10
console.log(typeof(a))
function f1(){
   console.log("this is f1")
}


let fruits:string[]=["apple","banana","mango","grapes","orange"]
console.log(fruits.length)
console.log(fruits[0])
fruits.splice(1,1)
console.log(fruits)

