

import { createContext,useContext } from "react";

const UserContext = createContext(); // userCOntext ke naam pr createcontext 1: >context variable>
// HERE CREATEING CONTEXT 



function App() {

      const user ="om";  //  avlue assign 
  return (
     <>
     <UserContext.Provider value ={user}>  

    <Parent />

     </UserContext.Provider>

     
     </>

  )
}

{/*
function Parent()
{
 const userName = "Om";
 return <Child name ={userName} />
}


function Child({name})
{
  return <GrandChild name1 = {name} />
}

function GrandChild({name1})
{
 return <h3> My name is : {name1}</h3>
}
*/}


function Parent()
{
  return <Child />
}

function Child()
{
  const userChild = useContext(UserContext) // 3. CONSUMING CONTEXT

  return  <h3>my name is {userChild} </h3>
}






// 1. CREATE THE CONTEXT 2. PROVIDING CONTEXT 3. CONDUCTING CONTEXT 













export default App
