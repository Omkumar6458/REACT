import { createContext } from "react";
import { createElement,useContext } from "react";



const UserContextVar = createContext();




function App() {
   const user = {name :"AS",role:"Admin"} // we created here , now can make and access it from any where 

   return (
    <>
    
      <UserContextVar.Provider value ={user} >

  <Parent />
  <Child />

      </UserContextVar.Provider>
    </>
   )
}

 
function Parent()
{

 const userName = "Om"; // this is directly printed 
 const userName2 = useContext(UserContextVar) // here we can't print obj directly 

 return( 
 <>
 <h2> {userName} || {userName2.name}</h2> 

  

 </>
 )
}


function Child()
{
  return <GrandChild />
}

function GrandChild()
{
  // const {USER, ROLE} = useContext(UserContextVar) // obj destruction  this wrong as User and role capital is not define 
  const {name, role} = useContext(UserContextVar)
  return <h2> My name is {name}  AND ROLE IS {role} </h2>
   
}










export default App
