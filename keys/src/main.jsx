import React from "react";
import { createRoot } from "react-dom/client";

let a = 10;
let arr = [10, 20, 30];

function abc() {
  return "hello react";
}

ReactDom.createRoot(document.getElementById("root")).render(
  <>
    <h1>{a}</h1>
    <h1>{a % 2 == 0 ? "even" : "odd"}</h1>
    <div>
      {arr.map((e, i, arr) => {
        return <h1>{a * 10}</h1>;
      })}
    </div>

    <div>(function (){
      return "I am form life";
      })</div>

      <input type="text" name="" id="" />
  </>
);
