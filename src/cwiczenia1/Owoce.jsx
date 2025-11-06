import React from 'react';

const Owoce = () => {
    const fruits = ["jajko", "pomidor", "mleko sojowe"]
    return(
        <ul>
            {
                fruits.map((fruit, index) => <li key={index}>{owoc}</li>)
            }
        </ul>
    );
};

export default Owoce;