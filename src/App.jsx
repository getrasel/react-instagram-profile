import { Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./component/Home";
import Token from "./component/contextapi/Token";

function App() {
  return (
    <>
      <Token>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Token>
    </>
  );
}

export default App;
