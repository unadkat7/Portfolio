import { ImageResponse } from "next/og";

export const alt = "Jay Unadkat — aspiring AI engineer and software developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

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
          background: "#050505",
          color: "#eff3f0",
          padding: "62px 76px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            borderBottom: "1px solid #29343b",
            paddingBottom: 26,
          }}
        >
          <span>JAY UNADKAT</span>
          <span style={{ color: "#e2ba46" }}>PROJECTS & BUILD NOTES</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 77,
            lineHeight: 1.08,
            letterSpacing: -4,
          }}
        >
          <span>AI ENGINEER.</span>
          <span style={{ color: "#c9ef65" }}>IN THE MAKING.</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            borderTop: "1px solid #29343b",
            paddingTop: 24,
            color: "#a4afb3",
          }}
        >
          <span>AI agents · Backend systems · Software</span>
          <span>Gandhinagar, India</span>
        </div>
      </div>
    ),
    size,
  );
}
