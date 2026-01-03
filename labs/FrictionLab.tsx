
import React, { useState, useCallback, useEffect } from 'react';
import SimulationContainer from './SimulationContainer';

interface FrictionLabProps {
  isRunning: boolean;
  onReset?: () => void;
  friction: number;
  pushForce: number;
  resetTrigger?: number;
}

const FrictionLab: React.FC<FrictionLabProps> = ({ isRunning, friction, pushForce, resetTrigger = 0 }) => {
  const [posX, setPosX] = useState(100);
  const [velocity, setVelocity] = useState(0);
  const boxSize = 60;

  useEffect(() => {
    setPosX(100);
    setVelocity(0);
  }, [resetTrigger]);

  const draw = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, frame: number) => {
    // Physics Logic
    const floorY = height - 100;
    
    // Background
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    // Sun & Clouds
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(width - 80, 60, 30, 0, Math.PI * 2);
    ctx.fill();

    // Floor
    // Make the color change more dramatic as friction increases
    const frictionColor = `rgb(${200 - friction * 180}, ${200 - friction * 80}, ${200 - friction * 40})`;
    ctx.fillStyle = frictionColor;
    ctx.fillRect(0, floorY, width, 100);
    
    // Texture on floor to show friction - add more details for high friction
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 1 + friction * 3;
    for (let i = 0; i < width; i += (25 - friction * 15)) {
      ctx.beginPath();
      ctx.moveTo(i, floorY);
      ctx.lineTo(i + 5, floorY + 8);
      ctx.stroke();
    }

    // Box Update
    if (isRunning) {
        // Simple force model
        let currentVel = velocity;
        if (frame < 10) { // Initial push
            currentVel += pushForce * 0.6;
        }

        // Sensitivity Increase: Multiplying friction by 0.2 instead of 0.05
        // This makes high friction values feel very "sticky" (like soul sand)
        const frictionForce = currentVel * friction * 0.25; 
        currentVel -= frictionForce;

        // Add a small constant friction to ensure it actually stops on "sticky" surfaces
        if (currentVel > 0) {
          currentVel -= friction * 0.05;
        }

        if (currentVel < 0.1) currentVel = 0;

        let nextX = posX + currentVel;
        if (nextX > width - boxSize) {
            nextX = width - boxSize;
            currentVel = 0;
        }

        setPosX(nextX);
        setVelocity(currentVel);
    }

    // Draw Box
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(posX, floorY - boxSize, boxSize, boxSize);
    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 4;
    ctx.strokeRect(posX, floorY - boxSize, boxSize, boxSize);

    // Box details
    ctx.fillStyle = '#fee2e2';
    ctx.fillRect(posX + 10, floorY - boxSize + 10, boxSize - 20, 10);
  }, [isRunning, friction, pushForce, posX, velocity]);

  return <SimulationContainer onDraw={draw} isRunning={isRunning} resetTrigger={resetTrigger} />;
};

export default FrictionLab;
