import React from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom"


/**
 * Aquí aparecen los jardines individuales. Se le da el formato.
 */

const Jardin = (datos) => {
    const navega = useNavigate()

    const irAJardinEditar = (datoId) => {
        //console.log("estoy en jardin, y el id para editar es: "+ datoId)
        navega("/editarJardin/" + datoId)
    }

    const borrarJardin = async (datoId) => {
        //confirmamos si quiere borrar
        const confirmar = window.confirm("¿Quieres eliminar este jardin...?")
        if (confirmar) {
            try {
                await axios.delete("*************:6170/jardin/" + datoId)
                location.reload()
            } catch (error) {
                console.error("Error al borrar el jardín: ", error)
            }
        }
    }
    const verDatosActualizados = async (datoId) => {
        //console.log("Ver datos")
        navega("/datosSensor" )
    }


    return (
        <>
            <br />
            <div>
                <div id="tablaClientes">
                    <table style={{ border: "inset" }}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Jardín</th>
                                <th>Dirección</th>
                                <th>m²</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ width: "100px" }}>{datos.idJardin}</td>
                                <td style={{ width: "100px" }}>{datos.nombre}</td>
                                <td style={{ width: "100px" }}>{datos.direccion}</td>
                                <td style={{ width: "100px" }}>{datos.metrosCuadrados}</td>
                                <td style={{ width: "100px" }}>
                                    <button
                                        onClick={() => irAJardinEditar(datos.idJardin)}
                                        style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px" }}
                                        className="btn btn-outline-info">
                                        Editar
                                    </button>
                                </td>
                                <td style={{ width: "100px" }}>
                                    <button
                                        onClick={() => borrarJardin(datos.idJardin)}
                                        style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px", margin: "10px" }}
                                        className="btn btn-outline-danger">
                                        Borrar
                                    </button>
                                </td>
                                <td style={{ width: "100px" }}>
                                    <button
                                        onClick={() => verDatosActualizados()}
                                        style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px", margin: "10px" }}
                                        className="btn btn-outline-success">
                                        Ver sensores
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                </div>
            </div>
            <hr />

        </>)
}

export default Jardin