
import React, { useRef, useEffect } from 'react';

interface SimulationContainerProps {
  onDraw: (ctx: CanvasRenderingContext2D, width: number, height: number, frame: number) => void;
  isRunning: boolean;
  resetTrigger?: number;
}

const SimulationContainer: React.FC<SimulationContainerProps> = ({ onDraw, isRunning, resetTrigger = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  const frameRef = useRef<number>(0);

  useEffect(() => {
    frameRef.current = 0;
  }, [resetTrigger]);

  const animate = (time: number) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (isRunning) frameRef.current++;
        onDraw(ctx, canvas.width, canvas.height, frameRef.current);
      }
    }
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [isRunning, onDraw]);

  return (
    <div className="canvas-container overflow-hidden w-full aspect-video">
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={450} 
        className="w-full h-full"
      />
    </div>
  );
};

export default SimulationContainer;
