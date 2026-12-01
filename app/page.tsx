
export default function Home() {
  return (
    <main style={{
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
      background: "#f8f7f3",
      minHeight: "100vh"
    }}>
      <h1 style={{fontSize: "36px", color: "#172554"}}>
        BAZAARLY
      </h1>

      <p style={{color: "#64748b"}}>
        Your Everyday Shopping Destination
      </p>

      <h2 style={{marginTop: "60px", fontSize: "28px"}}>
        Shop Smart. Live Better.
      </h2>

      <p>Discover quality products at great prices.</p>

      <button style={{
        background: "#172554",
        color: "white",
        padding: "14px 28px",
        border: "none",
        borderRadius: "8px",
        marginTop: "20px"
      }}>
        Explore Products
      </button>

      <p style={{marginTop: "80px", color: "#64748b"}}>
        Made for Pakistan 🇵🇰
      </p>
    </main>
  );
}
