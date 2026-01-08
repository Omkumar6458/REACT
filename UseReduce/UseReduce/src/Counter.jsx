import { useReducer } from "react";

function Counter()
{


    function reducer(state, action) // HERE REDUCER IS GET CALLED 
    {
        switch(action.type)
        {
          case "increment": // EACH NAME AND RETURN NEW VALUE OF IT 
            return {count : state.count +1 } // it accept old value and give new value 

          case "decrement":
             return {count : state.count -1 }

          case "reset":
             return {count : state.count = 0}

          default:
            return state;

        }
    
    }



 const[state, dispatch] = useReducer(reducer, {count : 0}) // 2 here we can put : either obj or arry : now here i put obj with key : count and value 0 

    return (
        <div>
            <h2> Count : {state.count} </h2>
                  <button onClick ={ () => dispatch( { type : "increment"})}>+</button> 
                  <button onClick ={ () => dispatch( { type : "decrement"})}>-</button>
                  <button onClick ={ () => dispatch( { type : "reset"})}>RESET</button>
                  {/* HERE DISPATCH FUCNTION KE ANDAR MULTIPLE TYPE CREATED HO RHa HAI */}
        </div>
    )

}
export default Counter;

// reducer function ke andar sara kaam hoga 
