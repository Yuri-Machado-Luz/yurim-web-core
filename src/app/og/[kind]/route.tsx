import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

/**
 * OG images geradas com next/og (Satori), replicando o design dos PNGs
 * estáticos anteriores sem a foto: fundo em grade, anéis vermelhos com
 * logo, nome em Fraunces e cargo em Inter.
 *
 * As URLs públicas continuam as mesmas (/og/portfolio.png, /og/sobre.png,
 * …): o sufixo .png chega no segmento e é removido aqui.
 */

const TITLES = {
  portfolio: null,
  blog: "Blog",
  sobre: "Sobre",
  projetos: "Projetos",
  contato: "Contato",
} as const;

type OgKind = keyof typeof TITLES;

const WIDTH = 1200;
const HEIGHT = 630;
const BACKGROUND = "#050404";
const PANEL = "#f7f7f5";
const PRIMARY = "#e82828";

const FONT_FILES = {
  fraunces:
    "node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff",
  inter: "node_modules/@fontsource/inter/files/inter-latin-500-normal.woff",
} as const;

// Fallback caso os arquivos não estejam no deploy (file tracing da Vercel
// nem sempre inclui os symlinks do pnpm em node_modules).
const FONT_CDN = {
  fraunces:
    "https://cdn.jsdelivr.net/fontsource/fonts/fraunces@5.3.2/latin-700-normal.woff",
  inter:
    "https://cdn.jsdelivr.net/fontsource/fonts/inter@5.3.2/latin-500-normal.woff",
} as const;

type OgFont = {
  name: string;
  data: Buffer | ArrayBuffer;
  weight: 500 | 700;
  style: "normal";
};

async function loadFont(
  file: string,
  cdnUrl: string,
): Promise<Buffer | ArrayBuffer> {
  try {
    return await readFile(join(process.cwd(), file));
  } catch {
    const res = await fetch(cdnUrl, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Fonte ${cdnUrl}: ${res.status}`);
    return res.arrayBuffer();
  }
}

let fontsPromise: Promise<OgFont[] | undefined> | undefined;

function loadFonts(): Promise<OgFont[] | undefined> {
  fontsPromise ??= (async () => {
    try {
      const [fraunces, inter] = await Promise.all([
        loadFont(FONT_FILES.fraunces, FONT_CDN.fraunces),
        loadFont(FONT_FILES.inter, FONT_CDN.inter),
      ]);

      return [
        { name: "Fraunces", data: fraunces, weight: 700, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ] satisfies OgFont[];
    } catch {
      // Sem as fontes o Satori usa a fonte padrão; a imagem continua válida.
      fontsPromise = undefined;
      return undefined;
    }
  })();

  return fontsPromise;
}

function gridBackground(lineColor: string): React.CSSProperties {
  return {
    backgroundImage: [
      `linear-gradient(to right, ${lineColor} 1px, transparent 1px)`,
      `linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
    ].join(", "),
    backgroundSize: "36px 36px",
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  const { kind: rawKind } = await params;
  const kind = rawKind.replace(/\.png$/, "") as OgKind;

  // Allowlist fechada: `in` aceitaria chaves do protótipo
  // (toString/constructor/__proto__) e a rota respondia 500.
  if (!Object.hasOwn(TITLES, kind)) {
    return new Response("Not found", { status: 404 });
  }

  const title = TITLES[kind];
  const split = title !== null;
  const fonts = await loadFonts();

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: BACKGROUND,
        fontFamily: "Inter",
        overflow: "hidden",
      }}
    >
      {/* Grade sobre o fundo escuro */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: WIDTH,
          height: HEIGHT,
          ...gridBackground("rgba(255, 255, 255, 0.05)"),
        }}
      />

      {/* Painel claro à direita (páginas internas) */}
      {split ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 480,
            height: HEIGHT,
            backgroundColor: PANEL,
            ...gridBackground("rgba(5, 4, 4, 0.06)"),
          }}
        />
      ) : null}

      {/* Título da página */}
      {title ? (
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 72,
            display: "flex",
            fontFamily: "Fraunces",
            fontSize: 76,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          {title}
        </div>
      ) : null}

      {/* Anéis + logo onde ficava a foto */}
      <div
        style={{
          position: "absolute",
          top: 25,
          left: 770,
          width: 420,
          height: 420,
          borderRadius: "50%",
          border: `2px solid ${PRIMARY}59`,
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 55,
          left: 800,
          width: 360,
          height: 360,
          borderRadius: "50%",
          border: `2px solid ${PRIMARY}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Mesmo path do Logo.tsx / text-logo-{dark,light}.svg */}
        <svg
          width="270"
          height="135"
          viewBox="-8 -8 484 242"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M348.764 222V91.4645M348.764 91.4645L442.573 4.00005V91.4645V222M348.764 91.4645L254.954 4.00005V163.95C254.954 222 208.05 222 208.05 222L157.896 222M157.896 222L4.00016 222V179.19M157.896 222L157.896 125.735M464 146.796H350.808M327.337 146.796H348.764M157.896 125.735V4M157.896 125.735L80.7951 125.735C4.00012 125.735 4.00012 95.3011 4.00012 64.8674V4.00005"
            stroke={split ? "#3B1010" : "#CDB7B7"}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Cargo + nome */}
      <div
        style={{
          position: "absolute",
          left: 72,
          bottom: 56,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 34,
            fontWeight: 500,
            color: "#ffffff",
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: PRIMARY,
              display: "flex",
            }}
          />
          Full-Stack Developer
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Fraunces",
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1,
            color: "#ffffff",
          }}
        >
          Yuri Machado
          <span
            style={{
              marginLeft: 20,
              color: split ? BACKGROUND : "#ffffff",
            }}
          >
            Luz
          </span>
        </div>
      </div>
    </div>,
    {
      width: WIDTH,
      height: HEIGHT,
      fonts,
      headers: {
        "Cache-Control":
          "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    },
  );
}
