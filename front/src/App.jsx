import { useState } from 'react'
import axios from 'axios'

import './App.css'

function Ap() {
  const [nombres, setNombres] = useState("")
  const [apellidos, setApellidos] = useState("")
  const [edad, setEdad] = useState("")
  console.log("Nombres:",nombres)
  console.log("Apellidos:",apellidos)
  console.log("Edad:",edad)

  const handleSubmit = async (e)=>{
    e.preventDefault()

    const data = {
      nombres,
      apellidos,
      edad: Number(edad)
    }
    try {
      const response = await axios.post("http://localhost:3001/student",data)
      console.log("Guardado:",response.data)
      //Limpiar el formulario
      setNombres("")
      setApellidos("")
      setEdad("")

      alert("Estudiante registrado exitosamente.")
    } catch (error) {
      console.error(error)
      alert("Ha ocurrido un problema...")
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Registrar Estudiante</h2>
      <label>Nombres:</label>
      <input 
        type='text'
        value={nombres}
        onChange={(e)=> setNombres(e.target.value)}
        required
      />

      <label>Apellidos:</label>
      <input
        type='text'
        value={apellidos}
        onChange={(e)=> setApellidos(e.target.value)}
        required
      />

      <label>Edad:</label>
      <input
        type='number'
        value={edad}
        onChange={(e)=> setEdad(e.target.value)}
        required
      />
      <button type='submit'>Guardar</button>
    </form>
  )
}

const styles ={
  form:{
    with: "350px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "20px",
    border: "1px solid",
    borderRadius: "8px"
  }
}

export default App
