"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Center, Bounds } from "@react-three/drei";
import * as THREE from "three";

type VoxelArtProps = {
  grid: string[][];
  width?: string | number; // Ancho del contenedor (ej: 500, "100%", "50rem")
  height?: string | number; // Alto del contenedor
  pixelSize?: number; // Tamaño relativo de los cubos 3D (opcional)
};

const VoxelMesh = ({
  grid,
  pixelSize = 0.5,
}: {
  grid: string[][];
  pixelSize?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  const geometry = useMemo(() => {
    const vertices: number[] = [];
    const normals: number[] = [];
    const colors: number[] = [];
    const indices: number[] = [];

    const heightGrid = grid.length;
    const widthGrid = grid[0].length;

    // Centrado Matemático
    const offsetX = (widthGrid * pixelSize) / 2;
    const offsetY = (heightGrid * pixelSize) / 2;
    const size = pixelSize / 2;

    let indexOffset = 0;

    const addFace = (
      x: number,
      y: number,
      z: number,
      u: number,
      v: number,
      w: number,
      r: number,
      g: number,
      b: number
    ) => {
      // Vértices
      if (Math.abs(u) === 1) {
        vertices.push(
          x + u * size,
          y - size,
          z + size,
          x + u * size,
          y - size,
          z - size,
          x + u * size,
          y + size,
          z - size,
          x + u * size,
          y + size,
          z + size
        );
      } else if (Math.abs(v) === 1) {
        vertices.push(
          x - size,
          y + v * size,
          z + size,
          x + size,
          y + v * size,
          z + size,
          x + size,
          y + v * size,
          z - size,
          x - size,
          y + v * size,
          z - size
        );
      } else if (Math.abs(w) === 1) {
        vertices.push(
          x - size,
          y - size,
          z + w * size,
          x + size,
          y - size,
          z + w * size,
          x + size,
          y + size,
          z + w * size,
          x - size,
          y + size,
          z + w * size
        );
      }

      // Normales y Colores
      for (let i = 0; i < 4; i++) {
        normals.push(u, v, w);
        colors.push(r, g, b);
      }
      // Índices
      indices.push(
        indexOffset,
        indexOffset + 1,
        indexOffset + 2,
        indexOffset,
        indexOffset + 2,
        indexOffset + 3
      );
      indexOffset += 4;
    };

    // Bucle principal
    for (let y = 0; y < heightGrid; y++) {
      for (let x = 0; x < widthGrid; x++) {
        const colorHex = grid[y][x];
        if (!colorHex || colorHex === "transparent" || colorHex === "")
          continue;

        const color = new THREE.Color(colorHex);
        const worldX = x * pixelSize + size - offsetX;
        const worldY = (heightGrid - y - 1) * pixelSize + size - offsetY;
        const worldZ = 0;

        // Face Culling
        if (x + 1 >= widthGrid || !grid[y][x + 1])
          addFace(worldX, worldY, worldZ, 1, 0, 0, color.r, color.g, color.b);
        if (x - 1 < 0 || !grid[y][x - 1])
          addFace(worldX, worldY, worldZ, -1, 0, 0, color.r, color.g, color.b);
        if (y - 1 < 0 || !grid[y - 1][x])
          addFace(worldX, worldY, worldZ, 0, 1, 0, color.r, color.g, color.b);
        if (y + 1 >= heightGrid || !grid[y + 1][x])
          addFace(worldX, worldY, worldZ, 0, -1, 0, color.r, color.g, color.b);
        addFace(worldX, worldY, worldZ, 0, 0, 1, color.r, color.g, color.b);
        addFace(worldX, worldY, worldZ, 0, 0, -1, color.r, color.g, color.b);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );
    geom.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geom.setIndex(indices);
    return geom;
  }, [grid, pixelSize]);

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        vertexColors
        roughness={0.5}
        metalness={0.1}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

export default function VoxelArtDisplay({
  grid,
  width = "100%", // Valor por defecto CSS
  height = "500px", // Valor por defecto CSS
}: VoxelArtProps) {
  return (
    // 1. Aquí aplicamos el ancho y alto al contenedor DIV
    <div style={{ width: width, height: height, background: "transparent" }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 20]} intensity={1} />
        <pointLight position={[-10, 10, -20]} intensity={1} />

        {/* 2. Usamos <Bounds> y <Center> de 'drei'.
               Bounds calcula el tamaño de la figura y ajusta la cámara 
               para que "quepa" perfectamente en el canvas, sea cual sea el tamaño del div.
        */}
        <Bounds fit clip observe margin={1.2}>
          <Center>
            <VoxelMesh grid={grid} />
          </Center>
        </Bounds>

        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}
