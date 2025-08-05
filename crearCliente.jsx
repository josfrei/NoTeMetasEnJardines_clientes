import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"

/**
 * Creamos cliente
 */

const FormularioCrearCliente = () => {
    const navega = useNavigate()

    const [cliente, setCliente] = useState({
        "nombre": "",
        "apellidos": "",
        "dni": "",
        "telefono": ""
    })

    //Es como el getText pero captura cada vez que tecleas
    const gestionFormulario = (e) => {
        // console.log(e.target.value) //comprobamos lo que recibimos
        setCliente((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }

    //envío de los datos
    const crearNuevoCliente = async (e) => {
        e.preventDefault()
        try {
            await axios.post("*************:6170/insertarClientes", cliente)
        } catch (error) {
            console.log(error)
        }
        navega("/clientes")
    }
    const irAIndex = () => {
        navega("/clientes")
    }
    //Ahora lo que mostramos en pantalla
    return (
        <>
            <div>
                <h6>AÑADIR CLIENTE</h6>
            </div>
            <div>
                <div>
                    Nombre <input className="form-control form-control-lg" type="text" id="nombre" onChange={gestionFormulario} name="nombre" value={cliente.nombre} style={{ width: "700px", padding: "5px" }} placeholder="Nombre..." required />
                </div>
                <br />
                <div>
                    Apellidos <input className="form-control form-control-lg" type="text" id="apellidos" onChange={gestionFormulario} name="apellidos" value={cliente.apellidos} style={{ width: "700px", padding: "5px" }} required placeholder="Apellidos..." />
                </div>
                <br />
                <div>
                    Dni <input className="form-control form-control-lg" type="text" id="dni" onChange={gestionFormulario} name="dni" value={cliente.dni} style={{ width: "700px", padding: "5px" }} required placeholder="Dni..." />
                </div>
                <br />
                <div>
                    Teléfono <input className="form-control form-control-lg" type="text" id="telefono" onChange={gestionFormulario} name="telefono" value={cliente.telefono} style={{ width: "700px", padding: "5px" }} required placeholder="Teléfono..." />
                </div>
                <br />
                <br />
                <br />

                {/*  */}
                <div>
                    <button onClick={crearNuevoCliente} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "40px" }} class="btn btn-outline-info">Crear cliente</button>
                    <br />
                    <button onClick={irAIndex} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", margin: "10px" }} class="btn btn-outline-primary">Volver</button>
                </div>
            </div>
        </>
    )
}

export default FormularioCrearCliente