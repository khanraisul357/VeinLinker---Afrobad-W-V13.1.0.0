import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home.jsx";
import Register from "./pages/register.jsx";
import Login from "./pages/login.jsx";

import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
				<Route path="/login" element={<Login />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;