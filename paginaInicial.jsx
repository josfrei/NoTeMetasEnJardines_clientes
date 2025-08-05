import React, { createContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getAuth, signOut } from "firebase/auth";


const PaginaInicial = () => {
    const navega = useNavigate()
    var nickUsuario = sessionStorage.getItem("nickUsuario");
    //console.log("nick usuario en menu: "+ nickUsuario)
    const id = 3;

    const irARangos = () => {
        //creamos la nueva ruta en app.jsx
        navega("/rangos")
        console.log("Navegando a rangos")
    }

    const irAModificarDatosPersonales = () => {
        //creamos la nueva ruta en app.jsx
        navega("/datosPersonales")
        console.log("Navegando a datos personales")
    }

    const irMisJardines = () => {
        navega("/jardines/" + id)
        console.log("Navegando a jardines")

    }

    const cerrarSesion = () => {
        console.log("Cerrarrndo sesión")
        const auth = getAuth();
        signOut(auth).then(() => {
            window.location.href = "*************:7000/jfreiria/jardineria/";
        }).catch((error) => {
          // An error happened.
        });
    }

    useEffect(() => {
        //console.log("el usuario es: " + nickUsuario)
    })
    


    return (
        <>
            <hr /><hr />
            <div>
                <h2>¡¡BIENVENIDO UN DÍA MÁS!!</h2>
            </div>
            <hr /><hr /><br />
            <button onClick={irMisJardines} name="jardines" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginRight: "20px", marginTop: "10px" }} class="btn btn-outline-success">MIS JARDINES</button>
            <button onClick={irAModificarDatosPersonales} name="datosPersonales" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginRight: "20px", marginTop: "10px" }} class="btn btn-outline-primary">MODIFICAR DATOS</button>
            <button onClick={irARangos} name="rangos" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginRight: "20px", marginTop: "10px" }} class="btn btn-outline-danger">MODIFICAR RANGOS</button>
            <button onClick={cerrarSesion} name="cerrarSesion" style={{ fontSize: "14px", borderRadius: "55px", width: "250px", height: "50px", padding: "5px", marginRight: "20px", marginTop: "10px" }} class="btn btn-outline-danger">CERRAR SESIÓN</button>
        </>
    )
}

export default PaginaInicial