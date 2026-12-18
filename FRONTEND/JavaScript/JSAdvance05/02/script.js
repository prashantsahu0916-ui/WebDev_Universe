class Animal{
    set age(val){
        if(val<0) {
            console.error("Not possible :");
            return;
        }
        else{
            this._age = val;
            return this._age;
        }
    }
    get age(){
       return this._age;
    }
}
let a1 = new Animal();
a1.age = 37;
console.log(a1._age);