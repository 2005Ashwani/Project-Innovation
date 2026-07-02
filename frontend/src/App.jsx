import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Detail from "./Pages/Details/Detail";
import Category from "./Pages/category";
import { LoadFacebookSDK } from "./utils/facebookSDK";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    LoadFacebookSDK();
  }, []);

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/productdetails" element={<Detail />} />
        <Route path="/category" element={<Category />} />
      </Routes>
    </div>
  );
}

export default App;
