import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AnadirJardin = () => {
    const navega = useNavigate()

    const { id } = useParams()

    const [solicitud, setSolicitud] = useState({
        "jardin": "",
        "direccion": "",
        "metrosCuadrados": "",
        "idCliente": ""
    })


    useEffect(() => {
        if (id) {
            setSolicitud((prev) => ({ ...prev, idCliente: id }));
        }
    }, [id]);

    // capturamos lo que introduce el usuario
    const capturarTextoInput = (e) => {
        // console.log(e.target.value) //coprobamos si recibimos lo que escribe el usuario
        setSolicitud((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }

    //envío de los datos y redirijo a los jardines
    const enviarSolicitud = async (e) => {
        e.preventDefault()

        console.log("Datos enviados:", solicitud); // Verifica los datos en consola

        try {
            await axios.post("*************:6170/solicitud", solicitud)
            alert("Solicitud enviada, nos pondremos en contacto con usted")
            navega("/jardines/" + id)
        } catch (error) {
            console.log(error)
        }
    }

    //navego a preguntas
    const volverAJardines = () => {
        navega("/jardines/" + id)
    }


    return (
        <>
            <div>
                <div>
                    <div>
                        <h2> SOLICITAR NUEVO JARDÍN</h2>
                    </div>
                    <hr /><hr />
                    <br />
                </div>
                <div>
                    Nombre: <input className="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} type="text" id="jardin" onChange={capturarTextoInput} name="jardin" value={solicitud.jardin}
                    />
                </div>
                <br />
                <div>
                    Dirección: <input type="text" id="u" onChange={capturarTextoInput} name="direccion" value={solicitud.direccion}
                        className="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} />
                </div>
                <br />
                <div>
                    m²: <input type="number" id="u" onChange={capturarTextoInput} name="metrosCuadrados" value={solicitud.metrosCuadrados}
                        className="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} />
                </div>
                <br /><br />
                <div>
                    <button onClick={enviarSolicitud} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "40px" }} className="btn btn-outline-info">Enviar solicitud</button>
                </div>
                <br />
                <div>
                    <button onClick={volverAJardines} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-primary">Volver</button>
                </div>
            </div>

        </>
    )
}

export default AnadirJardin