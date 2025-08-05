import React, { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import axios from 'axios'
import { auth } from "../configuracionFirebase"; // Importamos auth desde firebaseConfig.js
import { getAuth, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, sendPasswordResetEmail  } from "firebase/auth";
import UsuarioContext from "../context";

const InicioJugador = () => {
    const navega = useNavigate()
    const { setIdClienteContext } = useContext(UsuarioContext);
    const [introduceNick, setNick] = useState({
        "nick": "",
        "contrasena": ""
    })

    //obtiene lo que introduce el usuario
    const capturarTextoInput = (e) => {
        // console.log(e.target.value) //comprobamos lo que recibimos
        setNick((anterior) => ({ ...anterior, [e.target.name]: e.target.value }))
    }
    /*
        const entrarAlMenu = () => {
            sessionStorage.setItem("nickUsuario", introduceNick.nick);
            //creamos la nueva ruta en app.jsx
            navega("/menu")
        }
            */

    const provider = new GoogleAuthProvider();

    const conectarConGoogle = async () => {

        signInWithPopup(auth, provider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                // The signed-in user info.
                const user = result.user;

                sessionStorage.setItem("nickUsuario", user.email);
                setIdClienteContext(3);  //ponemos el id del cliente para el context
                navega("/menu");
                // IdP data available using getAdditionalUserInfo(result)
                // ...
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = GoogleAuthProvider.credentialFromError(error);
                // ...
            });

    }

    const registrarse = async () => {
        navega("/registro")
    };

    const iniciarSesion = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, introduceNick.nick, introduceNick.password);
            console.log("Usuario autenticado:", userCredential.user);
            sessionStorage.setItem("nickUsuario", introduceNick.nick);
            setIdClienteContext(3);  //ponemos el id del cliente para el context
            navega("/menu"); // Redirige al usuario al menú
        } catch (error) {
            console.error("Error en autenticación:", error.message);
            alert("Error en autenticación: " + error.message);
        }
    };

    const volver = async () => {
        window.location.href = "*************:7000/jfreiria/jardineria/";
    };

    const resetearContrasena = async () => {
        let emailResetear = prompt ('Introduce tu correo electrónico, te enviaremos un enlace al mismo');
        if (emailResetear) {
            try {
                await enviarMensaje(emailResetear);
                alert('Correo de recuperación enviado correctamente. Revisa tu bandeja de entrada.');
            } catch (error) {
                alert(`Error al realizar la solicitud, pruebe de nuevo más tarde`);
            }
        } else {
            alert('Debes ingresar un correo electrónico.');
        }
    };

    const enviarMensaje = async (emailResetear) => {
            await sendPasswordResetEmail(auth, emailResetear);
    };

    return (
        <>
            <hr /><hr />
            <div>
                <h2>¡¡BIENVENIDO!!</h2>
            </div>
            <hr /><hr /><br />
            <div>
                <input type="text" onChange={capturarTextoInput} name="nick" placeholder="Introduce email..."
                    style={{ fontSize: "20px", borderRadius: "55px", width: "250px", height: "50px", textAlign: "center" }} />
            </div>
            <br />
            <div>
                <input type="password" onChange={capturarTextoInput} name="password" placeholder="Introduce contraseña..."
                    style={{ fontSize: "20px", borderRadius: "55px", width: "250px", height: "50px", textAlign: "center" }} />
            </div>
            <br /><br />
            <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>

                <div>
                    <button onClick={iniciarSesion} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px" }}
                        className="btn btn-outline-danger">INICIAR SESIÓN</button>
                </div>
                <div>
                    <button onClick={conectarConGoogle} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px" }}
                        className="btn btn-outline-primary">INICIAR CON GOOGLE</button>
                </div>
            </div>
            <br /><br />
            <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>

                <div>
                    <button onClick={registrarse} style={{ fontSize: "12px", borderRadius: "55px", width: "150px", height: "40px" }}
                        className="btn btn-outline-warning">REGÍSTRATE</button>
                </div>

                <div>
                    <button onClick={resetearContrasena} style={{ fontSize: "12px", borderRadius: "55px", width: "150px", height: "40px" }}
                        className="btn btn-outline-light">Olvidé contraseña</button>
                </div>
            </div>
            <br /><br />
            <div>
                <button onClick={volver} style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px" }}
                    className="btn btn-outline-primary">SALIR</button>
            </div>
        </>
    );
};

export default InicioJugador