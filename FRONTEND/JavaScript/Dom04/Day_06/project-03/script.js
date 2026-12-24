var main = document.querySelector("main");
// crsr = gol cursor div, main = poora area jahan mouse ghumega
var crsr = document.querySelector(".cursor");
// mousemove: mouse hilte hi dets mein uski position (x, y) milti hai
main.addEventListener("mousemove", function(dets){
    // Cursor ko mouse wali jagah par rakho. NOTE: center offset nahi hai, isliye gol ka kinara mouse par rehta hai
    crsr.style.left= dets.x +"px";
     crsr.style.top = dets.y + "px";
})

/* ===== MENTOR NOTES =====
   Important Concepts:
   - Event object (dets) mouse ki position deta hai: dets.x aur dets.y page ke hisaab se.
   - Har mousemove par left/top update hota hai, CSS transition isey smooth peeche-peeche chalata hai.
   - Cursor absolute hai tabhi left/top kaam karta hai.
   Interview Questions:
   Q1. What is the event object in an event listener?
   A. An object the browser passes to the handler with details about the event, like mouse coordinates for mousemove.
   Q2. How would you center the circle exactly on the mouse?
   A. Add transform translate(-50%, -50%) so the circle shifts back by half its size.
*/
