

import { useContext } from "react";
import AuthContext from "./AuthContext";

export default function Login() {
  const { user, setUser } = useContext(AuthContext); // SEND TO HERE 

  function handleLogin() {
    // simulate login
    setUser({ name: "Om", role: "Admin" });
  }

  if (user) { // IF USER PRESENT 
    return <p>Already logged in</p>;
  }

  return <button onClick={handleLogin}>Login</button>;
}
