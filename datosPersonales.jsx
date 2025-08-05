import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import axios from 'axios'
import { auth } from "../configuracionFirebase";

const Seleccion = () => {
    const navega = useNavigate()

    var correoUsuario = sessionStorage.getItem("nickUsuario");
    const { id } = useParams()

    const [cliente, setCliente] = useState({
        "idCliente": "",
        "nombre": "",
        "apellidos": "",
        "dni": "",
        "telefono": "",
        "mail": ""
    })

    const [datosValidos, setDatosValidos] = useState(false);

    const irAIndex = () => {
        navega("/menu")
    }

    // aquí hacemos que cargue los usuarios que hay en la db.
    //si no hay datos porque no se registró, sino que entró por cuenta de correo
    //se ponen los inputs en blanco y en lugar de modificar, ingresa nuevo cliente
    useEffect(() => {
        setCliente((prev) => ({ ...prev, mail: correoUsuario }));
        const buscaCliente = async () => {
            try {
                const resultado = await axios.get("*************:6170/clientesemail/" + correoUsuario);
        
                console.log("Respuesta de la API:", resultado.data); 
        
                if (resultado.data.length > 0) { 
                    const clienteEncontrado = resultado.data[0];
                    setCliente({
                      idCliente: clienteEncontrado.idCliente,
                      nombre: clienteEncontrado.nombre,
                      apellidos: clienteEncontrado.apellidos,
                      dni: clienteEncontrado.dni,
                      telefono: clienteEncontrado.telefono,
                      mail: clienteEncontrado.mail
                    });
                    setDatosValidos(true);
                  } else {
                    console.log("No se encontraron datos para el correo:", correoUsuario);
                    setDatosValidos(false);
                  }
                  
            } catch (error) {
                console.error("Error al obtener los datos:", error);
                setDatosValidos(false);
            }
        };
        
        buscaCliente()
    }, [])

    const gestionFormulario = (e) => {
        // console.log(e.target.value) //comprobamos lo que recibimos
        setCliente((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }

    /**
     * Si entró por correo electrónico y es la primera vez y no constan datos los inserta, sino
     * los modifica
     * @param {*} e 
     */
    const gestionarDatos = async (e) => {
        e.preventDefault();
        if (datosValidos) {
            actualizarDatos(e);
        } else {
            insertarDatos(e);
        }
    };

    const actualizarDatos = async (e) => {
        e.preventDefault(); 
        try {
            await axios.put("*************:6170/editarClientes/" + cliente.idCliente, cliente);
            console.log("Id Cliente a editar: " + cliente.idCliente);
        } catch (error) {
            console.log(error);
        }
        navega("/menu");
    };

    const insertarDatos = async (e) => {
        e.preventDefault(); 
        try {
            await axios.post("*************:6170/insertarClientes", cliente);
            console.log("Cliente nuevo");
        } catch (error) {
            console.log(error);
        }
        navega("/menu");
    };


    const resetearContrasena = async (e) => {
        e.preventDefault()
        try {

            console.log("resetear contrasena")
            console.log("nombre: " + cliente.nombre)

        } catch (error) {
            console.log(error)
        }

    }


    return (
        <>
            <div>
                <div>
                    <h2>MIS DATOS PERSONALES</h2>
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
                <div>
                    Email <input className="form-control form-control-lg" type="text" id="email" onChange={gestionFormulario} name="email" value={cliente.mail} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />

                <div>
                    <button onClick={resetearContrasena} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-danger">Resetear contraseña</button>
                </div>
                <br />                <br />
                <div>
                    <button onClick={gestionarDatos} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-success">Aceptar cambios</button>
                </div>
                <br /><br />
                <div>
                    <button onClick={irAIndex} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "20px" }} className="btn btn-outline-primary">Volver</button>
                </div>
            </div>
        </>
    )
}

export default Seleccion