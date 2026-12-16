import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

/**
 * OG images geradas com next/og (Satori), replicando o design dos PNGs
 * estáticos anteriores sem a foto: fundo em grade, anéis vermelhos com
 * monograma, nome em Fraunces e cargo em Inter.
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

type OgFont = {
  name: string;
  data: Buffer;
  weight: 500 | 700;
  style: "normal";
};

let fontsPromise: Promise<OgFont[] | undefined> | undefined;

function loadFonts(): Promise<OgFont[] | undefined> {
  fontsPromise ??= (async () => {
    try {
      const [fraunces, inter] = await Promise.all([
        readFile(join(process.cwd(), FONT_FILES.fraunces)),
        readFile(join(process.cwd(), FONT_FILES.inter)),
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

  if (!(kind in TITLES)) {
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

      {/* Anéis + monograma onde ficava a foto */}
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
          fontFamily: "Fraunces",
          fontSize: 120,
          fontWeight: 700,
          color: split ? BACKGROUND : "#ffffff",
        }}
      >
        YM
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
