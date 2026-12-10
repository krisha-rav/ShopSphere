import { useState } from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Navbar from "./Components/navbar";
import Home from "./Components/Home";
import Cart from "./Components/Cart";

import "./App.css";

function App() {

    const [search, setSearch] = useState("");

    return (

        <BrowserRouter>

            <Navbar
                search={search}
                setSearch={setSearch}
            />

            <Routes>

                <Route
                    path="/"
                    element={<Home search={search} />}
                />

                <Route
                    path="/cart"
                    element={<Cart />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
