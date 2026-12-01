import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#17231d', leaf: '#315c43', cream: '#f7f5ef', sand: '#e9e5d9' } } }, plugins: [] };
export default config;
