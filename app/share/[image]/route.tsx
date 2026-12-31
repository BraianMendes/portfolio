import { ImageResponse } from "next/og";

import { circuits, lattice } from "@/components/geometry/lattice";
import { author, cardSize, covers, origin } from "@/lib/identity";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return covers.map(({ id }) => ({ image: `${id}.png` }));
}

// Each cover takes a still from the site's lattice. Keep light off the text.
function Pattern({ id }: { id: string }) {
  const grid = lattice(cardSize.width, cardSize.height, 86);
  const seed = Array.from(id).reduce(
    (value, char) => (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0,
    0,
  );

  return (
    <svg height="630" viewBox="0 0 1200 630" width="1200">
      <defs>
        <linearGradient id="glass" x1="0%" x2="100%" y1="0%" y2="95%">
          <stop offset="0%" stopColor="#229bff" stopOpacity=".7" />
          <stop offset="64%" stopColor="#006bef" stopOpacity=".14" />
          <stop offset="100%" stopColor="#58ccff" stopOpacity=".51" />
        </linearGradient>
      </defs>
      <path d={grid.path} fill="none" stroke="#173652" strokeWidth="1" />
      {circuits(grid, seed).map(({ points }, index) => (
        <path
          key={index}
          d={`M${points.map(({ x, y }) => `${x} ${y}`).join("L")}`}
          fill="none"
          stroke="#286db1"
          strokeWidth="1.4"
        />
      ))}
      <path
        d="M955 100V550 M752 225v181 M1158 225v181"
        stroke="#389bff"
        strokeDasharray="4 7"
        strokeWidth="1.6"
      />
      {[400, 316, 232].map((y, index) => (
        <g key={y} transform={`translate(955,${y})`}>
          <path
            d="M-202 0L0 -116L202 0L0 116Z"
            fill="#031831"
            fillOpacity=".76"
          />
          <path
            d="M-202 0L0 -116L202 0L0 116Z"
            fill="url(#glass)"
            stroke={index === 2 ? "#68c7ff" : "#228eff"}
            strokeWidth="2.5"
          />
          <path
            d="M-101 -58L101 58 M101 -58L-101 58 M-101 58H101 M-101 -58H101"
            fill="none"
            opacity=".55"
            stroke="#69bdff"
            strokeWidth="1.5"
          />
          {[-202, 0, 202].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={x === 0 ? 116 : 0}
              fill="#b4ecff"
              r={5}
            />
          ))}
        </g>
      ))}
      <circle cx="955" cy="232" fill="#36aeff" opacity=".19" r="24" />
      <circle cx="955" cy="232" fill="#77d6ff" opacity=".65" r="12" />
      <circle cx="955" cy="232" fill="white" r="6" />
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
              "linear-gradient(90deg, #030609 0%, #030609 43%, rgba(3,6,9,0.9) 53%, rgba(3,6,9,0) 70%)",
            padding: "60px 68px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 32 }}>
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
          <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
            <div
              style={{
                fontSize: title.length > 26 ? 61 : title.length > 16 ? 72 : 88,
                letterSpacing: -3,
                lineHeight: 1.06,
                fontWeight: 700,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: caption.length > 32 ? 32 : 35,
                color: "#55abff",
                marginTop: 24,
              }}
            >
              {caption}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 30,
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
    {
      ...cardSize,
      headers: {
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      },
    },
  );
}
