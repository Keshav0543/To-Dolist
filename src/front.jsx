import { useState } from "react";
import { useEffect } from "react";


function Design({brain}){
const {setcolor}=brain;
    return(
        <>
        {/* header section  */}
        <div className="nav-bar">
            <button id="white" onClick={()=>setcolor("white")}></button>
            <button id="black" onClick={()=>setcolor("black")}></button>
            <button id="mix-grey" onClick={()=>setcolor("linear-gradient(100deg, #575656, #062e3f)")}></button>
        </div>
        </>
    )
}

export default Design;