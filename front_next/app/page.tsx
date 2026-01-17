
// export default async function Home() {
//   const apiUrl =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

//   const res = await fetch(apiUrl, { cache: "no-store" });
//   const data = await res.json();

//   return (
//     <main style={{ padding: "40px", fontFamily: "Arial" }}>
//       <h1>Next.js + FastAPI</h1>

//       <pre
//         style={{
//           background: "#f4f4f4",
//           padding: "15px",
//           borderRadius: "8px",
//           marginTop: "20px",
//         }}
//       >
//         {JSON.stringify(data, null, 2)}
//       </pre>
//     </main>
//   );
// }

export default async function Home() {
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const res = await fetch(apiUrl, { cache: "no-store" });
  const data = await res.json();

  return (
    <main
      style={{
        padding: "50px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f0f4f8",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          color: "#1f2937",
          fontSize: "36px",
          fontWeight: "700",
          textAlign: "center",
        }}
      >
        🚀 Next.js + FastAPI
      </h1>

      <p
        style={{
          textAlign: "center",
          fontSize: "18px",
          color: "#4b5563",
          marginTop: "10px",
        }}
      >
        Backend API Response:
      </p>

      <pre
        style={{
          backgroundColor: "#111827",
          color: "#facc15",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "25px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
          overflowX: "auto",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}
