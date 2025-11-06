import React from 'react';

const Greetings = (props) => {
    return (
        <div>
            <h3>Elo, {props.imie} - {props.wiek} lat</h3>
        </div>
    );
};

export default Greetings;