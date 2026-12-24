// Poori window par mousemove suno (addEventListener bina naam ke window par lagta hai)
addEventListener("mousemove", (e)=>{
    // Mouse ki jagah CSS variables --x aur --y mein daal do, gradient wahi khulega
    document.body.style.setProperty("--x", e.clientX+'px');
      document.body.style.setProperty("--y", e.clientY + "px");
})

/* ===== MENTOR NOTES =====
   Important Concepts:
   - CSS custom properties (--x, --y) JS se setProperty se badli jati hain, CSS gradient unhe var() se padhta hai.
   - e.clientX/clientY mouse ki position screen (viewport) ke hisaab se dete hain.
   - Ye tareeka style.left/top se behtar hai kyunki gradient ka center seedha variable se chalta hai.
   Interview Questions:
   Q1. What is a CSS custom property?
   A. A variable defined like --x: 400px and used with var(--x); JavaScript can update it with setProperty.
   Q2. clientX vs pageX?
   A. clientX is relative to the visible viewport, pageX is relative to the whole document including scroll.
*/
