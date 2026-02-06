import { useState, useEffect} from "react";

///Custom hooks by me///

function useBrain(){
const [color,setcolor]=useState("linear-gradient(100deg, #575656, #062e3f)");
const [time,setTime]=useState(new Date());
const [val,setVal]=useState("");
const [list,setList]=useState([]);
const [deletingId, setDeletingId] = useState(null);

useEffect(()=>{
    document.body.style.background=color;
},[color]);

useEffect(()=>{
   const interval= setInterval(()=>{
        setTime(new Date());
    },1000)

    return()=> clearInterval(interval);
  },[])



function Valid(val){
    if(val!==""){
        const newtemp={
            id:Date.now(),
            Content:val
        };

        setList(prev=>[...prev,newtemp]);
        setVal("");
    }
    else alert("WRite before to add in To-do list....");
}


function RemoveContent(id){
   setDeletingId(id);

   setTimeout(() => {
      setList(prev => prev.filter(l => l.id !== id));
      setDeletingId(null);
   }, 400); 
}


const min=(time.getMinutes());
let hour=Math.floor(time.getHours());
let str=time.getHours();
str=str>=12? "PM":"AM";
hour=hour%12;
hour = hour ? hour : 12;
const second=time.getSeconds();
const month=time.getMonth()+1;
const year=time.getFullYear();
const day=time.getDay()+1;
return{setcolor,color,min,str,hour,second,month,year,day,val,setVal,Valid,list,RemoveContent};
}

export default useBrain;