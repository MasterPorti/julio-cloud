import { Pixelify_Sans } from "next/font/google";
import VoxelArtDisplay from "./VoxelArtDisplay";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const R = "#e74c3c"; // Rojo
const _ = ""; // Transparente
const heartGrid = [
  [_, _, R, R, _, _, R, R, _, _],
  [_, R, R, R, R, R, R, R, R, _],
  [_, R, R, R, R, R, R, R, R, _],
  [_, R, R, R, R, R, R, R, R, _],
  [_, _, R, R, R, R, R, R, _, _],
  [_, _, _, R, R, R, R, _, _, _],
  [_, _, _, _, R, R, _, _, _, _],
];

export default function HeroDisplay() {
  return (
    <div className="w-full min-h-[50vh] bg-[#008081] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#c0c0c0] border-2 border-black">
        <h1
          className={`${pixelify.className} text-white text-center bg-[#000181] text-sm sm:text-base md:text-lg px-2 py-1`}
        >
          Welcome to Julio Cloud
        </h1>
        <span className={`${pixelify.className} p-3 sm:p-4 block text-xs sm:text-sm md:text-base text-center`}>
          En un mundo donde la IA se está apoderando de todo, las interfaces
          están siendo reemplazadas por un chat. En un mundo donde todo está
          siendo un prompt, ¿por qué hacer una interfaz, una app o un website?
          Por eso estoy aquí, por eso me gusta lo que hago: ese reto actual me
          fascina.
        </span>
        <div className="w-full flex justify-center pb-2">
          <VoxelArtDisplay grid={heartGrid} width="80px" height="80px" />
        </div>
      </div>
    </div>
  );
}
