
import { useState } from "react"


function Parent(){
   const[text, setText] = useState("")

return (
  <>
 <div>
    <InputBox onUpdate={setText} />
    {/*   <h3> Typed : {text}</h3>  here, i want to reflect data to display */  }
    
   <Display value = {text} /> 
   
    {/* Parent is sending its text data to Display and naming it value inside Display*/ }

 </div>
</>
   )
}


function InputBox({onUpdate})
{
  return <input type ="text" onChange={ (e) =>  onUpdate(e.target.value)} />
}

{/*child component value set kr ke de rha hai parent ko  */}


function Display({value})
{
  return <h2>DISPLAY IN DISPLAY :  {value} </h2> 
  {/* { value } is props destructuring It extracts value from props*/}
}





function App() {
return(
<>
<Parent />

</>

)
  
}

export default App
