import { useState, useEffect } from 'react'

function App() {
  // --- PARTE 1: TODO LIST (Lo que ya tenías) ---
  const [tareas, setTareas] = useState(() => {
    const guardadas = localStorage.getItem("mis_tareas")
    return guardadas ? JSON.parse(guardadas) : []
  })
  const [nuevaTarea, setNuevaTarea] = useState("")

  useEffect(() => {
    localStorage.setItem("mis_tareas", JSON.stringify(tareas))
  }, [tareas])

  const agregar = () => {
    if (nuevaTarea.trim() === "") return
    setTareas([...tareas, nuevaTarea])
    setNuevaTarea("")
  }

  const borrar = (indiceBorrar) => {
    setTareas(tareas.filter((_, i) => i !== indiceBorrar))
  }

  // --- PARTE 2: LA API (NUEVO) ---
  // Estado para guardar el pokémon (empieza null porque no hay ninguno)
  const [pokemon, setPokemon] = useState(null)

  // Función asíncrona para pedir datos (Como un def async en Python)
  const traerPokemon = async () => {
    // Generamos un ID random entre 1 y 151 (Los clásicos)
    const idRandom = Math.floor(Math.random() * 151) + 1
    
    // 1. Petición (fetch es como requests.get)
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${idRandom}`)
    
    // 2. Convertir a JSON (diccionario)
    const datos = await respuesta.json()
    
    // 3. Guardar solo lo que nos interesa (nombre y foto)
    setPokemon({
      nombre: datos.name,
      foto: datos.sprites.front_default
    })
  }

  // --- ESTILOS ---
  const estilos = {
    contenedor: { maxWidth: '400px', margin: '50px auto', fontFamily: 'Arial, sans-serif', padding: '20px', boxShadow: '0 0 15px rgba(0,0,0,0.1)', borderRadius: '12px', background: 'white' },
    titulo: { textAlign: 'center', color: '#333' },
    form: { display: 'flex', gap: '10px', marginBottom: '20px' },
    input: { flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ddd' },
    boton: { padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' },
    lista: { listStyle: 'none', padding: 0 },
    item: { background: '#f8f9fa', borderBottom: '1px solid #eee', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px', borderRadius: '4px' },
    botonBorrar: { background: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' },
    // Estilos nuevos para la sección API
    seccionApi: { marginTop: '30px', borderTop: '2px dashed #eee', paddingTop: '20px', textAlign: 'center' },
    botonApi: { background: '#ffcb05', color: '#3b4cca', border: '2px solid #3b4cca', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
    tarjetaPokemon: { marginTop: '15px', padding: '10px', background: '#f0f0f0', borderRadius: '10px', display: 'inline-block' }
  }

  return (
    <div style={estilos.contenedor}>
      <h1 style={estilos.titulo}>Mis Tareas</h1>
      
      {/* SECCIÓN TODO LIST */}
      <div style={estilos.form}>
        <input 
          style={estilos.input}
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Nueva tarea..."
        />
        <button style={estilos.boton} onClick={agregar}>+</button>
      </div>

      <ul style={estilos.lista}>
        {tareas.map((tarea, index) => (
          <li key={index} style={estilos.item}>
            <span>{tarea}</span>
            <button style={estilos.botonBorrar} onClick={() => borrar(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      
      {/* SECCIÓN API (POKÉMON) */}
      <div style={estilos.seccionApi}>
        <h3>¿Llamamos a un pokemon de companhia?</h3>
        <p style={{fontSize: '12px', color: '#666'}}>Prueba de consumo de API Pokedex(Fetch)</p>
        
        <button style={estilos.botonApi} onClick={traerPokemon}>
          Invocar Pokemon
        </button>

        {/* RENDERIZADO CONDICIONAL: Solo se muestra si 'pokemon' existe */}
        {pokemon && (
          <div style={estilos.tarjetaPokemon}>
            <img src={pokemon.foto} alt="pokemon" style={{width: '100px'}} />
            <h4 style={{textTransform: 'capitalize', margin: '5px 0'}}>{pokemon.nombre}</h4>
          </div>
        )}
      </div>

    </div>
  )
}

export default App