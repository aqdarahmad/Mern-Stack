//oop 

const student ={
    name:{
        
       fisrt: "Aqdar",
       second:"ahmad" },
    age:21,
    field:"CSE",

    getinfo(){
        console.log(`I am ${this.name.fisrt} ${this.name.second}, study ${this.field}`)
    }
}

const student1 = Object.create(student);
//console.log(student1.name);//رح يطبع اقدار احمد لانه اجت من البروتوتايب ابع student

//console.log(student.name)
//console.log(student1.__proto__);//لانه عامله 
//______________________________________________________________
//method 2 to create obj


const Animal = new Object();

Animal.name="cat";
Animal.age=2;

const Animal2 ={
    sound:"meao"
}

//console.log(Animal.name);


//____________________________________________________________________________

//copy object

const safwat = {...student};
//console.log(safwat);

safwat.name.fisrt="safwat";
safwat.name.second="suliman";
safwat.age=24;
//console.log(safwat.getinfo());

//___________________assign copy properity of obj to another obj

Object.assign(Animal2,Animal)

//console.log(Animal2)

//____________________delete keyowrd

delete Animal2.age
//console.log(Animal2)

//_____________________________________freeze method no modification 

Object.freeze(Animal2)

delete Animal2.sound
//console.log(Animal2)

//______________________________________________________how to loop in

for (const property in safwat){
    if(typeof safwat[property] == "function")
        safwat[property]();
    
    
  // console.log(property,":",safwat[property])
    }



//________________________________________________________________________

//const properity = "name"
//ازا شلت البراكيت رح يطبع انديفايند
//console.log(safwat[properity])
//_________________________________________congigrations

Object.defineProperty(safwat,"property",{
    value:"problem solver",
    writable:true,
    enumerable:true,
    configurable:true,//اغير الفاليو او احزفها 
})
safwat.property="smart"
//console.log(safwat.property)


//function constructot

function University(name,city,numberofstudents,numberofdepartment){
    this.name=name;
    this.city=city;
    this.numberofdepartment=numberofdepartment;
    this.numberofstudents=numberofstudents;
}

const khadoree= new University ("khadori","Tulkarem",1000,10)
//console.log(khadoree.toString())

//methods:
//console.log(Object.getOwnPropertyDescriptor(safwat));
//console.log(Object.getOwnPropertyNames(safwat));
//بترجع اسماء البربرتي الي الenurmanble = true


//console.log(Object.keys(safwat));
//بطبع اري مجموعه من الاري كل اري فيها اسم البروبرتي والفاليو
//console.log(Object.entries(safwat));

//_________________________________________________________________________________________________________

function Car(brand,color,id){
    this.brand=brand;
    this.color=color;
    this.id=id;
}



Car.prototype.rating = 3000;
const car1= new Car("BNW","BLACK",1);
const car2= new Car("PORSCHE","RED",2);
//console.log(car1.CarInfo())
//
//car1.rating = 1000;
//console.log(car1);
//فنكشن اساسها هو اوبجكت  والاوبجكت التاني هو بروتوتايب ممسن استعدي الفنكشن عن طريق الفنكشن مود
//printer()
//الطريقه التانيه هي الconstructor mode --> new user()
//prototype chain ? 

//console.log(University.prototype)

//كيف بضيف خاصيه الrating على جميع الinstance object ?

car1.rating = 1000;
console.log(car1);
console.log(car2.rating);









