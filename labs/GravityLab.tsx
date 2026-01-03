
import React, { useState, useCallback, useEffect } from 'react';
import SimulationContainer from './SimulationContainer';

interface GravityLabProps {
  isRunning: boolean;
  angle: number;
  mass: number;
  resetTrigger?: number;
}

const GravityLab: React.FC<GravityLabProps> = ({ isRunning, angle, mass, resetTrigger = 0 }) => {
  const [pos, setPos] = useState({ x: 100, y: 150 });
  const [velocity, setVelocity] = useState(0);
  
  useEffect(() => {
    // Initial position needs to be calculated based on the ramp start
    // However, SimulationContainer will call draw at frame 0.
    // Setting velocity to 0 is enough to reset logic.
    setVelocity(0);
    // Force a redraw state reset
  }, [resetTrigger]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, frame: number) => {
    const startX = 100;
    const startY = height - 300;
    const rampLength = 600;
    const rad = (angle * Math.PI) / 180;
    const endX = startX + Math.cos(rad) * rampLength;
    const endY = startY + Math.sin(rad) * rampLength;

    ctx.clearRect(0, 0, width, height);
    
    // Draw Sky
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(0, 0, width, height);

    // Draw Ramp
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    // Draw Ramp support
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(startX, endY);
    ctx.lineTo(endX, endY);
    ctx.closePath();
    ctx.fill();

    // Physics
    if (isRunning) {
        const acceleration = 0.5 * Math.sin(rad) * (1 / (mass * 0.1));
        const newVel = velocity + acceleration;
        const distance = newVel;
        
        const nextX = pos.x + Math.cos(rad) * distance;
        const nextY = pos.y + Math.sin(rad) * distance;
        
        if (nextX <= endX) {
            setPos({ x: nextX, y: nextY });
            setVelocity(newVel);
        }
    } else if (frame === 0) {
        setPos({ x: startX, y: startY });
        setVelocity(0);
    }

    // Draw Ball
    const ballRadius = 15 + mass * 5;
    const offset = ballRadius;
    const ballX = pos.x - Math.sin(rad) * offset;
    const ballY = pos.y - Math.cos(rad) * offset;

    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Ball shine
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(ballX - ballRadius/3, ballY - ballRadius/3, ballRadius/4, 0, Math.PI * 2);
    ctx.fill();

  }, [isRunning, angle, mass, pos, velocity]);

  return <SimulationContainer onDraw={draw} isRunning={isRunning} resetTrigger={resetTrigger} />;
};

export default GravityLab;
