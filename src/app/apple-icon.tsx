import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const LOGO_PATH =
  "M177.205 196V114.565M177.205 114.565L213.671 60V114.565V196M177.205 114.565L140.74 60V159.785C140.74 196 122.507 196 122.507 196L94.5 196M94.5 196L45 196V169.293M94.5 196L94.5 135.945M222 149.084H178M168.876 149.084H177.205M94.5 135.945V60M94.5 135.945L69.7008 135.945C45 135.945 45 116.958 45 97.9723V60";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1b0505",
      }}
    >
      <svg width="150" height="150" viewBox="0 0 256 256" fill="none">
        <path
          d={LOGO_PATH}
          stroke="#f64646"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    size,
  );
}
