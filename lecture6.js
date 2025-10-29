const user = {
    name:"aqdar",
    field:"CSE",
    getinfo:function(){
        console.log(`${this.name} ${this.field}`)
    }
}


console.log(user.name),
console.log(useTransition.getinfo),

//Bracket notation

console.log(user["name"]),
console.log(user["getinfo"]())


//
const Animal = new Object();
Animal.name="cat",
Animal.sound="meao";

const Animal2 ={
    age:2
}


Object.assign(Animal2,Animal);

console.log(Animal2);
//

//delete keyword

delete Animal2.age
console.log(Animal2)

//
//frez-->no modification or change on obj
Object.freeze(Animal2)
Animal2.color="white";
///loop in

for(const properity in Animal2 ){
    if(Animal2[properity] == "function"){
        Animal2[properity]();
    }
    else{
    console.log(properity,":",Animal2[properity])
    }
}
const username ="name"
console.log(Animal2[username])


//
Object.defineProperties(Animal2,"properity",{
    value:"smart",
    writable:false,//هل ممكن اعمل بري اسايمنت يعني اغير على القيمخ 
    enumerable:true,//ازا ترو بتنطبع في الفورلوب ازا فولز بتصير هدين
    configruable:true//

})
Animal2.properity="problem solver"

console.log(Animal2)

//---------------------------------------------------



