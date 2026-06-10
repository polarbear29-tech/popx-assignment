import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="mobile-screen">
      <div style={{ marginTop: "500px" }}>
        <h1>Welcome to PopX</h1>

        <p style={{ marginTop: "10px", marginBottom: "25px" }}>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <button className="primary-btn" onClick={() => navigate("/register")}>
          Create Account
        </button>

        <button
          className="secondary-btn"
          style={{ marginTop: "12px" }}
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;