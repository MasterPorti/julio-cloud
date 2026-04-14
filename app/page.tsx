"use client";

import { useState, useRef } from "react";
import { Pixelify_Sans } from "next/font/google";

import VoxelArtDisplay from "./components/VoxelArtDisplay";
import HeroDisplay from "./components/HeroDisplay";
import MainNav from "./components/MainNav";
import Image from "next/image";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const _ = ""; // Transparente

const C = "#fa5252";
const boxRedGrid = [
  [_, C, C, C, C, C, C, C, _, _],
  [_, C, C, C, C, C, C, C, _, _],
  [_, C, C, C, C, C, C, C, _, _],
  [_, C, C, C, C, C, C, C, _, _],
  [_, C, C, C, C, C, C, C, _, _],
  [_, C, C, C, C, C, C, C, _, _],
  [_, C, C, C, C, C, C, C, _, _],
];

const B = "#008081";
const boxBlueGrid = [
  [_, B, B, B, B, B, B, B, _, _],
  [_, B, B, B, B, B, B, B, _, _],
  [_, B, B, B, B, B, B, B, _, _],
  [_, B, B, B, B, B, B, B, _, _],
  [_, B, B, B, B, B, B, B, _, _],
  [_, B, B, B, B, B, B, B, _, _],
  [_, B, B, B, B, B, B, B, _, _],
];

const b = "#000181";
const boxDarkBlueGrid = [
  [_, b, b, b, b, b, b, b, _, _],
  [_, b, b, b, b, b, b, b, _, _],
  [_, b, b, b, b, b, b, b, _, _],
  [_, b, b, b, b, b, b, b, _, _],
  [_, b, b, b, b, b, b, b, _, _],
  [_, b, b, b, b, b, b, b, _, _],
  [_, b, b, b, b, b, b, b, _, _],
];

export default function Home() {
  const [option, setOption] = useState("about");
  const [gallery, setGallery] = useState<{ images: string[]; index: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [pendingOption, setPendingOption] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const changeSection = (newOption: string) => {
    if (newOption === option) return;
    setPendingOption(newOption);
    setLoading(true);
    setTimeout(() => {
      setOption(newOption);
      setLoading(false);
      setPendingOption(null);
      setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }, 600);
  };

  const openGallery = (images: string[], index: number) => {
    setGallery({ images, index });
  };

  const nextImage = () => {
    if (gallery && gallery.index < gallery.images.length - 1) {
      setGallery({ ...gallery, index: gallery.index + 1 });
    }
  };

  const prevImage = () => {
    if (gallery && gallery.index > 0) {
      setGallery({ ...gallery, index: gallery.index - 1 });
    }
  };

  return (
    <main className="text-xl">
      
      {/* Modal Visor de Imágenes estilo Windows XP */}
      {gallery && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setGallery(null)}
        >
          <div
            className={`${pixelify.className} bg-[#c0c0c0] border-2 border-black flex flex-col max-w-[95vw]`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Barra de título */}
            <div className="bg-gradient-to-r from-[#000181] to-[#1084d0] text-white px-2 py-1 flex justify-between items-center gap-2">
              <span className="text-sm sm:text-base truncate max-w-[200px] sm:max-w-none">
                {gallery.images[gallery.index].split("/").pop()} ({gallery.index + 1}/{gallery.images.length})
              </span>
              <button
                onClick={() => setGallery(null)}
                className="bg-[#c0c0c0] text-black w-6 h-6 text-sm border border-t-white border-l-white border-b-[#808080] border-r-[#808080] hover:bg-[#d4d4d4] flex items-center justify-center font-bold shrink-0"
              >
                ✕
              </button>
            </div>
            {/* Contenido de imagen */}
            <div className="bg-[#808080] p-2 flex items-center justify-center gap-2">
              {/* Botón anterior */}
              <button
                onClick={prevImage}
                disabled={gallery.index === 0}
                className={`bg-[#c0c0c0] text-black w-10 h-10 text-xl border-2 border-t-white border-l-white border-b-[#808080] border-r-[#808080] flex items-center justify-center shrink-0 ${
                  gallery.index === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-[#d4d4d4] cursor-pointer"
                }`}
              >
                ◀
              </button>
              <Image
                src={gallery.images[gallery.index]}
                alt="Vista previa"
                width={1200}
                height={800}
                className="h-[70vh] w-auto object-contain"
              />
              {/* Botón siguiente */}
              <button
                onClick={nextImage}
                disabled={gallery.index === gallery.images.length - 1}
                className={`bg-[#c0c0c0] text-black w-10 h-10 text-xl border-2 border-t-white border-l-white border-b-[#808080] border-r-[#808080] flex items-center justify-center shrink-0 ${
                  gallery.index === gallery.images.length - 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-[#d4d4d4] cursor-pointer"
                }`}
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      )}
      <MainNav currentSection={option} onSectionChange={changeSection} />
      <HeroDisplay />
      <div
        className={`${pixelify.className} flex gap-3 p-4 items-center text-4xl text-black/70`}
      >
        {option === "about" && <span>Sobre mí</span>}
        {option === "experience" && <span>Experiencia</span>}
        {option === "projects" && <span>Proyectos</span>}
        <VoxelArtDisplay
          grid={
            option === "about"
              ? boxRedGrid
              : option === "experience"
              ? boxBlueGrid
              : boxDarkBlueGrid
          }
          width="30px"
          height="30px"
        />
      </div>
      <div className="px-4 flex gap-2 flex-wrap">
        <div
          className="border border-black w-fit"
          onClick={() => changeSection("about")}
        >
          <button
            className={`${pixelify.className} ${
              option === "about" ? "bg-[#fa5252] text-white" : "bg-[#c0c0c0]"
            }  px-3 border border-t-white border-l-white cursor-pointer flex items-center gap-2 text-2xl`}
          >
            <div className="w-3 h-3 bg-[#fa5252]"></div>
            <span>Sobre mí</span>
          </button>
        </div>
        <div
          className="border border-black w-fit"
          onClick={() => changeSection("experience")}
        >
          <button
            className={`${pixelify.className} ${
              option === "experience"
                ? "bg-[#008081] text-white"
                : "bg-[#c0c0c0]"
            } px-3 border border-t-white border-l-white cursor-pointer flex items-center gap-2 text-2xl`}
          >
            <div className="w-3 h-3 bg-[#008081]"></div>
            <span>Experiencia</span>
          </button>
        </div>
        <div
          className="border border-black w-fit"
          onClick={() => changeSection("projects")}
        >
          <button
            className={`${pixelify.className} ${
              option === "projects"
                ? "bg-[#000181] text-white"
                : "bg-[#c0c0c0]"
            } px-3 border border-t-white border-l-white cursor-pointer flex items-center gap-2 text-2xl`}
          >
            <div className="w-3 h-3 bg-[#000181]"></div>
            <span>Proyectos</span>
          </button>
        </div>
      </div>
      <div ref={contentRef} className={`${pixelify.className}`}>
        {/* SKELETONS */}
        {loading && pendingOption === "about" && (
          <div className="p-4 animate-pulse">
            <div className="border-2 border-black mb-4">
              <div className="bg-[#000181] h-8"></div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="h-8 bg-[#808080]/30 w-3/4 mb-2"></div>
                <div className="h-6 bg-[#808080]/30 w-1/2 mb-2"></div>
                <div className="flex gap-4 mt-2">
                  <div className="h-4 bg-[#808080]/30 w-20"></div>
                  <div className="h-4 bg-[#808080]/30 w-20"></div>
                  <div className="h-4 bg-[#808080]/30 w-20"></div>
                </div>
              </div>
            </div>
            <div className="border-2 border-black">
              <div className="bg-[#008081] h-8"></div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="h-4 bg-[#808080]/30 w-full mb-2"></div>
                <div className="h-4 bg-[#808080]/30 w-full mb-2"></div>
                <div className="h-4 bg-[#808080]/30 w-3/4"></div>
              </div>
            </div>
          </div>
        )}

        {loading && pendingOption === "experience" && (
          <div className="p-4 animate-pulse">
            {[0, 1, 2].map((i) => (
              <div key={i} className="border-2 border-black mb-4">
                <div className={`${i === 0 ? "bg-[#000181]" : i === 1 ? "bg-[#008081]" : "bg-[#fa5252]"} h-8`}></div>
                <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                  <div className="h-5 bg-[#808080]/30 w-1/3 mb-3"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-[#808080]/30 w-full"></div>
                    <div className="h-4 bg-[#808080]/30 w-5/6"></div>
                    <div className="h-4 bg-[#808080]/30 w-4/5"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {loading && pendingOption === "projects" && (
          <div className="p-4 space-y-4 animate-pulse">
            {[0, 1].map((i) => (
              <div key={i} className="border-2 border-black">
                <div className={`${i === 0 ? "bg-[#fa5252]" : "bg-[#008081]"} h-8`}></div>
                <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                  <div className="flex gap-3 mb-3">
                    <div className="w-[200px] h-[113px] bg-[#808080]/30"></div>
                    <div className="w-[200px] h-[113px] bg-[#808080]/30"></div>
                  </div>
                  <div className="h-5 bg-[#808080]/30 w-full mb-2"></div>
                  <div className="h-5 bg-[#808080]/30 w-3/4 mb-3"></div>
                  <div className="space-y-2 mb-3">
                    <div className="h-4 bg-[#808080]/30 w-5/6"></div>
                    <div className="h-4 bg-[#808080]/30 w-4/5"></div>
                    <div className="h-4 bg-[#808080]/30 w-3/4"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-6 bg-[#000181]/50 w-16"></div>
                    <div className="h-6 bg-[#000181]/50 w-20"></div>
                    <div className="h-6 bg-[#000181]/50 w-16"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SOBRE MÍ */}
        {!loading && option === "about" && (
          <div className="p-4">
            <div className="border-2 border-black mb-4">
              <div className="bg-[#000181] text-white px-2 py-1 text-xl">
                perfil.exe
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <h2 className="text-3xl text-[#000181]">Julio Morales Guerra</h2>
                <p className="text-xl text-[#008081]">
                  Software Engineer | Full Stack & Cloud Infrastructure
                </p>
                <div className="flex gap-4 mt-2 flex-wrap text-lg">
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#fa5252]"></div> México
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#008081]"></div> LinkedIn
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-[#000181]"></div> GitHub
                  </span>
                </div>
              </div>
            </div>

            <div className="border-2 border-black">
              <div className="bg-[#008081] text-white px-2 py-1 text-xl">
                RESUMEN PROFESIONAL
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white text-lg">
                <p>
                  Ingeniero en Sistemas Computacionales con experiencia avanzada
                  en el ecosistema Next.js, TypeScript, Node.js y .NET. Especialista
                  en construir soluciones escalables que integran pagos
                  (Stripe), automatización (Bots de WhatsApp) e interacción con
                  hardware (Web Bluetooth API). Experto en despliegue y gestión
                  de infraestructura propia mediante Docker y Coolify.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCIA */}
        {!loading && option === "experience" && (
          <div className="p-4">
            <div className="border-2 border-black mb-4">
              <div className="bg-[#000181] text-white px-2 py-1 text-xl flex justify-between">
                <span>Consultor Full Stack</span>
                <span>Oct 2025 – Mar 2026</span>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <p className="text-[#008081] text-lg mb-2">Servicios STIC (Automotriz)</p>
                <ul className="text-lg space-y-1">
                  <li>▸ Sistema POS e Inventario con Next.js y PostgreSQL (+40% eficiencia)</li>
                  <li>▸ Bot WhatsApp para consultas de inventario 24/7</li>
                  <li>▸ Despliegue productivo con Docker</li>
                </ul>
              </div>
            </div>

            <div className="border-2 border-black mb-4">
              <div className="bg-[#008081] text-white px-2 py-1 text-xl flex justify-between">
                <span>Tech Lead</span>
                <span>Feb 2024 – Oct 2025</span>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <p className="text-[#008081] text-lg mb-2">LekBot & Robokids (EdTech/IoT)</p>
                <ul className="text-lg space-y-1">
                  <li>▸ Plataforma de control de robots via Web Bluetooth API</li>
                  <li>▸ Backend con .NET y arquitectura REST API</li>
                  <li>▸ SaaS de pagos con Stripe (400+ usuarios)</li>
                  <li>▸ Infraestructura VPS con Coolify</li>
                </ul>
              </div>
            </div>

            <div className="border-2 border-black">
              <div className="bg-[#fa5252] text-white px-2 py-1 text-xl flex justify-between">
                <span>Ingeniero de Software</span>
                <span>Ene 2024 – Oct 2024</span>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <p className="text-[#008081] text-lg mb-2">DigiTechnoligys (Seguridad Robótica)</p>
                <ul className="text-lg space-y-1">
                  <li>▸ Centro de control para robots autónomos con PHP/Laravel</li>
                  <li>▸ Streaming de video en vivo y telemetría</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* PROYECTOS */}
        {!loading && option === "projects" && (
          <div className="p-4 space-y-4">
            {/* Servicios STIC - Llantera */}
            <div className="border-2 border-black">
              <div className="bg-[#fa5252] text-white px-2 py-1 text-xl flex justify-between items-center flex-wrap gap-1">
                <span>Software Llantera - Servicios STIC</span>
                <div className="flex gap-2 items-center">
                  <span className="text-xs bg-black/30 px-2 py-0.5 border border-white/30">Proyecto privado</span>
                  <span className="text-sm bg-white/20 px-2">Oct 2025 - Mar 2026</span>
                </div>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="flex gap-3 mb-3 flex-wrap">
                  <div onClick={() => openGallery(["/serviciosstic/laptop-1.jpg", "/serviciosstic/laptop-2.jpg"], 0)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181] transition-colors">
                    <Image src="/serviciosstic/laptop-1.jpg" alt="Servicios STIC" width={300} height={169} className="w-full h-auto" />
                  </div>
                  <div onClick={() => openGallery(["/serviciosstic/laptop-1.jpg", "/serviciosstic/laptop-2.jpg"], 1)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181] transition-colors">
                    <Image src="/serviciosstic/laptop-2.jpg" alt="Servicios STIC 2" width={300} height={169} className="w-full h-auto" />
                  </div>
                </div>
                <p className="text-lg mb-2">
                  Sistema Punto de Venta e Inventario para gestionar facturas, inventarios y garantías.
                  Incluye bot de WhatsApp para consultas de inventario 24/7.
                </p>
                <ul className="text-base mb-3 space-y-1">
                  <li>▸ Gestión de facturas, inventario y garantías</li>
                  <li>▸ Bot WhatsApp integrado con Node.js</li>
                  <li>▸ Despliegue con contenedores Docker</li>
                </ul>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-[#000181] text-white px-2 text-sm">Next.js</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">PostgreSQL</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Node.js</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">WhatsApp API</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Docker</span>
                </div>
              </div>
            </div>

            {/* LekBot */}
            <div className="border-2 border-black">
              <div className="bg-[#008081] text-white px-2 py-1 text-xl flex justify-between items-center flex-wrap gap-1">
                <span>LekBot - Robótica a Domicilio</span>
                <div className="flex gap-2 items-center">
                  <a
                    href="https://lekbot.com"
                    target="_blank"
                    className="bg-[#c0c0c0] text-black px-2 text-sm border border-t-white border-l-white border-b-black border-r-black hover:bg-[#d4d4d4]"
                  >
                    Visitar
                  </a>
                  <span className="text-sm bg-white/20 px-2">2024 - 2025</span>
                </div>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="flex gap-3 mb-3 flex-wrap items-end">
                  {/* Landing Page */}
                  <div>
                    <p className="text-xs text-center mb-1 text-[#000181]">Landing</p>
                    <div className="flex gap-2">
                      <div onClick={() => openGallery(["/lekbot/mobile-1.jpg", "/lekbot/mobille-2.jpg", "/lekbotapp/mobile-1.jpg", "/lekbotapp/mobile-2.jpg"], 0)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 w-20 cursor-pointer hover:border-[#000181]">
                        <Image src="/lekbot/mobile-1.jpg" alt="LekBot Landing" width={80} height={160} className="w-full h-auto" />
                      </div>
                      <div onClick={() => openGallery(["/lekbot/mobile-1.jpg", "/lekbot/mobille-2.jpg", "/lekbotapp/mobile-1.jpg", "/lekbotapp/mobile-2.jpg"], 1)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 w-20 cursor-pointer hover:border-[#000181]">
                        <Image src="/lekbot/mobille-2.jpg" alt="LekBot Landing 2" width={80} height={160} className="w-full h-auto" />
                      </div>
                    </div>
                  </div>
                  {/* App de programación */}
                  <div>
                    <p className="text-xs text-center mb-1 text-[#008081]">App Programación</p>
                    <div className="flex gap-2">
                      <div onClick={() => openGallery(["/lekbot/mobile-1.jpg", "/lekbot/mobille-2.jpg", "/lekbotapp/mobile-1.jpg", "/lekbotapp/mobile-2.jpg"], 2)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 w-20 cursor-pointer hover:border-[#000181]">
                        <Image src="/lekbotapp/mobile-1.jpg" alt="LekBot App" width={80} height={160} className="w-full h-auto" />
                      </div>
                      <div onClick={() => openGallery(["/lekbot/mobile-1.jpg", "/lekbot/mobille-2.jpg", "/lekbotapp/mobile-1.jpg", "/lekbotapp/mobile-2.jpg"], 3)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 w-20 cursor-pointer hover:border-[#000181]">
                        <Image src="/lekbotapp/mobile-2.jpg" alt="LekBot App 2" width={80} height={160} className="w-full h-auto" />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-lg mb-2">
                  Plataforma web para llevar robótica a domicilio. Optimizada para SEO y búsquedas orgánicas.
                  Aplicación web para programar robots usando Web Bluetooth API.
                </p>
                <ul className="text-base mb-3 space-y-1">
                  <li>▸ Conexión y programación de robots via Bluetooth</li>
                  <li>▸ Backend con .NET y arquitectura REST API</li>
                  <li>▸ SSR y CSR para optimización de rendimiento</li>
                  <li>▸ Contraseñas hasheadas con salt (MongoDB)</li>
                  <li>▸ Despliegue en VPS con Coolify</li>
                </ul>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-[#000181] text-white px-2 text-sm">Next.js</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">.NET</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Web Bluetooth API</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">MongoDB</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">PostgreSQL</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Coolify</span>
                </div>
              </div>
            </div>

            {/* Game Robokids */}
            <div className="border-2 border-black">
              <div className="bg-[#000181] text-white px-2 py-1 text-xl flex justify-between items-center flex-wrap gap-1">
                <span>Game Robokids</span>
                <div className="flex gap-2 items-center">
                  <a
                    href="https://game.robokidsedu.com/login"
                    target="_blank"
                    className="bg-[#c0c0c0] text-black px-2 text-sm border border-t-white border-l-white border-b-black border-r-black hover:bg-[#d4d4d4]"
                  >
                    Visitar
                  </a>
                  <span className="text-sm bg-white/20 px-2">2024 - 2025</span>
                </div>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="flex gap-3 mb-3 flex-wrap">
                  <div onClick={() => openGallery(["/gamerobokids/laptop-1.jpg", "/gamerobokids/laptop-2.jpg"], 0)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181]">
                    <Image src="/gamerobokids/laptop-1.jpg" alt="Game Robokids" width={300} height={169} className="w-full h-auto" />
                  </div>
                  <div onClick={() => openGallery(["/gamerobokids/laptop-1.jpg", "/gamerobokids/laptop-2.jpg"], 1)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181]">
                    <Image src="/gamerobokids/laptop-2.jpg" alt="Game Robokids 2" width={300} height={169} className="w-full h-auto" />
                  </div>
                </div>
                <p className="text-lg mb-2">
                  Plataforma educativa gamificada donde los niños crean personajes y avanzan
                  mediante retos de robótica. Sistema de rachas y roles de usuario.
                </p>
                <ul className="text-base mb-3 space-y-1">
                  <li>▸ Creación de personajes y sistema de retos</li>
                  <li>▸ Roles: Administradores, Maestros, Alumnos</li>
                  <li>▸ Sistema de rachas para motivación</li>
                  <li>▸ VPS propio con Coolify para seguridad</li>
                </ul>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-[#000181] text-white px-2 text-sm">Next.js</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">PostgreSQL</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Coolify</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">VPS</span>
                </div>
              </div>
            </div>

            {/* App Robokids */}
            <div className="border-2 border-black">
              <div className="bg-[#008081] text-white px-2 py-1 text-xl flex justify-between items-center flex-wrap gap-1">
                <span>App Robokids - Gestión de Pagos</span>
                <span className="text-xs bg-black/30 px-2 py-0.5 border border-white/30">Acceso con credenciales</span>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="flex gap-3 mb-3 flex-wrap">
                  <div onClick={() => openGallery(["/approbokids/laptop-1.jpg", "/approbokids/laptop-2.jpg"], 0)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181]">
                    <Image src="/approbokids/laptop-1.jpg" alt="App Robokids" width={300} height={169} className="w-full h-auto" />
                  </div>
                  <div onClick={() => openGallery(["/approbokids/laptop-1.jpg", "/approbokids/laptop-2.jpg"], 1)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181]">
                    <Image src="/approbokids/laptop-2.jpg" alt="App Robokids 2" width={300} height={169} className="w-full h-auto" />
                  </div>
                </div>
                <p className="text-lg mb-2">
                  Aplicación para gestionar pagos de mensualidades con Stripe.
                  Incluye bot de WhatsApp para recordatorios automáticos.
                </p>
                <ul className="text-base mb-3 space-y-1">
                  <li>▸ +400 usuarios activos</li>
                  <li>▸ Pagos recurrentes y gestión de adeudos</li>
                  <li>▸ Bot WhatsApp para recordatorios</li>
                  <li>▸ Despliegue en Azure</li>
                </ul>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-[#000181] text-white px-2 text-sm">Next.js</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Stripe</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Supabase</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">WhatsApp API</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Azure</span>
                </div>
              </div>
            </div>

            {/* Robokids Web */}
            <div className="border-2 border-black">
              <div className="bg-[#fa5252] text-white px-2 py-1 text-xl flex justify-between items-center">
                <span>Robokids Web</span>
                <a
                  href="https://robokidsedu.com"
                  target="_blank"
                  className="bg-[#c0c0c0] text-black px-2 text-sm border border-t-white border-l-white border-b-black border-r-black hover:bg-[#d4d4d4]"
                >
                  Visitar
                </a>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <div className="flex gap-3 mb-3 flex-wrap">
                  <div onClick={() => openGallery(["/robokidsweb/laptop-1.jpg"], 0)} className="border-2 border-t-[#808080] border-l-[#808080] border-b-white border-r-white bg-white p-1 max-w-xs cursor-pointer hover:border-[#000181]">
                    <Image src="/robokidsweb/laptop-1.jpg" alt="Robokids Web" width={300} height={169} className="w-full h-auto" />
                  </div>
                </div>
                <p className="text-lg mb-2">
                  Página web de escuela de robótica. Lideré el área de desarrollo con equipo de 3 personas
                  usando metodología Scrum.
                </p>
                <ul className="text-base mb-3 space-y-1">
                  <li>▸ +600 visitas mensuales</li>
                  <li>▸ Sistema de agendado de clases y reportes</li>
                  <li>▸ Optimización SEO para IA y búsquedas orgánicas</li>
                  <li>▸ Equipo de 3 personas, metodología Scrum</li>
                </ul>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-[#000181] text-white px-2 text-sm">Astro</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">TypeScript</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">SEO</span>
                </div>
              </div>
            </div>

            {/* DigiTechnoligys */}
            <div className="border-2 border-black">
              <div className="bg-[#000181] text-white px-2 py-1 text-xl flex justify-between items-center flex-wrap gap-1">
                <span>DigiSecurity - DigiTechnoligys</span>
                <div className="flex gap-2 items-center">
                  <span className="text-xs bg-black/30 px-2 py-0.5 border border-white/30">Proyecto privado</span>
                  <span className="text-sm bg-white/20 px-2">Ene 2024 - Oct 2024</span>
                </div>
              </div>
              <div className="bg-[#c0c0c0] p-4 border-2 border-t-white border-l-white">
                <p className="text-lg mb-2">
                  Software de control para robots autónomos de seguridad en plazas comerciales.
                  Streaming de video en vivo y ubicación en tiempo real.
                </p>
                <ul className="text-base mb-3 space-y-1">
                  <li>▸ Streaming de video en tiempo real</li>
                  <li>▸ Ubicación GPS de robots en mapa</li>
                  <li>▸ Conexión remota mediante antenas</li>
                  <li>▸ Restablecimiento de ubicación remoto</li>
                </ul>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-[#000181] text-white px-2 text-sm">PHP</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Laravel</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">Video Streaming</span>
                  <span className="bg-[#000181] text-white px-2 text-sm">GPS/Telemetría</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
