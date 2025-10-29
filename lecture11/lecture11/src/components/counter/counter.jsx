import { useEffect, useState } from "react";

export default function Counter(props){
    const[value,setvalue]=useState(10);
    const[copy,setcopy]=useState(value);
     const[counter,setcounter]=useState(0);
     function hi(){
        console.log("first render");
     }
    const handleadd = ()=>{
        setvalue(prev=>prev+1);
        setcopy(value);
    }
    
    const handleminus = ()=>{
        setvalue(prev=>prev-1);
        console.log(value);
    }
     const handleaddc = ()=>{
        setcounter(prev=>prev+1);
        
    }

    //رح ينعمل render كل ما تتغير قيمه الvalue 
    //hook بشغل فنكشن لما تتغير dependemcy معينه
     //اول مره قيمه الفاليو سواء تغيرت ولا لا رح ينعملها اكيسكيوت
    useEffect(()=>{
        console.log("fisrt Render"),[value]
    })
    //لو عرفته ك function 
    // رح تنطبع  كلما بتتغير قيمه الفاليو و الكاونتر والكوبي
    //hi();
    return(
        <div>
            <div style={{textAlign:"center"}}>
                <h2>value:{value}</h2>
                <h2>copy:{copy}</h2>

            </div>
            <button onClick={handleadd}>Add</button>
             <button onClick={handleminus}>Sub</button>
             <h2>{counter}</h2>
             <button onClick={handleaddc}>Counter2</button>
             {
                props.children
             }
        </div>
    );
}