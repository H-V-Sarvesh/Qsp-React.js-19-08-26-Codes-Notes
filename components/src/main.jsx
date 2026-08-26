import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./header";
import Register from "./register"
import Login from "./login"
/* component name should be in title case */



createRoot(document.getElementById("root")).render(<div>

<Header></Header> {/* Component call */}
{/* <header></header> sematic tag */}
{/* <Form></Form> */}
<Register></Register>
<Login></Login>

</div>)



/* component name is to be title case */
/* default return type of all the function is "undefined" */
/* return type of component inside jsx is jsx otherwise it will be treated as function and not as component */

// function Header(){
  //   return <nav>
  //     <ul>
  //       <li><a href="">Home</a></li>
  //       <li><a href="">Service</a></li>
  //       <li><a href="">Layout</a></li>
  //     </ul>
  //   </nav>
  // }
  
  
  // function Form(){
  //   return <form>
  //     <fieldset>
  //       <legend>Application Form</legend>
  //       <label htmlFor="name">Name: </label>
  //       <input type="text" name="name" id="name" />
  //       <br />
  //       <label htmlFor="age" htmlMin="18" htmlMax="25">Age: </label>
  //       <input type="number" name="age" id="age" />
  //       <br />
  //       <label htmlFor="" id="">Gender</label>
  //       <br />
  //       <input type="radio" name="gender" id="" />Male
  //       <input type="radio" name="gender" id="" />Female
  //       <input type="radio" name="gender" id="" />Other
  //     </fieldset>
  //   </form>
  // }