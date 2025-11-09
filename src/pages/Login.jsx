// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";

// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (username === "admin" && password === "1234") {
//       localStorage.setItem("isLoggedIn", "true");
//       navigate("/");
//     } else {
//       alert("Username atau password salah! (Gunakan admin / 1234)");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h2>Login ke Urban Task Manager</h2>
//       <p>u:admin pw:1234</p>
//       <form onSubmit={handleSubmit} style={styles.form}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//           style={styles.input}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={styles.input}
//         />
//         <button type="submit" style={styles.button}>Login</button>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     marginTop: "80px",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "10px",
//     width: "250px",
//   },
//   input: {
//     padding: "8px",
//     border: "1px solid #ccc",
//     borderRadius: "4px",
//   },
//   button: {
//     padding: "8px",
//     backgroundColor: "#007bff",
//     color: "white",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer",
//   },
// };

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } else {
      alert("Username atau password salah! (Gunakan admin / 1234)");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login ke Urban Task Manager</h2>
        <p>u: admin | pw: 1234</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
