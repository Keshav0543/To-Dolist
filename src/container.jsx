
function Container({brain}){
const {color}=brain;
const {min,str,hour,second,month,year,day,val,setVal,Valid,list}=brain;

    return(
        <>
        <div className="title">
            <h1 className="typing" style={{color:color==="white" ? "black":"white"}}>Just do it.</h1>
        </div>
        
        <div className="box-wrap">
            <input type="text" placeholder="Add a Task" value={val} onChange={(e)=>setVal(e.target.value)}></input>
            <button onClick={()=>Valid(val)}>I Got This</button>
        </div>

        <div className="Date-Time-info">
            <p style={{color:color==="white"?"black":"white"}}>{month+"/"+day+"/"+year+", "}</p>
            <p style={{color:color==="white"?"black":"white"}}>{" "+hour+":"+min+":"+second+" "+str}</p>
        </div>

        <div className="Main-section">
            {list?.map((l) => (
                <div className="todo-item" key={l.id}><p style={{color: color==="white"? "black":"white"}}>{l.Content}</p></div>
         ))}
        </div>
        </>
    )
}

export default Container;