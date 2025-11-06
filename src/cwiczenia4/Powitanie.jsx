import React, {useEffect, useState} from 'react';

const Powitanie = () => {

    const [tekst, setTekst] = useState("");
    useEffect(() => {

        console.log("Komponent został wyrenderowany");

    });

    return (
        <div>
            <h2>Powitanie {tekst}</h2>
            <button onClick={()=>setTekst("HELLO")}>Hello</button>

        </div>
    );
};

export default Powitanie;