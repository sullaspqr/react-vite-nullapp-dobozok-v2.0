import { useState } from 'react'

export function Doboz2(props) {
const [szamlalo, setSzamlalo] = useState(props.kiindulo)
return(
    <div
    style={{
        width: "150px",
        height: "150px",
        backgroundColor: props.hatterSzin
    }}
    className="p-2 m-5 rounded"
    onClick={() => {
        setSzamlalo(szamlalo + 1)
    }}>
        <h1>{szamlalo}</h1>
    </div>
);
}
export default Doboz2;