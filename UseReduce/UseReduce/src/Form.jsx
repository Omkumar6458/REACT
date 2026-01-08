
import { useReducer } from "react";

function Form(){

  const[formData , dispatch] = useReducer(reducer, { // initilally  : formData ke andar key ka value assign hoga : reducer as f(x) and 
    username :"", // similar to usestate : initially assign some value to it 
    email :""
  }) // DISPATCH REDUCER KO SEND KREGA 



  function handleChange(e){ // what ever i write in form : value change in key that is in formData 
    dispatch({ // call dispatch function 
        name : e.target.name, // each field like name and email have own : name and value so, what i write in either in email or in name : is get to formdata exact into it.
        value: e.target.value 
    })
  }

  function reducer( state, action) // state ke andar old vale and action se decide hoga next kya krna hai 
  {
    return {
        ...state,
        [action.name] : action.value

    }
       
  }








  return(
    <form>
         <input type ="text" name ="username" placeholder="user name" value ={formData.username} 
         onChange={handleChange}
         />
                 <input type ="text" name ="email" placeholder="email" value ={formData.email}
                       onChange={handleChange}
                 />

                 <p>
                    {formData.username} ||{formData.email}
                 </p>
    </form>
  )

}

export default Form;


{
    /*
    formData → current state object

dispatch → function to send updates

reducer → function that decides how state changes

{ username:"", email:"" } → initial state

    */
}