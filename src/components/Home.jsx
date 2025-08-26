import React, { useState, useEffect } from "react";
import Moviecard from "./Moviecard";
import { getPopularMovies } from "../api/api";
import "../App.css"

const Home = ({ darkMode }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false); // set to false by default

  useEffect(() => {
    const loadPopularMovies = async () => {
      setLoading(true); // ✅ Start loading before fetch
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.error(err);
        setError("Failed to get Movies");
      } finally {
        setLoading(false); // ✅ Stop loading after fetch
      }
    };

    loadPopularMovies();
  }, []); 

  // console.log(getPopularMovies()); 18/06/2025 entire useEffect is commented

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


//   return (
//     <div className="px-4 py-3" style={{ width: "100%"  , minHeight: "70vh"}}>
//       <input
//         type="text"
//         className={`form-control mb-4 ${
//           darkMode ? "bg-dark text-white border-secondary" : ""
//         }`}
//         style={{
//           backgroundColor: darkMode ? "#2c2c2c" : "#e9ecf0",
//           color: darkMode ? "#ffffff" : "#000",
//           borderColor: darkMode ? "#444" : "#ced4da",
//         }}
//         placeholder="Search here..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       {error && (
//         <div className="alert alert-danger text-center" role="alert">
//           {error}
//         </div>
//       )}

//       {loading ? (
//         <p className="text-center">Loading movies...</p>
//       ) : (
//         <div
//           className="d-flex flex-wrap justify-content-center gap-4"
//           style={{ width: "100%"  , minHeight: "70vh"}}
//         >
//           {filteredMovies.length === 0 ? (
//   <div className="text-center w-100 mt-5">
//     <h5>No movies found</h5>
//   </div>
// ) : (
//   filteredMovies.map((movie) => (
//     <Moviecard key={movie.id} movie={movie} darkMode={darkMode} />
//   ))
// )}
//             {/* {filteredMovies.map((movie) => (
//             <Moviecard key={movie.id} movie={movie} darkMode={darkMode} />
//           ))}   */}
//             {/* {movies.map((movie) => (
//             <Moviecard key={movie.id} movie={movie} darkMode={darkMode} /> //changes done on 17/06/2025
//           ))} */}
//         </div>
//       )}
//     </div>
//   );

  return (
  <div
    className="px-4 py-3"
    style={{
      width: "100%",
      minHeight: "100vh", // ensures full height
      minWidth: "100vw", // ✅ Force full horizontal stretch
      backgroundColor: darkMode ? "#1e1e1e" : "#f9f9f9", // optional, for visual clarity
    }}
  >
    <input
      type="text"
      className={`form-control mb-4 ${
        darkMode ? "bg-dark text-white dark-placeholder border-secondary" : "" 
      }`}
      style={{
        backgroundColor: darkMode ? "#2c2c2c" : "#e9ecf0",
        color: darkMode ? "#ffffff" : "#000",
        borderColor: darkMode ? "#444" : "#ced4da",
        margin:"auto" ,
        width:"40%"
      }}
      placeholder="Search here..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />

    {error && (
      <div className="alert alert-danger text-center" role="alert">
        {error}
      </div>
    )}

    {loading ? (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        <p>Loading movies...</p>
      </div>
    ) : (
      <div
        className="d-flex flex-wrap justify-content-center gap-4"
        style={{
          width: "100%",
          minHeight: "60vh", // important to prevent collapse
        }}
      >
        {filteredMovies.length === 0 ? (
          <div
            className="d-flex justify-content-center align-items-center w-100"
            style={{ minHeight: "60vh" }}
          >
            <h4>No movies found</h4>
          </div>
        ) : (
          filteredMovies.map((movie) => (
            <Moviecard key={movie.id} movie={movie} darkMode={darkMode} />
          ))
        )}
      </div>
    )}
  </div>
);

};

export default Home;
