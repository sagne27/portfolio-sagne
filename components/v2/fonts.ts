import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Polices de la version 2, hébergées sur le site par next/font.
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-v2-head", weight: ["500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-v2-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-v2-mono", weight: ["400", "500"] });

export const v2Fonts = `${head.variable} ${sans.variable} ${mono.variable}`;
