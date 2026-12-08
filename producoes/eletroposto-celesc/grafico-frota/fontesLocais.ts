// Nunito Sans (a fonte do CERTI) carregada de arquivos locais em public/fonts/nunito-sans/ (@fontsource, licença OFL).
// Mesmo desenho do design system; serve para renderizar sem acesso ao Google Fonts.
import { continueRender, delayRender, staticFile } from "remotion";

const pesos = [300, 600, 700, 800, 900];

if (typeof document !== "undefined") {
  const h = delayRender("Nunito Sans local");
  Promise.all(
    pesos.map((w) => {
      const face = new FontFace("Nunito Sans", `url(${staticFile(`fonts/nunito-sans/nunito-sans-latin-${w}-normal.woff2`)}) format("woff2")`, { weight: String(w), style: "normal" });
      return face.load().then((f) => document.fonts.add(f));
    }),
  )
    .then(() => continueRender(h))
    .catch(() => continueRender(h));
}
