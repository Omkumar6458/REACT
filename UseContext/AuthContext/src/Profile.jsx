
import { useContext } from "react";
import AuthContext from "./AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext); // AUTHCONTEXT KE BAAD 

  if (!user) {
    return <h3>Please login</h3>;
  }

  return (
    <h3>
      Welcome {user.name} ({user.role})
    </h3>
  );
}
