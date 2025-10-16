import { useState } from 'react'
import './App.css'
import Doboz2 from './Doboz2'

function App() {
  return (
    <>
      <div>
        Dobozok App v.2.0
        <Doboz kiindulo={1} hatterSzin="blue" />
        <Doboz kiindulo={5} hatterSzin="brown" />
        <Doboz2 kiindulo={2} hatterSzin="red"/>
        <Doboz2 kiindulo={4} hatterSzin="green"/>
      </div>
    </>
  )
}

function Doboz(props) {
  const [szamlalo, setSzamlalo] = useState(props.kiindulo)
return(
    <div
    style={{
        width: "150px",
        height: "150px",
        backgroundColor: props.hatterSzin
    }}
    className="p-2 m-5 rounded"
    >
        <h1>{szamlalo}</h1>
        <button className="btn btn-success"
        onClick={() => {
        setSzamlalo(szamlalo + 1)
    }}> + </button>
        <button className="btn btn-danger"
        onClick={() => {
        setSzamlalo(szamlalo -1)
    }}> - </button>
    </div>
);
}

export default App
