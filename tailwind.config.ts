import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bone: "#DDD5C9", // fondo principal de las secciones editoriales
        blood: "#641F2B", // oxblood: titulares blackletter gigantes
        ink: "#171515", // negro: navegación, textos, fondos oscuros y fotos
        taupe: "#9B9189", // gris cálido: información secundaria (sobre negro) y el showroom
        smoke: "#5E5751", // el mismo gris cálido, más hondo, para texto chico sobre bone (se lee: 4.9:1)
      },
      fontFamily: {
        gothic: ['"UnifrakturCook"', '"Old English Text MT"', "serif"],
        sans: ['"Inter Variable"', '"Helvetica Neue"', "Helvetica", "Arial", "sans-serif"],
      },
      transitionTimingFunction: {
        cut: "cubic-bezier(.7,0,.2,1)",
        out: "cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
