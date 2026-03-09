import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./component/Dashboard";
import Report from "./component/Report";


function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<Report />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;