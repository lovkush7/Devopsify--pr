
import { useState } from "react";
import axios from "axios";

const API_BASE_URL = "/api";

const App = () => {
  const [name, setName] = useState("");

  const sendName = async () => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/user`,
        { name }
      );

      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={sendName}>Send</button>
    </div>
  );
};

export default App;
