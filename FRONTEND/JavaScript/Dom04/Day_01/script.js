// querySelector("#inc") = id inc wala button pakdo. # matlab id selector
var inc = document.querySelector("#inc");
var dec = document.querySelector("#dec");
var h1 = document.querySelector("h1");
// a = counter ki current value (state). Screen par jo dikhta hai wo isi se aata hai
var a = 0;

// Increase par click: pehle a badhao, phir h1 mein nayi value dikhao
inc.addEventListener("click", function () {
  a++;
  h1.innerHTML = a;
});
// Decrease par click: a ghatao (0 se neeche bhi ja sakta hai, koi limit nahi lagi)
dec.addEventListener("click", function () {
  a--;
  h1.innerHTML = a;
});

/* ===== MENTOR NOTES =====
   Important Concepts:
   - State variable: a hi asal value hai, h1 sirf usko dikhata hai. Har click par pehle a change, phir DOM update.
   - addEventListener("click", fn) button par click ka intezaar karta hai, fn tabhi chalta hai.
   - innerHTML se element ke andar ka content badla jata hai; number apne aap string ban jata hai.
   Interview Questions:
   Q1. What does addEventListener do?
   A. It registers a callback function that runs when the specified event, like click, happens on that element.
   Q2. innerHTML vs textContent, which is safer here?
   A. textContent is safer because it treats the value as plain text, while innerHTML parses it as HTML and can allow injection if the value comes from user input.
*/
