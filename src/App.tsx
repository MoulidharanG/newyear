import { useState } from "react";
import NameModal from "./components/NameModal";
import { friends, defaultWish } from "./data/friends";
import confetti from "canvas-confetti";
import { useEffect } from "react";

function App() {
  const [name, setName] = useState<string | null>(null);
 useEffect(() => {
    if (name) {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [name]);
  const normalized = name?.toLowerCase().trim();
  const data = normalized && friends[normalized]
    ? friends[normalized]
    : defaultWish;

  return (
    
    <div className="app">
      {!name && <NameModal onSubmit={setName} />}

      {name && (
        <div className="wish-container">
          <button
      className="back-btn"
      onClick={() => setName(null)}
    >
      ←
    </button>
          <h1 className="newyear-text">🎆 Happy New Year 2026 🎆</h1>

          <p className="wish-text">{data.wish}</p>
          <div className="images-grid">
  {data.images.map((img, index) => (
    <img
      key={index}
      src={img}
      alt={`memory-${index}`}
      className="friend-img"
      loading="lazy"
    />
  ))}
</div>

        </div>
        
      )}
      {data.video && (
          <video
            className="wish-video"
            src={data.video}
            autoPlay
            loop
            playsInline
  preload="metadata"            />
      )}
    </div>
  );
}

export default App;
