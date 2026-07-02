import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:    '#D32F2F',
        secondary:  '#FFC107',
        accent:     '#4CAF50',
        site: {
          bg:      '#121212',
          surface: '#1E1E1E',
          border:  '#2A2A2A',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #FFC107, #FF8F00)',
        'red-gradient':  'linear-gradient(135deg, #D32F2F, #B71C1C)',
      },
    },
  },
  plugins: [],
}

export default config
