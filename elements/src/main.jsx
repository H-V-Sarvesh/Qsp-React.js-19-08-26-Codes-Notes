import React from "react";
import ReactDom from "react-dom/client";

// let reactElement = React.createElement("h1",{},"My First Header");
// let reactAnchor = React.createElement("a",{},"My First Anchor Tag")
// let mySpan = React.createElement("span",{},"My Span Tag inside React.js")
// let myInput = React.createElement("input",{placeholder:"enter the userName",type:"password"})
// ReactDom.createRoot(document.getElementById("root")).render(myInput)

// let myH1 = <H1>This is my Heading 1</H1>
// let myH1 = <div><h1 onClick="">This is my Heading 1</h1><h1>Hello World</h1><h2>JSX must return only one element</h2><br/><hr /><label htmlFor="" className="">Enter the Input:</label><input type="text" /></div>
// ReactDom.createRoot(document.getElementById("root")).render(myH1);

let myForm = <section><form action=""><fieldset><legend>Application</legend><label htmlFor="user">Username:</label><input type="text"id="user" /><label htmlFor="">Password:</label><input type="password" /><button type="submit">Submit</button></fieldset></form></section>

ReactDom.createRoot(document.getElementById("root")).render(myForm);







