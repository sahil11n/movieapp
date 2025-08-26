
// const Moviecard = ({ movie, darkMode }) => {
//   return (
//     <div
//       className="card p-3"
//       style={{
//         width: "18rem",
//         height: "12rem",
//         backgroundColor: darkMode ? "#1f1f1f" : "#f8f9fa",
//         color: darkMode ? "#ffffff" : "#000000",
//         border: darkMode ? "1px solid #444" : "1px solid #ddd",
//         boxShadow: darkMode
//           ? "0 4px 8px rgba(255, 255, 255, 0.45)" // subtle white shadow for dark background
//           : "0 4px 8px rgba(0, 0, 0, 0.45)",     // soft black shadow for light mode
//         borderRadius: "8px", // optional enhancement
//       }}
//     >
//       <img src={movie.url} alt={movie.title} />
//       <h5 className="card-title">{movie.title}</h5>
//       <p className="card-text">Release Date: {movie.release_date}</p>
//     </div>
//   );
// };

// export default Moviecard;
const Moviecard = ({ movie, darkMode }) => {
  return (
    <div
      className="card p-3"
      style={{
        width: "18rem",
        height: "auto",
        backgroundColor: darkMode ? "#1f1f1f" : "#f8f9fa",
        color: darkMode ? "#ffffff" : "#000000",
        border: darkMode ? "1px solid #444" : "1px solid #ddd",
        boxShadow: darkMode
          ? "0 4px 8px rgba(255, 255, 255, 0.45)"
          : "0 4px 8px rgba(0, 0, 0, 0.45)",
        borderRadius: "8px",
      }}
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }}
      />
      <h5 className="card-title mt-2">{movie.title}</h5>
      <p className="card-text">Release Date: {movie.release_date}</p>
    </div>
  );
};

export default Moviecard;

