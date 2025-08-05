import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditarJardin = () => {

    const { id } = useParams()
    const navega = useNavigate()

    const [jardin, setJardin] = useState({
        "jardin": "",
        "direccion": "",
        "metrosCuadrados": "",
        "idJardines": ""
    })

    useEffect(() => {

        const buscaJardin = async () => {
            console.log("id del jardin a editar " + id)

            try {
                const resultado = await axios.get("*************:6170/jardines/" + id)
                setJardin({
                    "jardin": resultado.data[0].jardin,
                    "direccion": resultado.data[0].direccion,
                    "metrosCuadrados": resultado.data[0].metrosCuadrados,
                    "idJardines": resultado.data[0].idJardines
                })
            } catch (error) {
                console.log("Error en editarJardin: " + error)
            }
        }
        buscaJardin()
    }, [])

    // retorna a la página del jardín al que pertenece
    const volverAJardines = () => {
        navega("/jardines")
    }

    //obtiene lo que introduce el usuario
    const capturarTextoInput = (e) => {
        // console.log(e.target.value) //comprobamos lo que recibimos
        setJardin((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }

    // envía los datos
    const actualizarDatos = async (e) => {

        //confirmamos si quiere editar
        const confirmar = window.confirm("¿Quieres editar este estos datos...?")
        if (confirmar) {
            try {
                e.preventDefault()
                try {
                    await axios.put("*************:6170/editarJardin/" + id, jardin)
                } catch (error) {
                    console.log(error)
                }
                navega("/jardines")
            } catch (error) {
                console.error("Error al borrar el jardín: ", error)
            }
        }
    }

    return (
        <>
            <div>
                <div>
                    <h2>EDITAR JARDÍN <br /><br /> "{jardin.jardin}"</h2>
                </div>
                <hr /><hr />
                <br />
            </div>
            <div>
                <div>
                    Identificador: <input class="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} type="text" id="idJardines" name="idJardines" value={"Nº " + jardin.idJardines} readOnly
                    />
                </div>
                <div>
                    Nombre: <input class="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} type="text" id="jardin" onChange={capturarTextoInput} name="jardin" value={jardin.jardin}
                    />
                </div>
                <br />
                <div>
                    Dirección: <input type="text" id="u" onChange={capturarTextoInput} name="direccion" value={jardin.direccion}
                        class="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} />
                </div>
                <br />
                <div>
                    m²: <input type="number" id="u" onChange={capturarTextoInput} name="metrosCuadrados" value={jardin.metrosCuadrados}
                        class="form-control form-control-lg" style={{ width: "700px", padding: "5px", textAlign: "center" }} />
                </div>
                <br /><br />
                <div>
                    <button onClick={actualizarDatos} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} class="btn btn-outline-success">Aceptar cambios</button>
                </div>
                <br />
                <div>
                    <button onClick={volverAJardines} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} class="btn btn-outline-primary">Volver a los jardines</button>
                </div>
            </div>
        </>
    )

}
export default EditarJardin