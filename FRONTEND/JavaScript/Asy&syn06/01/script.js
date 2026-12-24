// Mentor Notes: Callback Hell - profile phir posts
// Hinglish: username lo, 2 sec baad callback cb ko profile object do - ye async kaam simulate karta hai
function profileLekarAao(username, cb) {
    console.log("fetching profile data");
  setTimeout(() => {
    cb({ _id: 1121, username, age: 26, email: "huga@gmail.com" });
  }, 2000);
}
// Hinglish: profile ki id se posts lao, 3 sec baad cb ko posts do
function saarePostLekarAao(id, cb) {
     console.log("fetching all posts");
  setTimeout(() => {
    cb({ _id: id, posts: ["hey", "hello", "goodMorning"] });
  }, 3000);
}
// Hinglish: callback ke andar callback = callback hell / pyramid of doom, padhna aur error handle karna mushkil
//callback hell
profileLekarAao("harsh", function (data) {
  console.log(data);
  saarePostLekarAao(data._id, function (posts) {
    console.log(posts);
  });
});

/*
  ================= Important Concepts =================
  - Callback = function jo dusre function ko diya jaye, kaam khatm hone par wohi call hota hai.
  - setTimeout async hai: code rukta nahi, timer Web API me jata hai, callback baad me event loop se chalta hai.
  - Dependency chain: posts ke liye pehle profile ka _id chahiye, isliye dusra call pehle ke callback ke andar hai.
  - Callback hell ke problems: deep nesting, error handling har level par, inversion of control. Solution: Promises / async-await.
  ================= Interview Questions =================
  Q1. What is callback hell and how do you avoid it?
  A1. Callback hell is deeply nested callbacks that make code hard to read and maintain. We avoid it using Promises with then/catch or async/await.
  Q2. How does setTimeout work if JS is single-threaded?
  A2. setTimeout is provided by the browser Web APIs; the timer runs outside the call stack and its callback is queued in the task queue for the event loop to execute when the stack is empty.
*/
