import { useContext } from "react";
import ThemeContext from "./ThemeContext";

export default function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }
      style={{
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#e70f0f" : "#44ee10",
        padding: "10px",
        cursor: "pointer",
      }}
    >
      Current Theme : {theme}
    </button>
  );
}
