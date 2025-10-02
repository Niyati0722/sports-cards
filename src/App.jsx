// src/App.jsx
import SportsSection from "./components/SportsSection";

export default function App() {
  const handleSportClick = (sport) => {
    alert("You clicked " + sport.name);
    // Later, the popup logic will replace this alert
  };

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        General Championship
      </h1>
      <SportsSection onSportClick={handleSportClick} />
    </div>
  );
}
