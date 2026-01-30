import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import HomeRoute from "./routes/HomeRoute";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <HomeRoute />
      </BrowserRouter>
    </>
  );
}

export default App;
