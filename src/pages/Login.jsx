import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    navigate("/account");
  };

  return (
    <div className="mobile-screen">
      <h1 style={{ marginTop: "35px" }}>
        Signin to your
        <br />
        PopX account
      </h1>

      <p style={{ marginTop: "12px", marginBottom: "30px" }}>
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <div className="input-box">
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button className="primary-btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;