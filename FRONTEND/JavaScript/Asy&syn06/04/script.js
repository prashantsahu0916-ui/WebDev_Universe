// Mentor Notes: fetch API - randomuser.me
// Hinglish: API ko GET request; return me Promise milega, pehla then raw Response dega
fetch("https://randomuser.me/api/")
.then((rawdata)=>{
    console.log(rawdata);
// Hinglish: body ko JSON me parse karo; ye bhi Promise hai isliye return karna zaroori hai taaki next then wait kare
   return rawdata.json();
})
// Hinglish: parsed data yahan aaya; results[0].name.first = pehle user ka first name
.then((data)=>{
    console.log(data.results[0].name.first);
})
// Hinglish: network error yahan pakda jayega
.catch((err)=>{
    console.log(err);
})

/*
  ================= Important Concepts =================
  - fetch do step me kaam karta hai: pehle headers/Response, phir .json() se body parse.
  - then chain me value return karne se next then usi ka wait karta hai (Promise chaining).
  - fetch HTTP 404/500 par reject nahi karta; production me rawdata.ok check karna chahiye.
  ================= Interview Questions =================
  Q1. Why do we call .json() after fetch?
  A1. The Response body is a stream; .json() reads and parses it into a JavaScript object, returning a Promise.
  Q2. How would you rewrite this with async/await?
  A2. const res = await fetch(url); const data = await res.json(); wrapped in try/catch.
  Q3. What is Promise chaining?
  A3. Returning a value or Promise from a then handler passes it to the next then, letting async steps run in sequence without nesting.
*/
