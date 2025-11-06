import React, {useEffect} from 'react';

const PierwszeRysowanie = () => {

    useEffect(() => {
        console.log("Komponent został uruchomiony tylko raz!");
    }, []);

    return (
        <div>
            <h2>Pierwsze rysowanie</h2>
        </div>
    );
};

export default PierwszeRysowanie;