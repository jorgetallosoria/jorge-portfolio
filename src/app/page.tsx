"use client";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#000",
        color: "#fff",
        fontFamily: "system-ui, Arial, sans-serif",
        letterSpacing: "0.2em",
      }}
    >
      <h1 style={{ fontSize: "clamp(28px, 6vw, 72px)" }}>JORGE TALLO</h1>
    </main>
  );
}
