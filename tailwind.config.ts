import type { Config } from "tailwindcss";

// Identidade visual NOVAWEB — tema escuro com acentos laranja e azul.
// Cores e fontes centralizadas aqui para que os componentes nunca usem hex direto.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0A0A0A", // preto suave — fundo padrão do site
          surface: "#141414", // superfície elevada — cards e caixas
          surfaceAlt: "#1C1C1E", // variação p/ hover e seções de destaque
          border: "#2A2A2E", // bordas sutis sobre fundo escuro
          text: "#F5F5F5", // texto principal claro
          muted: "#A1A1AA", // texto secundário / apoio
          orange: "#FCA902", // acento laranja (ações, labels)
          orangeLight: "#FFBB3C", // tom mais claro do laranja, hover/detalhes
          blue: "#0192FD", // acento azul (ícones, destaques)
          blueLight: "#3FACFF", // tom mais claro do azul, hover/detalhes
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"], // títulos bold/condensados
        body: ["var(--font-body)", "sans-serif"], // texto corrido, leve
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      borderRadius: {
        blob: "42% 58% 65% 35% / 45% 40% 60% 55%",
      },
      keyframes: {
        blobMove: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(3%, -4%) scale(1.05)" },
          "66%": { transform: "translate(-3%, 3%) scale(0.97)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        blobMove: "blobMove 18s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
