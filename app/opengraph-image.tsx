import { ImageResponse } from "next/og";

export const alt =
  "Prashant Singh Mandal — Video Editor, Developer & Cloud Enthusiast";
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
          padding: "64px",
          background:
            "radial-gradient(circle at 82% 24%, rgba(198,255,61,0.18), transparent 42%), radial-gradient(circle at 18% 80%, rgba(123,92,255,0.26), transparent 45%), #0B0A10",
          color: "#F4F1EA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(198,255,61,0.45)",
              backgroundColor: "#15131D",
              fontSize: 18,
              color: "#C6FF3D",
              letterSpacing: "0.12em",
            }}
          >
            <span>AWS STUDENT BUILDER GROUP • RUNGTA UNIVERSITY</span>
          </div>

          {/* Inline simplified astronaut mark */}
          <svg width="96" height="96" viewBox="0 0 160 160" fill="none">
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="#15131D"
              stroke="#7B5CFF"
              strokeWidth="4"
            />
            <path
              d="M36 126 C26 126 20 119 20 110 C20 102 26 96 34 95 C37 84 48 77 60 79 C67 70 82 69 91 77 C101 73 114 78 118 89 C128 89 136 97 136 107 C136 118 128 126 116 126 Z"
              fill="#F4F1EA"
              stroke="#0B0A10"
              strokeWidth="4"
            />
            <rect
              x="61"
              y="72"
              width="38"
              height="32"
              rx="14"
              fill="#F4F1EA"
              stroke="#0B0A10"
              strokeWidth="4"
            />
            <path
              d="M53 56 C53 36 107 36 107 56"
              stroke="#C6FF3D"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle
              cx="80"
              cy="54"
              r="21"
              fill="#F4F1EA"
              stroke="#0B0A10"
              strokeWidth="4"
            />
            <rect
              x="66"
              y="45"
              width="28"
              height="17"
              rx="8.5"
              fill="#1E1B2A"
              stroke="#7B5CFF"
              strokeWidth="2.5"
            />
            <circle cx="75" cy="53" r="2.2" fill="#C6FF3D" />
            <circle cx="85" cy="53" r="2.2" fill="#C6FF3D" />
            <rect x="51" y="46" width="10" height="18" rx="5" fill="#C6FF3D" />
            <rect x="99" y="46" width="10" height="18" rx="5" fill="#C6FF3D" />
          </svg>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#F4F1EA",
            }}
          >
            Prashant Singh Mandal
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#9A97A8",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span style={{ color: "#C6FF3D" }}>Video Editor</span>
            <span>•</span>
            <span style={{ color: "#F4F1EA" }}>Developer</span>
            <span>•</span>
            <span style={{ color: "#7B5CFF" }}>Cloud Enthusiast</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(244,241,234,0.14)",
            paddingTop: "22px",
            fontSize: 20,
            color: "#9A97A8",
          }}
        >
          <span>B.Tech CSE • Chhattisgarh, India</span>
          <span style={{ color: "#FF5C7A" }}>prashaanttt@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
