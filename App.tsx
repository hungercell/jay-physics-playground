
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Mascot from './components/Mascot';
import { CATEGORIES, LABS } from './constants';
import { Category, Lab, ProgressState } from './types';
import FrictionLab from './labs/FrictionLab';
import GravityLab from './labs/GravityLab';
import { getKidExplanation, speakText } from './services/geminiService';
import { ChevronRight, Play, RotateCcw, HelpCircle, CheckCircle2, XCircle, X } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'category' | 'lab'>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [activeLab, setActiveLab] = useState<Lab | null>(null);
  const [progress, setProgress] = useState<ProgressState>({ completedLabs: [] });
  
  const [isRunning, setIsRunning] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [explanation, setExplanation] = useState<string>('');
  const [isExplaining, setIsExplaining] = useState(false);

  // Sliders
  const [slider1, setSlider1] = useState(5); // Friction or Angle
  const [slider2, setSlider2] = useState(5); // Push or Mass

  useEffect(() => {
    const saved = localStorage.getItem('jay-physics-progress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const saveProgress = (labId: string) => {
    if (!progress.completedLabs.includes(labId)) {
      const newState = { completedLabs: [...progress.completedLabs, labId] };
      setProgress(newState);
      localStorage.setItem('jay-physics-progress', JSON.stringify(newState));
    }
  };

  const handleLabSelect = (lab: Lab) => {
    setActiveLab(lab);
    setView('lab');
    setIsRunning(false);
    setResetTrigger(prev => prev + 1);
    setShowQuiz(false);
    setQuizAnswer(null);
    setExplanation('');
    // Reset sliders based on lab
    setSlider1(5);
    setSlider2(5);
  };

  const handleExplain = async () => {
    if (!activeLab) return;
    setIsExplaining(true);
    const text = await getKidExplanation(activeLab.physicsTopic);
    setExplanation(text);
    setIsExplaining(false);
    // Play voice feedback
    speakText(text);
  };

  const handleToggleSimulation = () => {
    if (isRunning) {
      // If it's running, the button says "RESET". We stop it and reset positions.
      setIsRunning(false);
      setResetTrigger(prev => prev + 1);
    } else {
      // If it's stopped, the button says "GO!". We start it.
      setIsRunning(true);
    }
  };

  const renderHome = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bounce-in">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.name}
          onClick={() => { setSelectedCategory(cat.name as Category); setView('category'); }}
          className={`${cat.color} ${cat.textColor} p-8 rounded-3xl shadow-lg border-b-8 border-black border-opacity-10 flex flex-col items-center gap-4 transition-all hover:-translate-y-2 active:translate-y-0`}
        >
          {cat.icon}
          <h2 className="text-3xl font-black uppercase tracking-wider">{cat.name}</h2>
          <p className="font-medium opacity-80">
            {LABS.filter(l => l.category === cat.name).length} Awesome Labs
          </p>
        </button>
      ))}
    </div>
  );

  const renderCategory = () => (
    <div className="space-y-6 bounce-in">
      <button 
        onClick={() => setView('home')}
        className="text-blue-500 font-bold flex items-center gap-2 hover:underline"
      >
        &larr; Back to all categories
      </button>
      <h2 className="text-4xl font-black text-blue-900">{selectedCategory} Labs</h2>
      <div className="grid grid-cols-1 gap-4">
        {LABS.filter(l => l.category === selectedCategory).map((lab) => (
          <button
            key={lab.id}
            onClick={() => handleLabSelect(lab)}
            className="bg-white p-6 rounded-2xl shadow-sm border-2 border-blue-100 flex items-center justify-between hover:border-blue-400 transition-all group"
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl">{lab.icon}</span>
              <div className="text-left">
                <h3 className="text-xl font-bold text-blue-900">{lab.title}</h3>
                <p className="text-blue-500">{lab.description}</p>
              </div>
            </div>
            {progress.completedLabs.includes(lab.id) ? (
              <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <CheckCircle2 size={16} /> DONE!
              </span>
            ) : (
              <ChevronRight className="text-blue-300 group-hover:text-blue-500" />
            )}
          </button>
        ))}
      </div>
    </div>
  );

  const renderLab = () => {
    if (!activeLab) return null;

    return (
      <div className="space-y-6 bounce-in">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button 
              onClick={() => setView('category')}
              className="text-blue-500 font-bold flex items-center gap-1 hover:underline text-sm mb-1"
            >
              &larr; Back to {activeLab.category}
            </button>
            <h2 className="text-3xl font-black text-blue-900">{activeLab.title}</h2>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleToggleSimulation}
              className={`${isRunning ? 'bg-orange-500' : 'bg-green-500'} text-white px-6 py-3 rounded-2xl font-black shadow-lg flex items-center gap-2 transition-all hover:scale-105 active:scale-95`}
            >
              {isRunning ? <RotateCcw size={24} /> : <Play size={24} />}
              {isRunning ? 'RESET' : 'GO!'}
            </button>
          </div>
        </header>

        <Mascot message={activeLab.mascotTip} />

        <div className="bg-white p-2 rounded-3xl shadow-inner border-4 border-blue-100">
          {activeLab.id === 'push-slide' && (
            <FrictionLab 
              isRunning={isRunning} 
              friction={slider1 / 10} 
              pushForce={slider2}
              resetTrigger={resetTrigger}
            />
          )}
          {activeLab.id === 'ramp-roll' && (
            <GravityLab 
                isRunning={isRunning}
                angle={slider1 * 6} // 0-60 degrees
                mass={slider2}
                resetTrigger={resetTrigger}
            />
          )}
          {(activeLab.id !== 'push-slide' && activeLab.id !== 'ramp-roll') && (
            <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-2xl">
              <div className="text-center">
                <span className="text-6xl mb-4 block">🚧</span>
                <p className="font-bold text-gray-400">Lab under construction!</p>
                <p className="text-sm text-gray-300">Try Friction or Gravity labs!</p>
              </div>
            </div>
          )}
        </div>

        {/* Sliders Area */}
        <div className="bg-blue-50 p-6 rounded-3xl border-2 border-blue-200 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label className="flex items-center justify-between text-blue-900 font-bold">
              <span>{activeLab.id === 'push-slide' ? 'Floor Stickiness' : 'Ramp Height'}</span>
              <span className="bg-blue-200 px-3 py-1 rounded-lg text-sm">{slider1}</span>
            </label>
            <input 
              type="range" min="0" max="10" step="0.5" 
              value={slider1} 
              onChange={(e) => { 
                  setSlider1(parseFloat(e.target.value)); 
                  setIsRunning(false); 
                  setResetTrigger(prev => prev + 1);
              }}
              className="w-full h-4 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-blue-400 font-bold uppercase">
              <span>{activeLab.id === 'push-slide' ? 'Slippery Ice' : 'Low'}</span>
              <span>{activeLab.id === 'push-slide' ? 'Soul Sand!' : 'High'}</span>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between text-blue-900 font-bold">
              <span>{activeLab.id === 'push-slide' ? 'Push Power' : 'Ball Weight'}</span>
              <span className="bg-blue-200 px-3 py-1 rounded-lg text-sm">{slider2}</span>
            </label>
            <input 
              type="range" min="1" max="10" step="1" 
              value={slider2} 
              onChange={(e) => { 
                  setSlider2(parseInt(e.target.value)); 
                  setIsRunning(false); 
                  setResetTrigger(prev => prev + 1);
              }}
              className="w-full h-4 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-blue-400 font-bold uppercase">
              <span>Small</span>
              <span>Giant</span>
            </div>
          </div>
        </div>

        {/* Explanation & Quiz Trigger */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            <button
                onClick={handleExplain}
                disabled={isExplaining}
                className="flex-1 bg-white border-4 border-yellow-400 text-yellow-700 py-3 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-yellow-50 transition-all disabled:opacity-50"
            >
                <HelpCircle />
                {isExplaining ? 'Thinking...' : 'EXPLAIN IT! 🔊'}
            </button>
            <button
                onClick={() => setShowQuiz(true)}
                className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 shadow-lg transition-all"
            >
                TAKE THE QUIZ!
            </button>
          </div>

          {explanation && (
              <div className="bg-yellow-50 p-6 rounded-3xl border-2 border-yellow-200 animate-pulse-once">
                  <p className="text-yellow-900 font-medium italic">"{explanation}"</p>
              </div>
          )}
        </div>

        {/* Quiz Modal */}
        {showQuiz && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl bounce-in relative">
                    {/* Close Button */}
                    <button 
                        onClick={() => {
                            setShowQuiz(false);
                            setQuizAnswer(null);
                        }}
                        className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-all z-10"
                        title="Close Quiz"
                    >
                        <X size={28} />
                    </button>

                    <div className="bg-blue-600 p-8 text-white text-center">
                        <h3 className="text-3xl font-black mb-2">Quiz Time!</h3>
                        <p className="text-lg font-bold text-white leading-tight">
                            {activeLab.quiz.question}
                        </p>
                    </div>

                    <div className="p-6 space-y-3 bg-white">
                        {activeLab.quiz.options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => setQuizAnswer(idx)}
                                className={`w-full text-left p-5 rounded-2xl border-4 transition-all font-black text-lg ${
                                    quizAnswer === idx 
                                        ? (idx === activeLab.quiz.answerIndex ? 'bg-green-50 border-green-500 text-green-700' : 'bg-red-50 border-red-500 text-red-700')
                                        : 'bg-white border-blue-100 hover:border-blue-400 text-blue-900'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex-1">{option}</span>
                                    {quizAnswer === idx && (
                                        idx === activeLab.quiz.answerIndex 
                                            ? <CheckCircle2 className="flex-shrink-0 ml-2" /> 
                                            : <XCircle className="flex-shrink-0 ml-2" />
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>

                    {quizAnswer !== null && (
                        <div className="px-6 pb-6 space-y-4 bg-white">
                            <div className={`p-4 rounded-xl text-center font-bold border-2 ${
                                quizAnswer === activeLab.quiz.answerIndex 
                                    ? 'bg-green-100 border-green-200 text-green-800' 
                                    : 'bg-red-100 border-red-200 text-red-800'
                            }`}>
                                {quizAnswer === activeLab.quiz.answerIndex 
                                    ? `YES! ${activeLab.quiz.explanation}` 
                                    : "Oops! Not quite. Try a different one!"}
                            </div>
                            {quizAnswer === activeLab.quiz.answerIndex && (
                                <button 
                                    onClick={() => {
                                        saveProgress(activeLab.id);
                                        setShowQuiz(false);
                                        setView('category');
                                    }}
                                    className="w-full bg-blue-500 text-white py-4 rounded-2xl font-black text-xl shadow-lg hover:bg-blue-600 active:scale-95 transition-all"
                                >
                                    GET MY BADGE! 🏅
                                </button>
                            )}
                            {quizAnswer !== activeLab.quiz.answerIndex && (
                                <button 
                                    onClick={() => setQuizAnswer(null)}
                                    className="w-full bg-gray-100 text-gray-700 py-4 rounded-2xl font-black hover:bg-gray-200"
                                >
                                    TRY AGAIN
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        )}
      </div>
    );
  };

  return (
    <Layout 
      onHome={() => setView('home')} 
      progress={progress.completedLabs.length} 
      totalLabs={LABS.length}
    >
      {view === 'home' && renderHome()}
      {view === 'category' && renderCategory()}
      {view === 'lab' && renderLab()}
    </Layout>
  );
};

export default App;
