import React, { useRef, useEffect, useState } from 'react';
import portrait from '../assets/portrait.jpg';

const HeroPortrait = () => {
  const canvasRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const symbolsRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null, active: false });

  useEffect(() => {
    const img = new Image();
    img.src = portrait;

    img.onload = () => {
      // Create offscreen canvas to extract pixel brightness
      // Target resolution: 54 columns, 72 rows (aspect ratio 3:4)
      const offWidth = 54;
      const offHeight = 72;
      
      const offCanvas = document.createElement('canvas');
      offCanvas.width = offWidth;
      offCanvas.height = offHeight;
      const offCtx = offCanvas.getContext('2d');

      // Note: The uploaded photo is landscape (1024x768) and rotated 90 deg counter-clockwise.
      // To display it upright, we translate to center, rotate 90 degrees clockwise (Math.PI / 2),
      // and draw the image with its dimensions swapped.
      offCtx.translate(offWidth / 2, offHeight / 2);
      offCtx.rotate(Math.PI / 2);
      offCtx.drawImage(img, -offHeight / 2, -offWidth / 2, offHeight, offWidth);

      // Extract pixels
      const imgData = offCtx.getImageData(0, 0, offWidth, offHeight);
      const pixels = imgData.data;

      // Mathematical & Programming symbols ordered from light density to heavy density
      const charList = [' ', '/', '+', '*', 'z', 'c', '1', '0', 'π', 'λ', 'Σ', '∞'];
      const generatedSymbols = [];

      for (let y = 0; y < offHeight; y++) {
        for (let x = 0; x < offWidth; x++) {
          const idx = (y * offWidth + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          const a = pixels[idx + 3];

          // Compute brightness (0.0 to 1.0)
          const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;

          // Only keep symbols for pixels that have visible color/brightness
          // Fading the dark background pixels entirely to blend with navy background
          if (brightness > 0.12 && a > 10) {
            const charIdx = Math.floor(brightness * (charList.length - 1));
            const char = charList[charIdx];

            generatedSymbols.push({
              gridX: x,
              gridY: y,
              char,
              brightness,
              // Lower brightness maps to more transparent text, creating a smooth depth/gradient
              baseAlpha: 0.15 + brightness * 0.75,
              alpha: 0, // start at 0 for fade-in
              targetAlpha: 0.15 + brightness * 0.75,
              phase: Math.random() * Math.PI * 2,
              speed: 0.01 + Math.random() * 0.02,
              wobbleDist: 1.5 + Math.random() * 3,
              offsetX: 0,
              offsetY: 0,
              animOffset: 0
            });
          }
        }
      }

      symbolsRef.current = generatedSymbols;
      setImageLoaded(true);
    };
  }, []);

  useEffect(() => {
    if (!imageLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const offWidth = 54;
    const offHeight = 72;

    const cellW = width / offWidth;
    const cellH = height / offHeight;

    // Fade-in timing variables
    let fadeProgress = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Outward glow gradient under the portrait
      const radialGlow = ctx.createRadialGradient(
        width / 2, height / 2, 50,
        width / 2, height / 2, width / 2 + 100
      );
      radialGlow.addColorStop(0, 'rgba(100, 255, 218, 0.03)');
      radialGlow.addColorStop(1, 'rgba(6, 27, 58, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Configure text styles
      const fontSize = Math.max(7, cellW * 1.3);
      ctx.font = `bold ${fontSize}px "Space Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const time = Date.now();
      const mouse = mouseRef.current;

      // Gradually increase fade progress on load
      if (fadeProgress < 1) {
        fadeProgress += 0.02;
      }

      symbolsRef.current.forEach((sym) => {
        // Pixel coordinates of cell center
        const centerX = sym.gridX * cellW + cellW / 2;
        const centerY = sym.gridY * cellH + cellH / 2;

        // 1. Hover Repulsion & Glow
        let offsetX = 0;
        let offsetY = 0;
        let glowBoost = 0;

        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - centerX;
          const dy = mouse.y - centerY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 90;

          if (dist < maxDist) {
            const force = (1 - dist / maxDist);
            // Repel symbols away from mouse cursor
            offsetX = -dx / dist * force * 6;
            offsetY = -dy / dist * force * 6;
            // Increase brightness
            glowBoost = force * 0.4;
          }
        }

        // Smoothly interpolate current offset coordinates
        sym.offsetX += (offsetX - sym.offsetX) * 0.1;
        sym.offsetY += (offsetY - sym.offsetY) * 0.1;

        // 2. Gentle floating drift of a small percentage of symbols (~15%)
        // Using sym.gridX / gridY hashes to select unique symbols
        const isFloatingSymbol = (sym.gridX + sym.gridY * 7) % 7 === 0;
        if (isFloatingSymbol) {
          sym.animOffset = Math.sin(time * sym.speed + sym.phase) * sym.wobbleDist;
        }

        // Apply smooth fade-in and hover glow boost to alpha values
        const currentTargetAlpha = Math.min(1, sym.targetAlpha + glowBoost) * fadeProgress;
        sym.alpha += (currentTargetAlpha - sym.alpha) * 0.15;

        // Draw symbol
        const drawX = centerX + sym.offsetX;
        const drawY = centerY + sym.offsetY + sym.animOffset;

        ctx.fillStyle = `rgba(100, 255, 218, ${sym.alpha})`;
        ctx.fillText(sym.char, drawX, drawY);
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [imageLoaded]);

  return (
    <div className="relative w-full aspect-[3/4] max-w-[240px] md:max-w-[300px] lg:max-w-[340px] flex items-center justify-center p-0 select-none">
      {/* Dynamic ASCII Canvas - No panel, no border, merges naturally */}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block cursor-crosshair opacity-90 hover:opacity-100 transition-opacity duration-300"
      />
    </div>
  );
};

export default HeroPortrait;
