import React, { useEffect, useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
import Jardin from "./jardin"

/**
 * Aquí aparecen los jardines, se importan los jardines de manera individual.
 */

const Jardines = () => {
    const navega = useNavigate()
    const [jardines, setJardines] = useState([])
    const id = 3

    useEffect(() => {
        const buscaJardines = async () => {
            try {
                const resultado = await axios.get("*************:6170/clientejardin/" + id)
                console.log(resultado.data)
                setJardines(resultado.data)
            } catch (error) {
                console.log(error)
            }
        }
        buscaJardines()
    }, []);

    //lleva a la página de añadir jardines
    const anadeJardin = () => {
        //creamos la nueva ruta en app.jsx
        navega("/formularioJardin/" + id)
    }
    const volverMenu = () => {
        navega("/menu")
    }

    return (
        <>
            <hr /><hr />
            <div>
                <h2>JARDINES</h2>
            </div>
            <hr /><hr /><br />
            {jardines.map((jardin) => {
                return (
                    <Jardin
                        idJardin={jardin.idJardines}
                        nombre={jardin.jardin}
                        direccion={jardin.direccion}
                        metrosCuadrados = {jardin.metrosCuadrados}
                        key={jardin.idJardines}></Jardin>
                )
            })}
            <button onClick={anadeJardin} name="anadeJardin" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-success">Añadir un jardín</button>
            <br />
            <button onClick={volverMenu} name="irAInicio" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-primary">MENÚ PRINCIPAL</button>

        </>
    )
}

export default Jardines