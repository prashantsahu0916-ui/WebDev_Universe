// ============================================================
// DOWNLOAD PROGRESS BAR - JS SHORT NOTES
// Kaam: Download button dabao -> 0% se 100% tak progress bar
// bharega, percentage badhega, phir button "Done" ho jayega.
// ============================================================

// STEP 1: ELEMENT DHOONDHNA
// querySelector = page mein pehla matching element dhoondho
// 'button' = Download wala button
// '.inner' = progress bar ka bhara hua hissa (hara wala)
// 'h1' = percentage dikhane wala number, jaise 0%, 45%, 100%
var button = document.querySelector("button");
var inner = document.querySelector(".inner");
var h1 = document.querySelector("h1");

// STEP 2: GROW KO 0 SE SHURU KARO
// grow = kitna percent download ho gaya hai, shuru mein 0
// Ye dono jagah use hoga: h1 mein number dikhane ke liye
// aur inner ki width badhane ke liye
var grow = 0;

// STEP 3: BUTTON PAR CLICK SUNO
// addEventListener('click') = button dabane ka intezaar karo
// function() { } = click hote hi andar wala kaam chalao
button.addEventListener("click", function () {
  // STEP 4: BUTTON KO BAND KAR DO
  // pointerEvents: "none" = mouse se button dabega hi nahi
  // Isse user download chalte hue dobara button nahi daba payega,
  // warna 2-2 interval chal padenge aur percentage gadbad ho jayega
  // NOTE: Button dobara chalu karne ka koi tareeka nahi hai,
  // download khatm hone ke baad bhi band hi rahega
  button.style.pointerEvents = "none";

  // STEP 5: SPEED TAY KARO - RANDOM
  // Math.random() = 0 se 1 ke beech random number, jaise 0.37
  // Math.random() * 50 = 0 se 50 ke beech, jaise 18.5
  // Math.floor() = decimal hatakar poora number, jaise 18.5 -> 18
  // 50 + 18 = 68, matlab num = 50 se 99 ke beech koi number
  // num chhota hoga to download tez, bada hoga to slow
  // Har baar click par alag speed milegi
  var num = 50 + Math.floor(Math.random() * 50);

  // STEP 6: INTERVAL CHALAO - HAR BAAR 1% BADHAO
  // setInterval = ye kaam baar-baar karo, har num ms baad
  // () => { } = har baar ye kaam chalao, bina naam ka function
  // int = interval ki pehchan, baad mein isko band karne ke liye
  var int = setInterval(() => {
    // grow ko 1 se badhao: 0 -> 1 -> 2 -> 3 ...
    grow++;
    // h1 mein number dikhao: "45%" aise
    h1.innerHTML = grow + "%";
    // inner ki width badhao: width 45% matlab bar 45% bhara
    // CSS mein .inner ki width pehle 0% thi, isliye bar khaali tha
    inner.style.width = grow + "%";
  }, num);

  // STEP 7: DOWNLOAD KHATM KARO - TIMEOUT SE BAND KARO
  // setTimeout = ye kaam abhi mat karo, itne ms baad karo
  // num * 100 = jaise num 68 hai to 6800ms = 6.8 second baad
  // Interval har num ms mein 1% badhata hai, to 100 baar
  // chalne mein num * 100 ms lagenge, tab tak 100% ho jayega
  setTimeout(() => {
    // clearInterval = interval ko band kar do, warna grow
    // 100 ke aage badhta rahega: 101%, 102% ...
    clearInterval(int);
    // Button ka text badal do: "Download" se "DoneDown."
    // NOTE: Spelling galat hai, sahi "Download Done" ya "Done" hota hai
    button.innerHTML = "DoneDown.";
    // Button ka rang hara se neela kar do
    button.style.backgroundColor = "blue";
  }, num * 100);
});   

// ============================================================
// POORA TIMELINE - YAAD RAKHNE KE LIYE
// Click karo    : Button band, random speed tay (50-99ms)
// Har num ms    : grow +1, h1 mein % badhega, bar bharega
// num * 100 ms  : Interval band, button "DoneDown." + neela
// ------------------------------------------------------------
// 3 GOLDEN RULES
// 1. setInterval = baar-baar karo, setTimeout = ek baar der se karo
// 2. clearInterval mat bhoolo, warna kaam kabhi rukega hi nahi
      // or dono ek hi function me hai upar or timeout ek bar chalta hai to bo tab chalna hai jab 100 ho jaye uss hisab se humne timeout me time diya hai
      
// 3. Interval band karne ke liye uski pehchan (int) save karke rakhni
//    padti hai, bina pehchan ke band nahi kar sakte
// NOTE: grow ko 100 par rokne ka koi check nahi hai, sirf time se
// band ho raha hai. Agar time aur interval ka hisaab gadbad hua,
// to grow 100 se aage bhi ja sakta hai. Sahi tareeka hai grow
// 100 hote hi interval band karna.
// ============================================================

/* ===== MENTOR NOTES =====
   Important Concepts:
   - setInterval baar-baar chalata hai (har num ms mein 1 percent), setTimeout ek baar der se chalata hai (num*100 ms par band).
   - clearInterval(int) zaroori hai, warna grow 100 se aage badhta rahega.
   - Random speed: num 50-99 ms, isliye har download ka total time alag hota hai.
   - pointerEvents none download ke dauraan dobara click rokta hai, warna do interval chal padenge.
   Interview Questions:
   Q1. Difference between setInterval and setTimeout?
   A. setTimeout runs a function once after a delay, setInterval runs it repeatedly every delay until cleared.
   Q2. Why save the interval id in a variable?
   A. Because clearInterval needs that id to stop the correct interval; without it you cannot stop it.
   Q3. Is this a real download?
   A. No, it only simulates progress with a timer; a real download would report actual bytes received from the network.
*/
