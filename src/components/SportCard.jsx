// src/components/SportCard.jsx
export default function SportCard({ sport, onClick }) {
  return (
    <button
      className="sport-card"
      onClick={onClick}
    >
      <div className="sport-icon">{sport.icon}</div>
      <div className="sport-name">{sport.name}</div>
    </button>
  );
}