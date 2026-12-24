var btn = document.querySelector("#btn2");
 var main = document.querySelector("main");
btn.addEventListener("click", function () {
    // x, y = screen par random jagah (0 se 100 percent)
    var x = Math.random() * 100;
    var y = Math.random() * 100;
    // c1 c2 c3 = RGB ke teen rang, har ek 0-255. r = ghumav 0-360 degree
    var c1 = Math.floor(Math.random() * 256); 
    var c2 = Math.floor(Math.random() * 256);
    var c3 = Math.floor(Math.random() * 256);
    var r = Math.floor(Math.random() * 360);
  // Naya div banao, phir uski style JS se set karo
  var div = document.createElement("div");
  div.style.width = "100px";
  div.style.height = "100px";
  div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
  div.style.position = "absolute";
  div.style.transform = `rotate(${r}deg)`;
  div.style.left = x + '%';
  div.style.top = y + '%';
 // appendChild = div ko main ke andar laga do, tabhi screen par dikhega. NOTE: purane div hat-te nahi, pile up hote hain
 main.appendChild(div);
})

/* ===== MENTOR NOTES =====
   Important Concepts:
   - createElement + appendChild: pehle element banta hai memory mein, append karne par page par dikhta hai.
   - Random color: rgb(c1,c2,c3) mein har value 0-255, Math.floor(Math.random()*256) se milti hai.
   - Template literal se style string banti hai, jaise rotate(r deg).
   - Har click par naya div judta hai, koi removal nahi hai, isliye bahut click par page bhar sakta hai.
   Interview Questions:
   Q1. Difference between createElement and innerHTML for adding elements?
   A. createElement builds a real node you can style and attach listeners to safely; innerHTML parses a string as HTML, which is shorter but riskier with user data.
   Q2. How do you generate a random integer between 0 and 255?
   A. Math.floor(Math.random() * 256), because Math.random gives 0 to just under 1.
*/
