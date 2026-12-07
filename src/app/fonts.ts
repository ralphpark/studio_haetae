import { Inter, Koulen, Roboto_Mono } from "next/font/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const koulen = Koulen({ weight: "400", variable: "--font-koulen", subsets: ["latin"] });
const robotoMono = Roboto_Mono({ variable: "--font-roboto-mono", subsets: ["latin"] });

export const fontVars = `${inter.variable} ${koulen.variable} ${robotoMono.variable}`;
