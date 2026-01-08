



import { useState } from "react";
import AuthContext from "./AuthContext";
import Navbar from "./Navbar";
import Login from "./Login";
import Profile from "./Profile";

function App() {
  const [user, setUser] = useState(null); // null = not logged in //initially create 

  return (
    <AuthContext.Provider value={{ user, setUser }}> {/* SEND AS OBJECT TO IT USER : AS DATA AND SETUSE AS F(X)*/}
      <Navbar />
      <Login />
      <Profile />
    </AuthContext.Provider>
  );
}

export default App;
