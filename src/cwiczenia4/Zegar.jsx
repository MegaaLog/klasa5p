import React, {useEffect, useState} from 'react';

const Zegar = () => {
    const [czas, setCzas] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => {
            setCzas(new Date().toLocaleTimeString());
            console.log('Zegar został uruchomiony');
        })
    }, []);

    return (
        <div>
            <h2>Aktualny czas: {czas}</h2>
        </div>
    );
};

export default Zegar;