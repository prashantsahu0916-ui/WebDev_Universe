// h2 = status wala text, addfriend/remove = dono button
var h2 = document.querySelector("h2");
var addfriend= document.querySelector("#add");
var remover = document.querySelector("#remove");
 // Add Friend dabao: status Friends + hara rang
 addfriend.addEventListener("click", function(){
    h2.innerHTML = "Friends";
    h2.style.color = "green";
})
// Remove dabao: status wapas Stranger + laal rang
remover.addEventListener("click",function(){
    h2.innerHTML= "Stranger";
    h2.style.color= "red";

})

/* ===== MENTOR NOTES =====
   Important Concepts:
   - Do listener, ek hi element (h2) ko update karte hain: text aur color dono badalte hain.
   - Koi alag state variable nahi hai; status seedha DOM mein likha jata hai, isliye toggle jaisa logic yahan nahi hai.
   - Inline style (h2.style.color) CSS file ke rang ko override kar deta hai.
   Interview Questions:
   Q1. How would you make one button toggle between Add Friend and Remove?
   A. Keep a boolean state variable, flip it on each click, and update the text and color based on its value.
   Q2. Does inline style override the stylesheet?
   A. Yes, styles set through element.style have higher priority than normal CSS rules in a stylesheet.
*/
