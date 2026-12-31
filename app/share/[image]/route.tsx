import { ImageResponse } from "next/og";

import { circuits, lattice } from "@/components/geometry/lattice";
import { author, cardSize, covers, origin } from "@/lib/identity";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return covers.map(({ id }) => ({ image: `${id}.png` }));
}

function Pattern({ id }: { id: string }) {
  const grid = lattice(1200, 630, 86);
  const seed = Array.from(id).reduce(
    (value, char) => (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0,
    0,
  );

  return (
    <svg height="630" viewBox="0 0 1200 630" width="1200">
      <path d={grid.path} fill="none" stroke="#1c3e60" strokeWidth="1" />
      {circuits(grid, seed).map(({ points }, index) => {
        const last = points[points.length - 1];
        const d = points.map(({ x, y }) => `${x} ${y}`).join("L");

        return (
          <g key={index}>
            <path d={`M${d}`} fill="none" stroke="#227dd7" strokeWidth="2" />
            {points.map(({ x, y }, i) => (
              <circle key={i} cx={x} cy={y} fill="#54b4ff" r={3} />
            ))}
            <circle
              cx={last.x}
              cy={last.y}
              fill="#238bff"
              opacity=".15"
              r={17}
            />
            <circle cx={last.x} cy={last.y} fill="#91dbff" r={5} />
          </g>
        );
      })}
    </svg>
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ image: string }> },
) {
  const { image } = await params;
  const cover = covers.find(({ id }) => image === `${id}.png`);

  if (!cover) return new Response(null, { status: 404 });

  const { title, caption, id } = cover;
  const home = id === "home";

  return new ImageResponse(
    (
      <div
        style={{
          ...cardSize,
          display: "flex",
          backgroundImage: "linear-gradient(110deg, #030609, #072445)",
          color: "#f8fafc",
        }}
      >
        <Pattern id={id} />
        <div
          style={{
            ...cardSize,
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "space-between",
            backgroundImage:
              "linear-gradient(90deg, #030609 0%, #030609 43%, rgba(3,6,9,0.9) 57%, rgba(3,6,9,0) 94%)",
            padding: "62px 74px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
            <svg height="56" viewBox="0 0 40 40" width="56">
              <rect fill="#10151d" height="40" rx="9" width="40" />
              <path
                d="M6 11h6a4.5 4.5 0 0 1 0 9H6m6 0h1a4.5 4.5 0 0 1 0 9H6V11"
                fill="none"
                stroke="#f8fafc"
                strokeLinejoin="round"
                strokeWidth="3.2"
              />
              <path
                d="M21 30V11l6.5 11L34 11v19"
                fill="none"
                stroke="#369bff"
                strokeLinejoin="round"
                strokeWidth="3.2"
              />
            </svg>
            <span style={{ marginLeft: 19 }}>
              {origin.hostname.replace("www.", "")}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", width: 790 }}>
            <div
              style={{
                fontSize: title.length > 21 ? 68 : 86,
                letterSpacing: -3,
                lineHeight: 1.06,
                fontWeight: 700,
              }}
            >
              {title}
            </div>
            <div style={{ fontSize: 36, color: "#55abff", marginTop: 24 }}>
              {caption}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 26,
              color: "#b4c2d4",
            }}
          >
            <div
              style={{
                width: 46,
                height: 3,
                backgroundColor: "#369bff",
                marginRight: 18,
              }}
            />
            {home ? "Distributed Systems · AI Engineering" : author}
          </div>
        </div>
      </div>
    ),
    cardSize,
  );
}
