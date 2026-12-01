import type {Config} from "tailwindcss";
const config:Config={content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],theme:{extend:{
 fontFamily:{sans:["system-ui","-apple-system","Segoe UI","Tahoma","Arial","sans-serif"]},
 colors:{night:"#050b14",navy:"#0a1626",pitch:"#16a34a",pitchlight:"#22c55e",gold:"#f5c542",golddark:"#b8860b"},
 boxShadow:{glow:"0 0 24px rgba(34,197,94,.35)",goldglow:"0 0 24px rgba(245,197,66,.45)",epicglow:"0 0 28px rgba(168,85,247,.55)"},
}},plugins:[]};
export default config;
