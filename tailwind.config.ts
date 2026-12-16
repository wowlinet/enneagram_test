import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: 'var(--ink)',
        body: 'var(--body)',
        action: 'var(--action)',
        rust: 'var(--rust)',
        line: 'var(--line)',
        sage: 'var(--sage)',
        paper: 'var(--paper)',
        cream: 'var(--cream)',
        sand: 'var(--sand)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'lg': '8px',
      },
    },
  },
  plugins: [],
}
export default config