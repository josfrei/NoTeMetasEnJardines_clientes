import React, { useEffect, useState, useContext } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import UsuarioContext from "../context";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

/**
 * Aquí aparecen los jardines individuales. Se le da el formato.
 */

const DatosSensor = (datos) => {
    const navega = useNavigate()
    const [datosSensor, setDatos] = useState({});
    const { idClienteContext } = useContext(UsuarioContext);
    const [horaDeActualizacion, setHoraDeActualizacion] = useState("");
    const [datosHistoricos, setDatosHistoricos] = useState([]);

    useEffect(() => {

        cargarDatos()
        cargarHistorico();

        const intervalo = setInterval(() => {
            cargarDatos();
        }, 30000);

        // Limpia intervalo cuando el componente se desmonte
        return () => clearInterval(intervalo);

    }, []);

    const irMisJardines = () => {
        navega("/jardines/" + idClienteContext)
        console.log("Navegando a jardines")

    }

    const cargarDatos = async () => {
        try {
            const resultado = await axios.get("*************:6175/datos");
            console.log("Datos recibidos:", resultado.data); 
            setDatos(resultado.data.data); 

            const ahora = new Date();
            const hora = ahora.toLocaleTimeString(); 
            setHoraDeActualizacion(hora);
        } catch (error) {
            console.log("Error al cargar datos:", error);
        }
    };

    const cargarHistorico = async () => {
        try {
            const resultado = await axios.get("*************:6170/historico");
            console.log("Datos históricos recibidos:", resultado.data);
            if (Array.isArray(resultado.data.data)) {
                setDatosHistoricos(resultado.data.data);
            } else {
                console.error("Formato de datos incorrecto:", resultado.data);
            }
        } catch (error) {
            console.log("Error al cargar datos históricos:", error);
        }
    };


    const traducirNivelAgua = (agua) => {
        if (!agua || isNaN(agua)) return "Error: dato no válido";

        const aguaInt = parseInt(agua, 10);
        if (aguaInt > 600) return "Nivel de agua elevado";
        if (aguaInt >= 200 && aguaInt <= 600) return "Nivel de agua correcto";
        return "Nivel de agua bajo";
    };

    return (
        <>
            <hr /><hr />
            <div>
                <h2>SENSORES</h2>
            </div>
            <hr /><hr /><br />
            <button onClick={irMisJardines} name="jardines" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginRight: "20px", marginTop: "10px" }} class="btn btn-outline-success">VOLVER A MIS JARDINES</button>

            <br />

            <br />
            {/* Tabla datos actual */}
            <div id="tablaDatos">
                <p><strong>Última actualización:</strong> {horaDeActualizacion}<button onClick={cargarDatos} name="recargar" style={{ fontSize: "12px", borderRadius: "55px", width: "25px", height: "25px", padding: "1px", marginLeft: "20px" }} class="btn btn-info">⭮</button></p>

                <table style={{ border: "inset" }}>
                    <thead>
                        <tr>
                            <th>HUMEDAD</th>
                            <th>TEMPERATURA</th>
                            <th>CALOR</th>
                            <th>AGUA</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{ width: "100px" }}>{datosSensor.humedad ?? "Cargando..."}</td>
                            <td style={{ width: "100px" }}>{datosSensor.temperatura ?? "Cargando..."}</td>
                            <td style={{ width: "100px" }}>{datosSensor.calor ?? "Cargando..."}</td>
                            <td style={{ width: "200px" }}>{datosSensor.agua ? traducirNivelAgua(datosSensor.agua) : "Cargando..."}</td>
                        </tr>
                    </tbody>
                </table>

            </div>

            <br /><br />
            {/* Gráfico */}
            <div id="parteInf" style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px', fontFamily: 'Arial' }}>
                <div>
                    <h1>Gráficos últimos 3 días</h1>
                </div>
                <div>
                    <h3>Humedad (%)</h3>
                </div>

                <div id="graficoHumedad" style={{ width: '100%', height: '400px', marginTop: '20px', background: 'white' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={datosHistoricos} >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="hora" tickFormatter={(hora) => hora.substring(0, 5)} />
                            <YAxis domain={[220, 'auto']} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="humedad" stroke="#8884d8" name="Humedad" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h3>Temperatura (°C)</h3>
                </div>

                <div id="graficoTemperatura" style={{ width: '100%', height: '400px', marginTop: '20px', background: 'white' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={datosHistoricos} >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="hora" tickFormatter={(hora) => hora.substring(0, 5)} />
                            <YAxis domain={[220, 'auto']} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="temperatura" stroke="#82ca9d" name="Temperatura" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h3>Calor (°C)</h3>
                </div>

                <div id="graficoCalor" style={{ width: '100%', height: '400px', marginTop: '20px', background: 'white' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={datosHistoricos} >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="hora" tickFormatter={(hora) => hora.substring(0, 5)} />
                            <YAxis domain={[220, 'auto']} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="calor" stroke="#d88484" name="Calor" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div>
                    <h3>Nivel de agua (%)</h3>
                </div>

                <div id="graficoAgua" style={{ width: '100%', height: '400px', marginTop: '20px', background: 'white' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={datosHistoricos} >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="hora" tickFormatter={(hora) => hora.substring(0, 5)} />
                            <YAxis domain={[220, 'auto']} />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="agua" stroke="#84d8d8" name="Nivel de agua" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    )
}

export default DatosSensor