const p = document.querySelector("p");
// Asal text pehle save kar lo, warna scramble ke baad sahi akshar kho jayenge
const text = p.innerText
// Random akshar inhi 52 letters (26 bade + 26 chhote) mein se aayenge
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
let iteration= 0

function randomText(){
    const str = text.split("").map((char , index) => {
        // Jitne akshar iteration se peeche hain wo pakke (sahi) ho gaye, baaki abhi random
        if(index<iteration){
            return char
        }
        return characters.split("")[Math.floor(Math.random()*52)]

        
    }).join("")
    p.innerText = str
    // Har baar 0.25 badhao, isliye ek akshar pakka hone mein 4 round lagte hain, reveal slow hota hai
    iteration +=0.25
 
}
// Har 100ms mein text phir scramble/reveal hoga. NOTE: interval band nahi hota, poora text sahi hone ke baad bhi chalta rehta hai
setInterval(randomText, 100)

/* ===== MENTOR NOTES =====
   Important Concepts:
   - split("") text ko aksharon ke array mein todta hai, map har akshar ko ya sahi rakhta hai ya random deta hai, join("") wapas jodta hai.
   - iteration ek float counter hai; index < iteration wale akshar settle ho chuke hain.
   - Space aur punctuation bhi scramble hote hain kyunki har character par wahi rule lagta hai.
   - Behtar hota interval ko text poora reveal hone par clearInterval se band karna.
   Interview Questions:
   Q1. What do split, map and join do together here?
   A. Split breaks the string into characters, map transforms each character, and join combines them back into a string.
   Q2. Why increase iteration by 0.25 instead of 1?
   A. It slows the reveal so each character takes four interval ticks to lock in, making the effect smoother.
*/
