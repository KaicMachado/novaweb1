import type { Config } from "tailwindcss";

// Identidade visual NOVAWEB — marrom escuro, terracota/nude e bege claro.
// Cores e fontes centralizadas aqui para que os componentes nunca usem hex direto.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#3D2620", // marrom escuro — texto, fundo de destaque
          darker: "#2B1B17", // variação mais escura, usada em gradientes/hover
          terracotta: "#C89B7B", // terracota/nude — cor de acento principal
          terracottaLight: "#DAB99C", // tom mais claro do acento, hover/detalhes
          beige: "#EDEAE4", // bege claro — fundo padrão do site
          cream: "#F7F5F1", // variação mais clara do bege, cards/seções alternadas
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
