// Mentor Notes: async/await with try-catch
// Hinglish: wahi Promise, is baar 1 sec me settle hoga
let pr = new Promise(function (res, rej) {
  setTimeout(() => {
    let rn = Math.floor(Math.random() * 10);
    if (rn > 5) res("resolved with " + rn);
    else rej("rejected with " + rn);
  }, 1000);
});

// Hinglish: async function hamesha Promise return karta hai; await sirf iske andar chalega
async function abcd(params) {
// Hinglish: await pr = resolve value yahan milegi; reject hua to seedha catch me jayega
 try{   let val = await pr;
    console.log(val);
 }
 catch(err){
    console.log(err);

 }
    
}
// Hinglish: function call karo, warna code sirf define hoga, chalega nahi
abcd();

/*
  ================= Important Concepts =================
  - await Promise ke settle hone tak async function ko pause karta hai, thread block nahi hota.
  - try/catch async/await me .then/.catch ka replacement hai: reject = catch block.
  - async function me return ki gayi value automatically resolved Promise me wrap hoti hai; throw = rejected Promise.
  ================= Interview Questions =================
  Q1. How is async/await different from then/catch?
  A1. Functionally both consume Promises; async/await is syntactic sugar that reads top-to-bottom and uses try/catch for errors, which is easier to debug.
  Q2. What happens if you forget await?
  A2. You get the pending Promise object itself instead of its resolved value, so logging it shows Promise { <pending> }.
  Q3. Can await be used outside async function?
  A3. Traditionally no, but top-level await is allowed in ES modules.
*/
