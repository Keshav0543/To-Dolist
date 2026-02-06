import React from "react";
import ReactDOM from "react-dom/client";
import Design from "./src/front.jsx";
import Container from "./src/container.jsx";
import useBrain from "./src/logic.jsx";

function App(){
    const brain=useBrain();
    return(
        <>
        <Design brain={brain}/>
        <Container  brain={brain}/>
        </>
    )
}

const root=document.getElementById("root");
const main=ReactDOM.createRoot(root);
main.render(<App/>);