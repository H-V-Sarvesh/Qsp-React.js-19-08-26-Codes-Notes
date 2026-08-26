import {Component} from "react";
// import {createRoot} from "react-dom/client"

export default class Login extends Component{
  render(){
    return <form action="">
      <br /><br /><label htmlFor="email">email</label><br />
      <input type="text" name="" id="email" placeholder="Enter the email" /><br />
      <label htmlFor="password">Password</label><br />
      <input type="password" name="" id="password" placeholder="Enter the password" /><br />
      <button type="submit">Login</button><br />
    </form>
  }
}