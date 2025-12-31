import { useState } from "react";
import tom from "../assets/tom.png";
import firework from "../assets/firework.jpg";
type Props = {
  onSubmit: (name: string) => void;
};

export default function NameModal({ onSubmit }: Props) {
  const [name, setName] = useState("");

  return (
    <div className="modal-backdrop" style={{backgroundImage:`url(${firework})`, width: '100%', height: '100%', backgroundSize: 'cover'}}>
      <div className="modal">
        <img src={tom} alt="Tom" className="tom-img" />
        <h2>Heyy! 👀</h2>
        <p>Who are you?</p>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <button
          disabled={!name.trim()}
          onClick={() => onSubmit(name)}
        >
          Let me see 👇
        </button>
      </div>
    </div>
  );
}
