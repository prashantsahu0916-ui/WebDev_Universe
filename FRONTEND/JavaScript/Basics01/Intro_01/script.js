// Mentor Note: JS Intro - var/let/const, scope, hoisting aur TDZ ke class notes.
console.log("Hello World !");
// a= 12; it is a bag in js never use it
var a; //delcare
var a = 12; //declare and initialize
// whenever we use var
// window mein add karta hai
//always function scoped hota hai
// aap firse declar kar sakte ho and error nahi aayega same name se bhi
// same as var but it gives error when we declar agian with same name that by we use let
let aLet = 12; // Mentor fix: pehle yaha 'let a' tha - var a ke baad same naam se let redeclare karne par SyntaxError aata tha aur poori file ruk jati thi, isliye naam aLet kiya
const aConst = 12; // Mentor fix: pehle 'const a' tha, wahi redeclare error; naam aConst kiya, concept same hai // we have to initilize we any value and we can't change its value further
// scop (global , block , functional)
// without braces(block ) it is global use anyware
// block inside block use only within block
// funtional use in funtion use in anyware in fuction
// reassignment , redeclaration
// reassigment -> reassign value again
// redeclare allow for var we can redeclare with same name agian
// temporal Dead Zone (tdz) ->
/*  console.log(a)
     let a = 2;
     error will come referance error  can't acces before inilization // js knows a is exist in code 
     tdz -> utna area jitne main js ko pata to hai variable exist karta hai par wo apko vlue acees nai
     kar sakte          */
// Hoisting impace per type ->
// hoisting ek varuable ko jab js me bnate hai to wo variable do hisso me toot jata hai and uska declare
// part upar chala jaata hai and uska initialization part neeche reh jata hai
/* 
    var a = undefined;
    console.log(a);
    var a = 12; 
    no erro,  massge  undefined
    var -> hoist - undefined 
    let - hoist - no value error 
    cost - hoist - no value error  

     var me tdz nahi hota 
     console.log(a);
     var a = 12; 
     messge undefined  - defult hoist 

     var x =1;  // global 
     {
      var x = 23; // global reinlize value but in let , inside and outside same value 

      }
   let a = 10; // global 
   {
   let a = 20; 
   insie value hogi 20 outsie 10 
   }
   

*/

/*
Important Concepts:
- var: function-scoped, redeclare + reassign dono allowed, window object me add hota hai, hoisting me undefined milta hai. Aaj kal avoid karte hain.
- let: block-scoped, reassign allowed par same scope me redeclare nahi, TDZ me rehta hai jab tak declaration line na aaye.
- const: block-scoped, declaration ke saath value dena zaroori, reassign nahi hota (par object/array ke andar ki values badal sakti hain).
- Scope: global (har jagah), function (sirf function ke andar), block (sirf { } ke andar, let/const ke liye).
- Hoisting: declaration upar uth jati hai, initialization nahi. var ko undefined milta hai; let/const TDZ me hone se ReferenceError dete hain.
- TDZ (Temporal Dead Zone): block ki shuruaat se declaration line tak ka area jaha variable exist karta hai par use karna error hai.

Interview Questions:
Q1. What is the difference between var, let and const?
A. var is function-scoped and can be redeclared, let is block-scoped and can be reassigned but not redeclared, and const is block-scoped and cannot be reassigned after initialization.
Q2. What is hoisting in JavaScript?
A. Hoisting means variable and function declarations are moved to the top of their scope before execution, so var gives undefined while let and const throw a ReferenceError due to the temporal dead zone.
Q3. What is the temporal dead zone?
A. It is the period from the start of a block until the let or const declaration is executed, during which accessing the variable throws a ReferenceError.
*/
