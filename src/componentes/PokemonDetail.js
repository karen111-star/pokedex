import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PokemonDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { name, url } = location.state || {};

  useEffect(() => {
    if (url) {
      const fetchPokemonDetails = async () => {
        try {
          const response = await fetch(url);
          const data = await response.json();
          setPokemonData(data);
        } catch (error) {
          console.error("Error fetching Pokémon details:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchPokemonDetails();
    }
  }, [url]);

  if (!name) {
    return <div>No se encontró el Pokémon</div>;
  }

  if (loading) {
    return <div>Cargando detalles de {name}...</div>;
  }

  return (
    <div style={{ 
      backgroundColor: "#0a0a0a",
      padding: "40px",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
     
    }}>

      <div
        style={{
          background: "linear-gradient(145deg, #111111, #1a1a1a)",
          boxShadow: "0 0 15px #00ffbfcb, 0 0 40px #6200ff55",
          borderRadius: "10px",
          width: "350px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >



      <button
        onClick={() => navigate("/")}
        style={{ 
          backgroundColor: "transparent",
          marginTop: "10px",
          border: "2px solid #00ffd5ff",
          color: "#00f7ffff",
          borderRadius: "25px",
          padding: "10px 20px",}}
      >
        ← Volver
      </button>

      

      <h1 style={{ 
        textTransform: "capitalize",
            fontSize: "2.5rem",
            color: "#ffffffff",
            textShadow: "0 20px 50px #00ff88ff",
           
       }}>{name}</h1>

      {pokemonData && (
        <div>
          <img
            src={pokemonData.sprites.front_default}
            alt={name}
            style={{ width: "280px" }}
          />
          <div>
            <h3>Estadísticas:</h3>
            <ul style={{
              color: "#00ffaaff",
              textShadow: "0 0 8px #0066ffff",
              textAlign: "left",
             }}>

              {pokemonData.stats.map((stat, index) => (
                <li key={index}>
                  {stat.stat.name}: {stat.base_stat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}

export default PokemonDetail;
