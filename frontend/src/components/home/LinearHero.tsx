export function LinearHero() {
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "4rem 1rem",
        rowGap: "3rem",
      }}
    >
      <div
        style={{
          border: "1px solid #3f3f46",
          borderRadius: "16px",
          padding: "2.5rem 3rem",
          maxWidth: "56rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          rowGap: "1.75rem",
          backgroundColor: "rgba(24,24,27,0.85)",
          boxShadow: "0 18px 45px rgba(0,0,0,0.6)",
        }}
      >
        <h1
          style={{
            maxWidth: "48rem",
            fontSize: "2rem",
            fontWeight: 600,
            lineHeight: 1.12,
            color: "#ffffff",
          }}
        >
          The AI systems portfolio of Mohammad Amiri
        </h1>
        <p
          style={{
            maxWidth: "40rem",
            fontSize: "0.95rem",
            color: "#9ca3af",
          }}
        >
          Purpose-built for ML, NLP, RAG, and observability. Designed to showcase real systems.
        </p>
      </div>
    </section>
  );
}
