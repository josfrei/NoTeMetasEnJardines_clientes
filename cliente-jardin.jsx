import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ClienteJardin = (datos) => {
    const navega = useNavigate()

    const irAJardinEditar = (datoId) => {
        navega("/opcionesEditar/" + datoId)
    }

    const borraJardin = async (datoId) => {

        //confirmamos si quiere borrar
        const confirmar = window.confirm("¿Quieres eliminar este jardín...?")
        if(confirmar){
            try {
                //await axios.delete("http://localhost:4000/opciones/" + datoId)
                console.log("Eliminado...falta hacer endopoint")
                location.reload()
            } catch (error) {
                console.error("Error al borrar el jardín: " , error)
            }
        }
    }

    return (
        <>
            <br />
            <div>
                <div>{"Id jardín: " + datos.idJardines}</div>
                <div>{"Nombre jardín: " + datos.jardin}</div>
                <div>{"Dirección: " + datos.direccion}</div>
                <div>{"Metros cuadrados: " + datos.metrosCuadrados}</div>
                <div>
                    {/* ponemos '{() =>{ lo que sea que pongamos aquí  }' para que no redirija automáticamente a la siguiente página  } */}
                    <button onClick={() => { irAJardinEditar(datos.idJardines) }} style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px"}} class="btn btn-outline-info">Editar</button>
                    <button onClick={() => { borraJardin(datos.idJardines) }} style={{ fontSize: "14px", borderRadius: "55px", width: "100px", height: "50px", padding: "5px", margin: "10px" }} class="btn btn-outline-danger">Borrar</button>
                </div>
                <hr />

            </div>
        </>
    )

}
export default ClienteJardin