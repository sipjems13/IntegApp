import { useState } from "react";

export default function NameCard({ nameData }) {
    const divStyle = { border: 'solid black 1px', padding: '5px', width: '150px', marginBottom: '10px' };
    const [count, setCount] = useState(0);

    return (
        <div style={divStyle}>
            <p>{nameData.studentName}</p>
            <p>{nameData.course}</p>
            <p>{nameData.year}</p>
            <button onClick={() => setCount(count + 1)}>{count}</button>
        </div>
    );
}
