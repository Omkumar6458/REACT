import { useState } from "react";
import ThemeContext from "./ThemeContext";
import ToolBar from "./ToolBar";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <ToolBar />
    </ThemeContext.Provider>
  );
}

export default App;
