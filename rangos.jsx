import React, { useEffect, useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import { io } from 'socket.io-client';

const CrearSala = () => {
    const navega = useNavigate()
    var nickUsuario = sessionStorage.getItem("nickUsuario");

    const [infoCuestionarios, setInfoCuestionarios] = useState({
        "humedad": 0,
        "temperatura": "",
        "calor": "",
        "agua": "",
        "posicion": ""
    })
    const [humedad, setHumedad] = useState(0);
    const [temperatura, setTemperatura] = useState(0);
    const [calor, setCalor] = useState(0);
    const [agua, setAgua] = useState(0);

    const [grifoAbierto, setGrifoAbierto] = useState(0);


    const aumentar = (setObjeto, objeto) => {
        setObjeto(objeto + 1);
    };

    const disminuir = (setObjeto, objeto) => {
        if (objeto > 0) { 
            setObjeto(objeto - 1);
        }
    };

    useEffect(() => {


    }, [])


    const nivelesGrifo = ["Cerrado", "Bajo", "Medio", "Alto", "Total"]
    const gradosGrifo = [0, 45, 90, 135, 180]

    const aumentarGrifo = () => {
        setGrifoAbierto((prev) => (prev < 180 ? prev + 45 : 180));
    };

    const disminuirGrifo = () => {
        setGrifoAbierto((prev) => (prev > 0 ? prev - 45 : 0));
    };

    const obtenerEtiquetaGrifo = (valor) => {
        const index = gradosGrifo.indexOf(valor);
        return index !== -1 ? nivelesGrifo[index] : "Desconocido";
    };

    const irAIndex = () => {
        navega("/menu")
    }

    return (
        <>
            <hr /><hr />
            <div>
                <h2>MODIFICAR RANGOS</h2>
            </div>
            <hr /><hr /><br />
            <div>
                <input type="text" value="Humedad" readOnly style={{ width: "150px", padding: "5px", marginRight: "20px", textAlign: "center" }}/>
                <button onClick={() => disminuir(setHumedad, humedad)} style={{ backgroundColor:"red", color:"white", width: "50px", padding: "5px", textAlign: "center" }} >-</button>
                <input type="text" name="humedad" placeholder="Humedad" style={{ width: "100px", padding: "5px", marginTop: "20px",  marginRight: "10px", marginLeft: "10px", textAlign: "center" }} value={humedad} onChange={(e) => setHumedad(Number(e.target.value))} />
                <button onClick={() => aumentar(setHumedad, humedad)} style={{ backgroundColor:"green", width: "50px", padding: "5px", textAlign: "center" }}>+</button>
                <br />

                <input type="text" value="Temperatura" readOnly style={{ width: "150px", padding: "5px", marginRight: "20px", textAlign: "center" }}/>
                <button onClick={() => disminuir(setTemperatura, temperatura)} style={{ backgroundColor:"red", color:"white", width: "50px", padding: "5px", textAlign: "center" }}>-</button>
                 <input type="text" name="temperatura" placeholder="Temperatura"style={{ width: "100px", padding: "5px", marginTop: "20px",  marginRight: "10px", marginLeft: "10px", textAlign: "center" }} value={temperatura} onChange={(e) => setTemperatura(Number(e.target.value))} />
                <button onClick={() => aumentar(setTemperatura, temperatura)} style={{ backgroundColor:"green", width: "50px", padding: "5px", textAlign: "center" }}>+</button>

                <br />
                <input type="text" value="Calor" readOnly style={{ width: "150px", padding: "5px", marginRight: "20px", textAlign: "center" }}/>
                <button onClick={() => disminuir(setCalor, calor)} style={{ backgroundColor:"red", color:"white", width: "50px", padding: "5px", textAlign: "center" }}>-</button>
                <input type="text" name="calor" placeholder="Calor" style={{ width: "100px", padding: "5px", marginTop: "20px",  marginRight: "10px", marginLeft: "10px", textAlign: "center" }} value={calor} onChange={(e) => setCalor(Number(e.target.value))} />
                <button onClick={() => aumentar(setCalor, calor)} style={{ backgroundColor:"green", width: "50px", padding: "5px", textAlign: "center" }}>+</button>
                <br />

                <input type="text" value="Agua" readOnly style={{ width: "150px", padding: "5px", marginRight: "20px", textAlign: "center" }}/>
                <button onClick={() => disminuir(setAgua, agua)} style={{ backgroundColor:"red", color:"white", width: "50px", padding: "5px", textAlign: "center" }}>-</button>
                <input type="text" name="agua" placeholder="Agua" style={{ width: "100px", padding: "5px", marginTop: "20px",  marginRight: "10px", marginLeft: "10px", textAlign: "center" }} value={agua} onChange={(e) => setAgua(Number(e.target.value))} />
                <button onClick={() => aumentar(setAgua, agua)} style={{ backgroundColor:"green", width: "50px", padding: "5px", textAlign: "center" }}>+</button>
                <br />

                <input type="text" value="Grifo" readOnly style={{ width: "150px", padding: "5px", marginRight: "20px", textAlign: "center" }}/>
                <button onClick={disminuirGrifo} style={{ backgroundColor:"red", color:"white", width: "50px", padding: "5px", textAlign: "center" }}>-</button>
                <input type="text" name="grifo" placeholder="Grifo" style={{ width: "100px", padding: "5px", marginTop: "20px",  marginRight: "10px", marginLeft: "10px", textAlign: "center" }} value={obtenerEtiquetaGrifo(grifoAbierto)} readOnly />
                <button onClick={aumentarGrifo} style={{ backgroundColor:"green", width: "50px", padding: "5px", textAlign: "center" }}>+</button>
                <br />

            </div>
            <div>

            </div>
            <br />
            <div>
                <button  style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", margin: "10px" }} className="btn btn-outline-success">Aceptar cambios</button>
            </div>
            <div>
                <button onClick={irAIndex} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", margin: "10px" }} className="btn btn-outline-primary">Volver</button>
            </div>

        </>
    )
}
export default CrearSala
