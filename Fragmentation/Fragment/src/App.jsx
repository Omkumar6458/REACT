


function App() {

  let foodItem =["dal","bhaat","choka","chatni"];
  return (
    <>
      <p>FOOD ITEMaaS </p>
  <ul>

    {foodItem.map( (item) => {

      <li > {item}</li>
    })}
  </ul>
      
    </>
  );
}

export default App;
