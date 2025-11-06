import React, {useEffect, useState} from 'react';

const Klik = () => {

    const [ilosc, setIlosc] = useState(0);
    useEffect(() => {
        console.log(`Efekt został uruchomiony. Kliknięto ${ilosc} razy.`)
    }, [ilosc]);

    return (
        <div>

            <h2>Klikacz</h2>
            <h3>Kliknięto {ilosc} razy</h3>
            <button onClick={()=>setIlosc(prev => prev + 1)}>Zwiększ</button>

        </div>
    );
};

export default Klik;