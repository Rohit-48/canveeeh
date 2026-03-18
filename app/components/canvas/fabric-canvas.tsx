"use client";
import { Canvas, Rect } from "fabric";
import { useEffect, useRef } from "react";

export default function FabricCanvas() {
      const canvasRef = useRef<HTMLCanvasElement | null>(null);

      useEffect(() => {
            if (!canvasRef.current) return;

            const canvas = new Canvas(canvasRef.current, {
                  width: window.innerWidth,
                  height: window.innerHeight,
                  backgroundColor: "#0a0a0a",
            });

            const rect = new Rect({
                  left: 100,
                  top: 100,
                  fill: "#FFD000",
                  width: 120,
                  height: 120,
            });

            canvas.add(rect);

            return () => {
                  canvas.dispose();
            };
      }, []);
      return <canvas ref={canvasRef} />;
}
