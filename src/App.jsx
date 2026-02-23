import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from './Components/Login'
import List from './Components/List'
import Details from "./Components/Details";
import Photo from "./Components/Photo";
import PhotoResult from "./Components/PhotoResult";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/list" element={<List />} />
        <Route path="/details" element={<Details />} />
        <Route path="/photo" element={<Photo />} />
        <Route path="/photo-result" element={<PhotoResult />} />
      </Routes>
    </Router>
  )
}

export default App
