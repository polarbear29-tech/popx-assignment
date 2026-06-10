import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("Yes");

  const handleCreateAccount = () => {
    if (!fullName || !phone || !email || !password) {
      alert("Please fill all required fields");
      return;
    }

    navigate("/account");
  };

  return (
    <div className="mobile-screen">
      <h1 style={{ marginTop: "10px", marginBottom: "30px" }}>
        Create your
        <br />
        PopX account
      </h1>

      <div className="input-box">
        <label>Full Name*</label>
        <input
          type="text"
          placeholder="Enter full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Phone number*</label>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Email address*</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Password*</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="input-box">
        <label>Company name</label>
        <input
          type="text"
          placeholder="Enter company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <p style={{ color: "#1d2226", fontSize: "16px", marginBottom: "10px" }}>
        Are you an Agency?*
      </p>

      <div style={{ display: "flex", gap: "30px", marginBottom: "120px" }}>
        <label>
          <input
            type="radio"
            name="agency"
            value="Yes"
            checked={agency === "Yes"}
            onChange={(e) => setAgency(e.target.value)}
          />{" "}
          Yes
        </label>

        <label>
          <input
            type="radio"
            name="agency"
            value="No"
            checked={agency === "No"}
            onChange={(e) => setAgency(e.target.value)}
          />{" "}
          No
        </label>
      </div>

      <button className="primary-btn" onClick={handleCreateAccount}>
        Create Account
      </button>
    </div>
  );
}

export default Register;