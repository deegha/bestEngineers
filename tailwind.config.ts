import type {Config} from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bgLight: "var(--color-bg-light)",
        bgDark: "var(--color-bg-dark)",
        textPrimary: "var(--color-text-primary)",
        textSecondary: "var(--color-text-secondary)",
        border: "var(--color-border)",
        white: "var(--color-white)",

        primary: "var(--color-primary)",
        primaryLight: "var(--color-primary-light)",
        secondary: "var(--color-secondary)",

        success: "var(--color-success)",
        error: "var(--color-error)",
        warning: "var(--color-warning)",
      },
      fontSize: {
        xxs: "9px",
        xs: "10px",
        sm: "12px",
        md: "17px",
        lg: "30px",
        xl: "40px",
      },
      fontWeight: {
        regular: "400",
        semiBold: "600",
        extraBold: "800",
      },
      keyframes: {
        appear: {
          "0%": {opacity: "0"},
          "100%": {opacity: "1"},
        },
      },
      animation: {
        appear: "appear 0.5s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
