import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import axios from 'axios'
import { auth } from "../configuracionFirebase";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const Registro = () => {
    const navega = useNavigate()

    const [cliente, setCliente] = useState({
        "nombre": "",
        "apellidos": "",
        "dni": "",
        "telefono": "",
        "mail": ""
    })

    const [email2, setEmail2] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [contrasena2, setContrasena2] = useState("");

    const irAIndex = () => {
        navega("/")
    }

    const gestionFormulario = (e) => {
        // console.log(e.target.value) //comprobamos lo que recibimos
        setCliente((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }
    const gestionContrasena = (e) => {
        setContrasena(e.target.value);
    }
    const gestionEmail = (e) => {
        setEmail2(e.target.value);
    }
    const gestionContrasena2 = (e) => {
        setContrasena2(e.target.value);
    }

    /**
     * Insertamos datos pero antes comprobamos si hay datos vacíos, y si los emails y contraseñas coinciden.
     * @param {*} e 
     */
    const insertarDatos = async (e) => {
        e.preventDefault();
        comprobarCamposVacios()

        // navega("/menu");
    };

    /**
     * Hacemos comprobacion de no haya campos vacíos
     * @returns 
     */
    const comprobarCamposVacios = async () => {
        if (cliente.nombre.trim() === "" || cliente.apellidos.trim() === "" || cliente.dni.trim() === "" || cliente.telefono.trim() === "") {
            alert("Algún dato está vacío");
            return;
        }
        if (!validarDNI(cliente.dni)) {
            alert("El dni no tiene un formato válido.");
            return;
        }

        //Si todo va bien pasamos a comprobar los emails
        comprobarEmailIgual()
    };

    const validarDNI = (dni) => {
        const dniRegex = /^\d{8}[A-Za-z]$/; // 8 números + 1 letra
        if (!dniRegex.test(dni)) return false;
    
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE"; // Letras de validación
        const numero = parseInt(dni.substring(0, 8)); // Extraemos los números
        const letraCalculada = letras[numero % 23]; // Calculamos la letra
        const letraDNI = dni.charAt(8).toUpperCase(); // Letra del usuario
    
        return letraCalculada === letraDNI; // Comparamos letras
    };

    
    /**
     * Hacemos comprobacion de que los emails coincidan
     * @returns 
     */
    const comprobarEmailIgual = async () => {
        if (cliente.mail.trim() === "" || email2.trim() === "") {
            alert("Algún email está vacío");
            return;
        }
        if (cliente.mail !== email2) {
            alert("No coinciden los CORREOS ELECTRÓNICOS");
            return;
        }
        if (!comprobarFormatoemail(cliente.mail)) {
            alert("El email no tiene un formato válido.");
            return;
        }
        //Si todo va bien pasamos a comprobar las contraseñas
        comprobarContrasenaIgual()
    };

    /**
     * Comprobamos si el email tiene un formato de email
     * @param {*} email 
     * @returns 
     */
    const comprobarFormatoemail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    /**
     * Hacemos comprobacion de que las contraseñas coincidan
     * @returns 
     */
    const comprobarContrasenaIgual = async () => {
        if (contrasena.trim() === "" || contrasena2.trim() === "") {
            alert("Alguna contraseña está vacía");
            return;
        }
        if (contrasena !== contrasena2) {
            alert("No coinciden LAS CONTRASEÑAS");
            return;
        }

        if (contrasena.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres.");
            return false;
        }

        guardarAutentificacion()
    };

    const guardarAutentificacion = async () => {
        const auth = getAuth();
        createUserWithEmailAndPassword(auth, cliente.mail, contrasena)
          .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            insertarDatosMysql();

          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert("Error al registrar usuario: " + error.message);
          });
    };


    const insertarDatosMysql = async () => {
        // navega("/menu");
    };

    return (
        <>
            <div>
                <div>
                    <h2>REGÍSTRATE</h2>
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
                    Email <input className="form-control form-control-lg" type="text" id="mail" onChange={gestionFormulario} name="mail" value={cliente.mail} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    Repite email <input className="form-control form-control-lg" type="text" id="mail2" onChange={gestionEmail} name="mail2" value={email2} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    Contraseña <input className="form-control form-control-lg" type="text" id="contrasena" onChange={gestionContrasena} name="contrasena" value={contrasena} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    Repite Contraseña <input className="form-control form-control-lg" type="text" id="contrasena2" onChange={gestionContrasena2} name="contrasena2" value={contrasena2} style={{ width: "700px", padding: "5px" }} />
                </div>
                <br />
                <div>
                    <button onClick={insertarDatos} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "10px" }} className="btn btn-outline-success">Crear cuenta</button>
                </div>
                <br /><br />
                <div>
                    <button onClick={irAIndex} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginTop: "20px" }} className="btn btn-outline-primary">Volver</button>
                </div>
            </div>
        </>
    )
}

export default Registro