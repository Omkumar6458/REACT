


function Parent()
{
  const userName = "Om kumar"

  return <Child name ={userName} />


}

function Child( { name })
{
   return <GrandChild name1 ={name} />
}

function GrandChild( {name1 })
{
  return <h3> my name is {name1} </h3>
}









function App() {
  
  

  return (
  <>
  
  <Parent />
  </>

  )
}

export default App
