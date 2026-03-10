
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Web1 from "./Web1";
import Web2 from "./Web2";
import Web3 from "./Web3";
import Home from "./Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/web1" element={<Web1 />} />
        <Route path="/web2" element={<Web2 />} />
        <Route path="/web3" element={<Web3 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
