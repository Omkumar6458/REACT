import { useState } from "react"


function Parent(){
   const[text, setText] = useState("")

return (
  <>
 <div>
    <InputBox onUpdate={setText} />
 <h3> Typed : {text}</h3>

 </div>
</>
   )
}


function InputBox({onUpdate})
{
  return <input type ="text" onChange={ (e) =>  onUpdate(e.target.value)} />
}

{/*child component value set kr ke de rha hai parent ko  */}








function App() {
return(
<>
<Parent />

</>

)
  
}

export default App
