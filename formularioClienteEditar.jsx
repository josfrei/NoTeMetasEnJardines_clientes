import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import Preguntas from "./preguntas";

//usestate para guardar datos en variables
// useefect para disparar al principio y cada vez que una de las variables que estamos tocando se modifiquen
//useparams para pasar parámetros
//usenavigate para cambiar de páginas

const FormularioClienteEditar = () => {

    const { id } = useParams()
    const navega = useNavigate()

    const [cliente, setCliente] = useState({
        "nombre": "",
        "apellidos": "",
        "dni" : "",
        "telefono": ""
    })


    const irAIndex = () => {
        navega("/clientes")
    }

    // aquí hacemos que cargue los usuarios que hay en la db
    useEffect(() => {

        const buscaCliente = async () => {
            try {
                const resultado = await axios.get("*************:6170/clientes/" + id)
                setCliente({ "nombre": resultado.data[0].nombre, "apellidos": resultado.data[0].apellidos,  "dni": resultado.data[0].dni,"telefono": resultado.data[0].telefono   })
            } catch (error) {
                console.log(error)
            }
        }
        buscaCliente()
    }, [])

    const gestionFormulario = (e) => {
        // console.log(e.target.value) //comprobamos lo que recibimos
        setCliente((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }

    const actualizarDatos = async (e) => {
        e.preventDefault()
        try {
            await axios.put("*************:6170/editarClientes/" + id, cliente)

        } catch (error) {
            console.log(error)
        }
        navega("/clientes")

    }

    return (
        <>
            <div>
                <div>
                    <h2>EDITAR CLIENTE <br /><br /> "{cliente.nombre} {cliente.apellidos}"</h2>
                </div>
                <hr /><hr />
                <br />
            </div>
            <div>
                <div>
                    Nombre <input className="form-control form-control-lg" type="text" id="nombre" onChange={gestionFormulario} name="nombre" value={cliente.nombre} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    Apellidos <input className="form-control form-control-lg" type="text" id="apellidos" onChange={gestionFormulario} name="apellidos" value={cliente.apellidos} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    Dni <input className="form-control form-control-lg" type="text" id="dni" onChange={gestionFormulario} name="dni" value={cliente.dni} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    Teléfono <input className="form-control form-control-lg" type="text" id="telefono" onChange={gestionFormulario} name="telefono" value={cliente.telefono} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <br />
                <br />
                <div>
                    <button onClick={actualizarDatos} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-success">Aceptar cambios</button>
                </div>
                <br /><br />
                <div>
                    <button onClick={irAIndex} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "20px" }} className="btn btn-outline-primary">Volver</button>
                </div>
            </div>
        </>
    )
}

export default FormularioClienteEditar