import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div className="container">
      <h1>Word and Character Counter</h1>

      <textarea value={text}onChange={(event) => setText(event.target.value)}></textarea>

      <div className="counter">
        <p>
          Words: {text === "" ? 0 : text.trim().split(" ").length}
        </p>

        <p>
          Characters: {text.length}
        </p>
      </div>

      <button onClick={() => setText("")}>
        Clear
      </button>
    </div>
  );
}
export default App