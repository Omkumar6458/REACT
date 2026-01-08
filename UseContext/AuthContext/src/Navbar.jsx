

import { useContext } from "react";
import AuthContext from "./AuthContext";

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext); // GET VALUE FROM IT 

  return (
    <div>
      <h2>My App</h2>
      {user && (
        <button onClick={() => setUser(null)}>
          Logout
        </button>
      )}
    </div>
  );
}
