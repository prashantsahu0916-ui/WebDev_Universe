// Mentor Notes: Promise / fetch / async-await revision notes (all commented)
// Hinglish: pura file commented revision notes hai, kuch execute nahi hota
// const prm = new Promise((resolve , reject)=>{
//     setTimeout(()=>{
//        resolve();
//     },3000)
// })
// // resolve me chalega
// prm
// .then(function(){
//     console.log("hehehe");
// })
// // reject me chalta hai 
// .catch(function(){
//   console.log("land");
// })



// Hinglish: fetch note - raw data readable nahi, .json() ke baad readable data milta hai
// // fetch -- data fetch but not redable -> json --> data readable 
// fetch("https://randomuser.me/api/")
// .then((raw)=> raw.json())
// .then((data)=>{
//     console.log(data.results[0].name.first);
// })
// .catch((err)=>{
//     console.log(err);
// });



// Hinglish: async/await ke do golden rules neeche notes me likhe hain
//async await
// await sirf promise ke aage lagata hai 
//  await ko function ke andar likhte hai or esa karte hai to parent function me async lagana compulsory hai 

/*
  ================= Important Concepts =================
  - Promise: resolve -> then, reject -> catch (file ke apne notes yahi kehte hain).
  - fetch: pehle raw Response, phir .json() se readable data; dono steps Promise dete hain.
  - await sirf Promise ke aage lagta hai aur parent function me async lagana compulsory hai (top-level await modules me exception hai).
  ================= Interview Questions =================
  Q1. Summarise Promise, fetch and async/await in one line each.
  A1. Promise represents a future value; fetch returns a Promise of a Response for network requests; async/await is readable syntax to consume Promises.
  Q2. What are the rules for using await?
  A2. Await is used on a Promise inside an async function (or at module top level), and it pauses only that function until the Promise settles.
  Q3. Why does fetch need two then steps?
  A3. The first resolves with response headers; reading and parsing the body with .json() is a second asynchronous step.
*/
