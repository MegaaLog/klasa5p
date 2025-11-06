import React from 'react';
import { users } from '../data.js';
const Cwiczenia2 = () => {
    const imiona = users.map(user => user.name)
    const ilosczZarobkow = users.map(user => user.salary)
        .reduce((acc, salary) => acc + salary);
    return (
        <div>
            <ol>
            {
                users.filter(user => user.salary >  5000 && user.age > 30 && user.name.startsWith("M"))
                    .map(user =>
                        <li key={user.id} style={{ color: user.salary > 6500 ? "green" : "red"}}>{user.name} {user.salary} {user.age}   </li>)
            }
            </ol>
            <h3>Zarobki wszystkich pracowników to: {ilosczZarobkow}</h3>
        </div>

    );
};

export default Cwiczenia2;