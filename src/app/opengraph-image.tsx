import { ImageResponse } from "next/og";

export const alt =
  "JS Practice Lab — 100 JavaScript exercises, all unlocked, no sign-up";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#08090A",
          color: "#F7F8F8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "10px",
              backgroundColor: "#5E6AD2",
              color: "#FFFFFF",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            {"</>"}
          </div>
          <div
            style={{
              fontSize: "26px",
              letterSpacing: "4px",
              color: "#9AA3E8",
              fontWeight: 600,
            }}
          >
            JS PRACTICE LAB
          </div>
        </div>
        <div
          style={{
            width: "64px",
            height: "4px",
            marginTop: "44px",
            backgroundColor: "#5E6AD2",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "28px",
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-1px",
          }}
        >
          <span>100 JavaScript exercises,</span>
          <span>all unlocked.</span>
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: "28px",
            color: "#8A8F98",
            lineHeight: 1.4,
          }}
        >
          559 automated tests · in-browser editor · hints &amp; explained
          solutions · no sign-up
        </div>
        <div
          style={{
            marginTop: "44px",
            fontSize: "24px",
            color: "#62666D",
          }}
        >
          Built by Naveen Pramuditha · naveenpramuditha.com
        </div>
      </div>
    ),
    { ...size },
  );
}
