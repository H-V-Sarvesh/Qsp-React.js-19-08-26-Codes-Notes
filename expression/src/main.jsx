import React from "react";
import ReactDom from "react-dom/client";

let a = 10;
let ipl=["csk","mi","kkr"]

ReactDom.createRoot(document.getElementById("root")).render(
  <>
    <h1>i am header 1</h1>
    <h2>i am header 1</h2>
    <h3>i am header 1</h3>
    <>${a}</> {/* // expression container */}
    {/* can contain only ternary operator */}
    <>{a % 2 == 0 ? "even" : "odd"}</>
    <h1>{12345}</h1>
    <div>
      {ipl.map((e,i,arr)=>{
        return <h1>{e}</h1>
      })}
    </div>
  </>
);


/* eithier Number, Array or String */
