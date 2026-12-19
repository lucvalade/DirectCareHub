import { ImageResponse } from "next/og";

export const runtime = "edge";

// Standard OpenGraph card dimensions (1200x630)
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#020617", // Deep Navy background
          padding: "60px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Background Ambient Glows */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "450px",
            height: "450px",
            borderRadius: "50%",
            backgroundColor: "rgba(124, 58, 237, 0.28)", // Violet glow
            filter: "blur(90px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-120px",
            left: "-80px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            backgroundColor: "rgba(2, 36, 187, 0.38)", // Deep Navy glow
            filter: "blur(100px)",
          }}
        />

        {/* Top Header: Badge & Regional Jurisdictions */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              padding: "10px 22px",
              borderRadius: "9999px",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: "#22d3ee", // Neon Cyan
              }}
            />
            <span
              style={{
                color: "#22d3ee",
                fontSize: "18px",
                fontWeight: 800,
                letterSpacing: "1px",
              }}
            >
              DIRECTCARE HUB
            </span>
          </div>

          <span
            style={{
              color: "#94a3b8",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Ontario CILT • BC CSIL • Alberta SMC
          </span>
        </div>

        {/* Hero Title & Description */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            zIndex: 10,
          }}
        >
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Self-Managed Attendant Care{" "}
            <span style={{ color: "#22d3ee" }}>Payroll & Compliance</span>
          </h1>

          <p
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Automated Payments Canada CPA 005 EFT direct deposits, CRA T4/PD7A tax filing,
            and offline-first 50m geofenced shift tracking. 100% eligible for regional administrative allowances.
          </p>
        </div>

        {/* Bottom Feature Badges & Domain */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "30px",
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            {["CPA Standard 005", "CRA T4 XML", "IndexedDB Offline", "50m GPS Geofence"].map(
              (badge) => (
                <div
                  key={badge}
                  style={{
                    backgroundColor: "rgba(2, 36, 187, 0.45)",
                    border: "1px solid rgba(34, 211, 238, 0.4)",
                    padding: "8px 18px",
                    borderRadius: "12px",
                    color: "#e2e8f0",
                    fontSize: "15px",
                    fontWeight: 700,
                  }}
                >
                  {badge}
                </div>
              )
            )}
          </div>

          <span
            style={{
              color: "#64748b",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            directcarehub.aiopenhouseconnect.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
