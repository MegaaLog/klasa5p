import React from 'react';
import {BrowserRouter, Routes, Route, Link, useNavigate, useParams} from "react-router-dom";

function Home() {
    return <h2>Strona głowna</h2>
}
function Contact(){
    const navigate = useNavigate()
    const kliknij = () => {
        navigate('/about');

    }
    return(
        <>
            <h2>Kontakt</h2>
            <button onClick={kliknij}>Przejdź do strony o nas</button>
        </>
        )
}

function About(){
    return <h2>O nas</h2>
}

function NotFound(){
    return <h2>404 - strona nie istnieje</h2>
}

function Page(){
    const {id} = useParams();
    return(
        <h3>
            Użytkownik nr: {id}
        </h3>
    )
}
const ReactRouter = () => {
    return (
        <BrowserRouter>
            <ul>
                <li><Link to="/">Strona główna</Link></li>
                <li><Link to="/contact">Kontakt</Link></li>
                <li><Link to="/about">O nas</Link></li>
                <li><Link to="/user/1">Użytkownik 1</Link></li>
                <li><Link to="/user/2">Użytkownik 2</Link></li>
            </ul>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/notfound" element={<NotFound />} />
                <Route path="/user/:id" element={<Page />} />
            </Routes>
        </BrowserRouter>
    );
};

export default ReactRouter;