import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "Dhaksa M";
  const description =
    searchParams.get("description") ??
    "Cybersecurity Engineer & Secure Systems Developer";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0a0a0a",
          padding: "60px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "#166534",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f0fdf4",
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            D
          </div>
          <span
            style={{
              color: "#fafafa",
              fontSize: "24px",
              fontWeight: 600,
            }}
          >
            dhaksa.dev
          </span>
        </div>
        <div
          style={{
            color: "#fafafa",
            fontSize: "48px",
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: "16px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "#a1a1aa",
            fontSize: "24px",
            lineHeight: 1.4,
          }}
        >
          {description}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
