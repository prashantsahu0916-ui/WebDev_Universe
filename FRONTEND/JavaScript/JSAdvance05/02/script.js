// Mentor Notes: Getter / Setter with validation
// Hinglish: Animal class, age ke liye getter/setter pair
class Animal{
// Hinglish: a1.age = value likhte hi setter chalta hai; negative value reject (console.error)
    set age(val){
        if(val<0) {
            console.error("Not possible :");
            return;
        }
        else{
// Hinglish: asli value _age me rakho, warna this.age likhne se setter khud ko baar-baar bulayega (recursion)
            this._age = val;
            return this._age;
        }
    }
// Hinglish: a1.age padhte hi getter chalta hai aur _age return karta hai
    get age(){
       return this._age;
    }
}
let a1 = new Animal();
// Hinglish: ye assignment nahi, setter call hai; 37 valid hai isliye _age=37
a1.age = 37;
console.log(a1._age);

/*
  ================= Important Concepts =================
  - get/set property jaisa syntax dete hain lekin peeche function chalta hai: validation, logging, computed value ke liye useful.
  - _age ek convention hai (private nahi); asli private field #age hota hai ES2022 me.
  - Note: console.log(a1._age) direct backing field padhta hai; a1.age getter se bhi wahi milega.
  ================= Interview Questions =================
  Q1. How do getters and setters help encapsulation?
  A1. They control access to internal data, so invalid values can be rejected and the internal representation can change without breaking outside code.
  Q2. What is the difference between _age and #age?
  A2. _age is just a naming convention and still public; #age is a truly private class field enforced by the language.
*/
