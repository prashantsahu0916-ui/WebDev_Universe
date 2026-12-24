// Mentor Notes: Promise - resolve / reject with then-catch
// Hinglish: Promise banao; executor function turant chalta hai, res=success, rej=failure
let pr = new Promise(function(res, rej){
    setTimeout(()=>{
// Hinglish: 0-9 random number; >5 to resolve warna reject, 3 sec baad
        let rn = Math.floor(Math.random()*10);
        if(rn>5) res("resolved with " + rn);
        else rej("rejected with "+ rn);
    }, 3000);
});
 
// Hinglish: then sirf resolve par, catch sirf reject par chalta hai
pr.then(function(val){
    console.log(val);
}).catch(function(val){
    console.log(val);
})

/*
  ================= Important Concepts =================
  - Promise executor (res, rej) synchronously chalta hai, lekin setTimeout ke andar ka result async settle hota hai.
  - then/catch callbacks microtask queue me jate hain, jo task queue (setTimeout) se pehle chalti hai.
  - Ek Promise ek hi baar settle hota hai; resolve ke baad reject ignore ho jata hai.
  ================= Interview Questions =================
  Q1. What is a Promise in JavaScript?
  A1. A Promise is an object that represents the eventual completion or failure of an asynchronous operation and its resulting value.
  Q2. What is the difference between then and catch?
  A2. then handles the fulfilled value, catch handles rejection; catch is essentially then(null, onRejected) and also catches errors thrown in previous then handlers.
  Q3. Microtask vs macrotask?
  A3. Promise callbacks are microtasks and run before macrotasks like setTimeout callbacks after the current stack finishes.
*/
