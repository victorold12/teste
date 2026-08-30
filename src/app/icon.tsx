import { ImageResponse } from "next/og";

// necessário para o export estático (npm run export) gerar o ícone em build
export const dynamic = "force-static";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Marca de precisão: quatro pontos, uma referência ao ecossistema. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0b0c0e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: 18,
            height: 18,
            gap: 2,
          }}
        >
          {["#4285f4", "#ea4335", "#fbbc05", "#34a853"].map((c) => (
            <div key={c} style={{ width: 8, height: 8, background: c, borderRadius: 8 }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
