import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios";
import ClienteJardin from "./clientes-jardines";

const Opciones = () => {
    const { id } = useParams()
    const navega = useNavigate()
    const [jardines, setOpciones] = useState([])
    const [texto, setTituloPregunta] = useState("");
    //para añadir el título del cuestionario
    const [tituloCuestionario, setTituloCuestionario] = useState("");

    useEffect(() => {
        const buscaClienteJardin = async () => {
            try {
                const resultado = await axios.get("clientejardin/" + id)
                console.log(resultado.data)
                setOpciones(resultado.data)
            } catch (error) {
                console.log(error)
            }
        }
        buscaClienteJardin()

    }, [])

    // para dirigir a añadir opciones
    const anadirJardin = () => {
        navega("/cliente-jardinAnadir/" + id)
    }

    // para dirigir a preguntas
    const volverACliente = () => {
        navega("/cliente/" + id)
    }

    return (

        <>
            <div>
                <div>
                    <h2>Jardines del cliente</h2>
                </div>
                <hr />
                <hr />
            </div>
            <div>
                {jardines.map((jardin) => {
                    {/** hago contador para que no pase de 4 jardines */ }
                    return (
                        <ClienteJardin
                            idJardin={jardin.idJardin}
                            jardin={jardin.jardin}
                            direccion={jardin.direccion}
                            metrosCuadrados={jardin.metrosCuadrados}
                            key={jardin.idJardin}></ClienteJardin>
                    )
                })}
            </div>
            <div>
                <button onClick={anadirJardin} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} class="btn btn-outline-success">Añadir opciones</button>
            </div>

            <div>
                <button onClick={volverACliente} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} class="btn btn-outline-primary">Volver</button>
            </div>
        </>
    )
}

export default Opciones