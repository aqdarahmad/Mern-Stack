
//_______________________________Problem Solving________________________
//_______________________a_____________________________

function A () {}
function B () {}
B.prototype = new A();
//B.prototype =  A.prototype;
const b = new B();
console.clear;
console.log(b instanceof A);//true
console.log(b instanceof B);//true



//________________________b______________________________ 
function Car(){}
const car1 =new Car();
Car.prototype.color="blue "

//vs 
const car2 = {};
car2.__proto__.color = "red"
//which one affects more objects and why?
//wrong answer
//the first one affects ore objects , Car.prototype is shared among all instances created using car, Car.prototype.color="blue " the color property = blue become available to all objects 

//________________________c_____________________________________
function User(name){
    this.name=name
}
User.prototype = {
    constructor:User,
    sayHi: function(){
        return `Hi, ${this.name}`;
    }
};
const u = new User("Ali");
console.log(u.constructor === User);//false 
//What is the output and how to fix?

//________________________e___________________________________
const parent ={
   greet(){
    return "Hello from parent";
   }
};

const child = Object.create(parent);
child.greet = function (){
 return super.greet();//Does this work ? 
 //No , will not work , there is no direct relation  between parent and child
};

//console.log(child.greet());

//____________________________f__________________
Array.prototype.sum = function(){
    return this.reduce((a,b) => a + b);
};
console.log([1,2,3].sum());//?6
console.log(["a" , "b" ,"c"].sum());//?abc

//___________________________g_________________________
function myInstnaceof(obj , constructor){
    let photo = Object.getPrototypeOf(obj);
    while(photo){
        if(photo === constructor.prototype)
            return true;
        photo = Object.getPrototypeOf(photo);
    }
    return false;
}
//obj instanceof User
//myinstanceof(obj,User)
//_________________________h______________________

const obj = Object.create(null);
console.log(Object.getPrototypeOf(obj));//null
console.log(obj.__proto__);//undefined
// The object is created from null, so it has no __proto__ pointer and no prototype chain.

//_________________________i_________________________

const a ={};
const b2 ={};
a.__proto__ = b2;
b2.__proto__ = a;
//error
//proto a point to b2 and proto b2 point to a 











