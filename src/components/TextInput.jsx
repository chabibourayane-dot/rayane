import { useState } from "react";

export function TextInput() {
  const [data, setData] = useState("");

  return (
    <div>
      <input
        type="text"
        value={data}
        onChange={(e) => setData(e.target.value)}
        placeholder="Tapez quelque chose..."
      />
      <p>Vous avez tapé : {data}</p>
    </div>
  );
}