export default function Register() {
  return  <div>
      <h2>Create an Account</h2>

      <form action="">
        <label htmlFor="name">First Name: </label>
        <input type="text" id="name"></input>

        <label htmlFor="email">Email: </label>
        <input type="email" name="email"></input>

        <label htmlForm="password">Password: </label>
        <input type="password" name="password" id="password"></input>

        <button type="submit">Submit</button>
      </form>
    </div>
}

