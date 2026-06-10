function Account() {
  return (
    <div className="mobile-screen" style={{ padding: 0 }}>
      <div
        style={{
          background: "#fff",
          padding: "25px 20px",
          borderBottom: "1px solid #eee",
        }}
      >
        <h2 style={{ fontSize: "20px", fontWeight: "500" }}>
          Account Settings
        </h2>
      </div>

      <div style={{ padding: "30px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
            style={{
              width: "76px",
              height: "76px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>
            <h3 style={{ fontSize: "18px", color: "#1d2226" }}>Marry Doe</h3>
            <p style={{ color: "#1d2226", fontSize: "16px", marginTop: "4px" }}>
              Marry@Gmail.Com
            </p>
          </div>
        </div>

        <p
          style={{
            color: "#1d2226",
            fontSize: "16px",
            marginTop: "30px",
            lineHeight: "1.6",
          }}
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam.
        </p>

        <hr
          style={{
            marginTop: "28px",
            border: "none",
            borderTop: "1px dashed #cbcbcb",
          }}
        />
      </div>
    </div>
  );
}

export default Account;