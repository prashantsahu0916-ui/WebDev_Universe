// Sound wali line comment hai, audio file ka path abhi tay nahi, isliye sound pending hai
// let Sound = new Audio("./piano-sounds");
var main = document.querySelector("main");
// keypress sun rahe hain aur dets console mein dekh rahe hain ki kaunsi key dabi. NOTE: listener main par hai, key event tabhi milega jab focus page/keys par ho; aam taur par window par lagate hain
main.addEventListener( "keypress", function(dets){
    console.log(dets);

})

/* ===== MENTOR NOTES =====
   Important Concepts:
   - Keyboard event ka object (dets) batata hai kaunsi key dabi, console.log se wahi check ho raha hai.
   - keypress purana event hai; aaj kal keydown use hota hai kyunki wo har key (Shift, arrows) pakadta hai.
   - Agla step: dets.key ke hisaab se sahi Audio file play karna aur key ko highlight karna.
   Interview Questions:
   Q1. keydown vs keypress?
   A. keydown fires for every key including Shift and arrows; keypress is deprecated and only fired for character keys.
   Q2. How do you play a sound in JavaScript?
   A. Create an Audio object with the file path and call its play method, usually inside a user interaction like a click or key press.
*/
