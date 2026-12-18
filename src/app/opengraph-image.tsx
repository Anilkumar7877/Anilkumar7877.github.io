import { ImageResponse } from "next/og";
import { portfolioContent } from "@/data/content";
import { title } from "./site";

export const alt = title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function PortfolioCard() {
  const { name, role } = portfolioContent.personal;
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      background: "linear-gradient(125deg, #080808 55%, #193630)",
      color: "#ededed", padding: 84,
    }}>
      <div style={{ fontSize: 26, letterSpacing: 6, color: "#94e6c8" }}>
        ENGINEERING PORTFOLIO
      </div>
      <div style={{ fontSize: 122, letterSpacing: -6, marginTop: 92 }}>{name}</div>
      <div style={{ fontSize: 48, color: "#c4ceca" }}>{role}</div>
      <div style={{ marginTop: "auto", fontSize: 28, color: "#94e6c8" }}>
        FastAPI · Next.js · Real-time AI
      </div>
    </div>,
    size,
  );
}
