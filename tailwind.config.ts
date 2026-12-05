import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx","./components/**/*.tsx"],
 theme:{ extend:{ colors:{ ink:"#171A18", ivory:"#F5F2EB", gold:"#B08D3C", stone:"#85847D" },
  fontFamily:{ serif:["var(--font-serif)","serif"], sans:["var(--font-sans)","sans-serif"] },
  letterSpacing:{ wide2:"0.22em" } } }, plugins:[] } satisfies Config;
