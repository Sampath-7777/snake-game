import React, { useRef, useEffect } from 'react';
import { Point, Direction } from '../types';

interface SnakeCanvasProps {
  snake: Point[];
  food: Point;
  gridSize: number;
  color: string;
  isGameOver: boolean;
  score: number;
}

export const SnakeCanvas: React.FC<SnakeCanvasProps> = ({ 
  snake, 
  food, 
  gridSize, 
  color, 
  isGameOver,
  score 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / gridSize;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // CRT Scanlines Pattern
    ctx.fillStyle = 'rgba(18, 16, 16, 0.1)';
    for (let i = 0; i < canvas.height; i += 4) {
      ctx.fillRect(0, i, canvas.width, 1);
    }

    if (isGameOver) {
      ctx.fillStyle = 'rgba(255, 0, 255, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    // Draw Experimental Food (Magenta Square)
    const foodSize = cellSize - 4;
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(food.x * cellSize + 2, food.y * cellSize + 2, foodSize, foodSize);
    
    // Food Border (Cyan)
    ctx.strokeStyle = '#00ffff';
    ctx.strokeRect(food.x * cellSize + 2, food.y * cellSize + 2, foodSize, foodSize);

    // Draw Neural Snake (Cyan Blocks)
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      const x = segment.x * cellSize;
      const y = segment.y * cellSize;
      const size = cellSize;

      ctx.fillStyle = isHead ? '#ffffff' : '#00ffff';
      ctx.fillRect(x, y, size, size);

      // Contrast Border
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, size, size);

      if (isHead) {
        // Pixelated Eyes
        ctx.fillStyle = '#000';
        ctx.fillRect(x + size * 0.2, y + size * 0.2, size * 0.2, size * 0.2);
        ctx.fillRect(x + size * 0.6, y + size * 0.2, size * 0.2, size * 0.2);
      }
    });

    ctx.shadowBlur = 0;
  }, [snake, food, gridSize, color, isGameOver]);

  return (
    <canvas
      ref={canvasRef}
      width={gridSize * 20}
      height={gridSize * 20}
      className="rounded-md"
    />
  );
};
