import { ImageResponse } from "next/og";

export const alt = "Hasmat Patel — Senior Frontend Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#faf9f6",
          color: "#0c0c0c",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          border: "16px solid #0c0c0c",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "9999px",
                backgroundColor: "#ff4d1c",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              Hasmat Patel
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: "10px 18px",
              border: "2px solid #0c0c0c",
            }}
          >
            8+ Years · Ahmedabad, IN
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 700,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Senior Frontend</span>
            <span style={{ color: "#ff4d1c" }}>Developer &amp; UI.</span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#525252",
              fontWeight: 500,
              maxWidth: "860px",
            }}
          >
            Building fast, accessible React.js, Next.js &amp; WordPress interfaces.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(12,12,12,0.14)",
            paddingTop: "28px",
            fontSize: "22px",
            fontWeight: 600,
          }}
        >
          <span>React · Next.js · TypeScript · WordPress</span>
          <span style={{ color: "#ff4d1c" }}>hasmat.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
