//import { useState } from "react";

import { useReducer } from "react";



function Test() {
//  const [checked1, setChecked] = useState(false);  THIS IS USESTATE 
     const[checked, toggle] = useReducer((checked) => !checked ,false)


  return (
    <div>
      <input
        type="checkbox"
        checked={checked} // here storing check is property of html 
        onChange= {toggle} 
      />
      {checked ? " checked" : " not checked"}
    </div>
  );
}

export default Test;
