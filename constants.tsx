
import React from 'react';
import { Lab } from './types';
import { 
  Rocket, 
  Wind, 
  Zap, 
  Activity,
  ArrowRight,
  ChevronDown,
  CircleDot,
  Dna
} from 'lucide-react';

export const CATEGORIES = [
  { name: 'Forces', icon: <Wind className="w-12 h-12" />, color: 'bg-orange-400', textColor: 'text-orange-900' },
  { name: 'Motion', icon: <Rocket className="w-12 h-12" />, color: 'bg-blue-400', textColor: 'text-blue-900' },
  { name: 'Energy', icon: <Zap className="w-12 h-12" />, color: 'bg-yellow-400', textColor: 'text-yellow-900' },
  { name: 'Waves', icon: <Activity className="w-12 h-12" />, color: 'bg-purple-400', textColor: 'text-purple-900' },
];

export const LABS: Lab[] = [
  {
    id: 'push-slide',
    title: 'Ice vs Sand (Friction)',
    category: 'Forces',
    description: 'See how friction makes things hard to push!',
    icon: '🛷',
    mascotTip: 'Try making the floor extra sticky with the friction slider!',
    physicsTopic: 'Friction is a force that slows things down when they rub against each other.',
    quiz: {
      question: 'What happens when there is A LOT of friction?',
      options: ['The box slides forever', 'The box stops very quickly', 'The box turns blue'],
      answerIndex: 1,
      explanation: 'Friction "grabs" the box and makes it stop faster!'
    }
  },
  {
    id: 'ramp-roll',
    title: 'The Great Ball Race',
    category: 'Motion',
    description: 'Gravity helps things go fast down hills!',
    icon: '🎾',
    mascotTip: 'Does a bigger hill make the ball go faster?',
    physicsTopic: 'Gravity pulls everything towards the center of the Earth. Steeper ramps help gravity pull better!',
    quiz: {
      question: 'Which ramp makes the ball reach the bottom first?',
      options: ['A flat ramp', 'A slightly tilted ramp', 'A very steep ramp'],
      answerIndex: 2,
      explanation: 'Gravity pulls harder down a steep hill, so you go zoom!'
    }
  },
  {
    id: 'bouncy-ball',
    title: 'Mega Bounce Challenge',
    category: 'Energy',
    description: 'How high can you bounce?',
    icon: '🏀',
    mascotTip: 'Change the bounciness to see how much energy the ball keeps!',
    physicsTopic: 'Elasticity is how well something returns to its shape. Bouncy things keep their energy!',
    quiz: {
      question: 'If a ball is very bouncy, what happens after it hits the floor?',
      options: ['It stays on the floor', 'It jumps back up high', 'It disappears'],
      answerIndex: 1,
      explanation: 'Bouncy balls store energy when they squish and use it to jump back up!'
    }
  },
  {
    id: 'crash-test',
    title: 'Truck vs Block Smash',
    category: 'Motion',
    description: 'What happens when big things hit small things?',
    icon: '🚛',
    mascotTip: 'Heavy things are harder to stop! Try a giant truck!',
    physicsTopic: 'Momentum depends on how heavy something is and how fast it is moving.',
    quiz: {
      question: 'If a giant heavy truck hits a tiny block, what happens?',
      options: ['The truck stops immediately', 'The tiny block flies away', 'Nothing happens'],
      answerIndex: 1,
      explanation: 'The heavy truck has lots of momentum, so it pushes the block a long way!'
    }
  }
];
