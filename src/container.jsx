function Container({ brain }) {

const { 
  color,
  min, str, hour, second,
  month, year, day,
  val, setVal, Valid,
  list, RemoveContent,
  deletingId
} = brain;

return (
  <>
    <div className="title">
      <h1 
        className="typing" 
        style={{ color: color === "white" ? "black" : "white" }}
      >
        Just do it.
      </h1>
    </div>
        
    <div className="box-wrap">
      <input 
        type="text" 
        placeholder="Add a Task" 
        value={val} 
        onChange={(e) => setVal(e.target.value)} 
      />
      <button onClick={() => Valid(val)}>
        I Got This
      </button>
    </div>

    <div className="Date-Time-info">
      <p style={{ color: color === "white" ? "black" : "white" }}>
        {month + "/" + day + "/" + year + ", "}
      </p>
      <p style={{ color: color === "white" ? "black" : "white" }}>
        {" " + hour + ":" + min + ":" + second + " " + str}
      </p>
    </div>

    <div className="Main-section">
      {list?.map((l) => (
        <div
          key={l.id}
          className={`todo-item ${deletingId === l.id ? "deleting" : ""}`}
        >
          <p
            style={{
              color: color === "white" ? "black" : "white",
              backgroundColor: color === "white" ? "white" : "#222"
            }}
          >
            {l.Content}
          </p>

          <button
            style={{
              color: color === "white" ? "black" : "white",
              backgroundColor: color === "white" ? "white" : "#222"
            }}
            onClick={() => RemoveContent(l.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </>
);
}

export default Container;
