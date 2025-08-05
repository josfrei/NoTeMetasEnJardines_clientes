import React from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom"

//usestate para guardar datos en variables
// useefect para disparar al principio y cada vez que una de las variables que estamos tocando se modifiquen
//useparams para pasar parámetros
//usenavigate para cambiar de páginas

/**
 * Aquí aparecen los clientes individuales.
 */

const Cliente = (datos) => {
    const navega = useNavigate()

    const irAFormularioClienteEditar = (datoId) => {
        navega("/formularioClienteEditar/" + datoId)
    }

    const borrarCliente = async (datoId) => {
        //confirmamos si quiere borrar
        const confirmar = window.confirm("¿Quieres eliminar este cliente...?")
        if (confirmar) {
            try {
                await axios.delete("*************:6170/clientes/" + datoId)
                location.reload()
            } catch (error) {
                console.error("Error al borrar el cliente: ", error)
            }
        }
    }

    // lleva a la página de las opciones de la pregunta
    const irAJardines = (id) => {
        navega("/clientejardin/" + id)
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
                                <th>Nombre</th>
                                <th>Apellidos</th>
                                <th>DNI</th>
                                <th>Teléfono</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ width: "100px" }}>{datos.idCliente}</td>
                                <td style={{ width: "100px" }}>{datos.nombre}</td>
                                <td style={{ width: "100px" }}>{datos.apellidos}</td>
                                <td style={{ width: "100px" }}>{datos.dni}</td>
                                <td style={{ width: "100px" }}>{datos.telefono}</td>
                                <td style={{ width: "100px" }}>
                                    <button
                                        onClick={() => irAFormularioClienteEditar(datos.idCliente)}
                                        style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px" }}
                                        className="btn btn-outline-info">
                                        Editar
                                    </button>
                                </td>
                                <td style={{ width: "100px" }}>
                                    <button
                                        onClick={() => borrarCliente(datos.idCliente)}
                                        style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px", margin: "10px" }}
                                        className="btn btn-outline-danger">
                                        Borrar
                                    </button>
                                </td>
                                <td style={{ width: "100px" }}>
                                    <button onClick={irAJardines(datos.idCliente)}  style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px", margin: "10px" }} className="btn btn-outline-success">Ver sus jardines</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                </div>
            </div>
            <hr />

        </>)
}

export default Cliente