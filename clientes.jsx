import React, { useEffect, useState } from "react"
import axios from 'axios'
import Cliente from "./cliente"
import { useNavigate } from "react-router-dom"

/**
 * Aquí aparecen los clientes, se importan los clientes de manera individual.
 */

const Clientes = () => {
    const navega = useNavigate()
    const [clientes, setClientes] = useState([])

    useEffect(() => {
        const buscaClientes = async () => {
            try {
                const resultado = await axios.get("*************:6170/clientes")
                console.log(resultado.data)
                setClientes(resultado.data)
            } catch (error) {
                console.log(error)
            }
        }
        buscaClientes()
    }, []);

    //lleva a la página de añadir clientes
    const anadeCliente = () => {
        //creamos la nueva ruta en app.jsx
        navega("/formularioCliente")
    }
    // Redirige al menú principal que está en el otro puerto *** REVISAR SI NO VA ***
    const redirigir = () => {
        window.location.href = "http://localhost:5174/menu";
    }

    return (
        <>
            <hr /><hr />
            <div>
                <h2>CLIENTES</h2>
            </div>
            <hr /><hr /><br />
            {clientes.map((cliente) => {
                return (
                    <Cliente
                        nombre={cliente.nombre}
                        apellidos={cliente.apellidos}
                        dni={cliente.dni}
                        telefono = {cliente.telefono}
                        idCliente={cliente.idCliente}
                        key={cliente.idCliente}></Cliente>
                )
            })}
            <button onClick={anadeCliente} name="anadeCliente" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-success">Añadir un cliente</button>
            <br />
            <button onClick={redirigir} name="irAInicio" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-primary">MENÚ PRINCIPAL</button>

        </>
    )
}

export default Clientes