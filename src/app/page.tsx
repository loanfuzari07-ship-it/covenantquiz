"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { quizData, QuizQuestion } from '@/lib/quiz-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Answers = { [key: string]: number };

const heroImage = PlaceHolderImages.find(img => img.id === 'prequiz-hero');

const PreQuizScreen = ({ onStartQuiz }: { onStartQuiz: () => void }) => {
  return (
    <div className="bg-card">
      <div className="bg-cs-surface text-center py-[9px] px-4">
        <span className="text-xs text-cs-text-muted tracking-[0.05em]">covenantquiz.com</span>
      </div>
      <div className="w-full h-40 bg-[#e4ddd4] flex items-center justify-center">
        {heroImage ? (
           <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={480}
            height={160}
            className="w-full h-full object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        ) : (
          <p className="text-xs text-cs-text-muted">Photo: woman alone, warm window light</p>
        )}
      </div>
      <div className="p-[22px_20px_24px]">
        <p className="text-[10px] tracking-[0.1em] uppercase text-cs-accent-dark font-medium mb-2">Free Marriage Assessment</p>
        <h1 className="text-xl font-semibold text-cs-text-primary leading-tight mb-2.5">
          Is your marriage <em>still</em> worth fighting for?
        </h1>
        <p className="text-[13px] text-cs-text-secondary leading-relaxed mb-4">
          Answer 7 honest questions and find out exactly where your marriage stands right now. And what to do next.
        </p>
        <div className="flex items-center gap-2.5 bg-cs-surface rounded-lg p-[10px_12px] mb-[18px]">
          <div className="flex">
            <div className="w-[26px] h-[26px] rounded-full border-2 border-bg bg-cs-accent flex items-center justify-center text-white text-[9px] font-medium -mr-[7px]">S</div>
            <div className="w-[26px] h-[26px] rounded-full border-2 border-bg bg-cs-accent-dark flex items-center justify-center text-white text-[9px] font-medium -mr-[7px]">M</div>
            <div className="w-[26px] h-[26px] rounded-full border-2 border-bg bg-[#BA7517] flex items-center justify-center text-white text-[9px] font-medium">R</div>
          </div>
          <p className="text-xs text-cs-text-secondary leading-snug">
            <strong className="text-cs-text-primary">14,382 women</strong> took this assessment this month
          </p>
        </div>
        <button
          id="btn-start"
          onClick={onStartQuiz}
          className="w-full p-[15px] bg-cs-accent text-white font-inter text-sm font-medium rounded-[8px] mb-2.5 cursor-pointer hover:bg-cs-accent-dark transition-colors duration-200"
        >
          Take the Free Assessment
        </button>
        <p className="text-xs text-cs-text-muted text-center leading-relaxed">
          Takes less than 2 minutes
          <br />
          No email required to start
        </p>
      </div>
    </div>
  );
};

const OptionCard = ({ text, isSelected, onClick }: { text: string, isSelected: boolean, onClick: () => void }) => {
  return (
    <div
      className={`p-[12px_14px] border-[0.5px] rounded-[9px] bg-white mb-[9px] cursor-pointer flex items-start gap-2.5 transition-all duration-150 active:scale-[0.98] ${
        isSelected ? 'border-cs-accent bg-cs-accent-light' : 'border-cs-border'
      }`}
      onClick={onClick}
      onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <div
        className={`w-5 h-5 rounded-full border-[1.5px] flex-shrink-0 mt-0.5 flex items-center justify-center transition-all duration-150 ${
          isSelected ? 'bg-cs-accent border-cs-accent' : 'border-cs-border'
        }`}
      >
        <div className={`w-[7px] h-[7px] rounded-full bg-white transition-opacity duration-150 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
      </div>
      <span className={`text-[13px] leading-snug font-inter ${isSelected ? 'text-cs-accent-dark' : 'text-[#444441]'}`}>
        {text}
      </span>
    </div>
  );
};


const QuizScreen = ({ onComplete }: { onComplete: (answers: Answers) => void }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const [showValidation, setShowValidation] = useState(false);

  const question = quizData[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / quizData.length) * 100;

  const selectOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    setAnswers(prev => ({ ...prev, [`q${currentQuestion + 1}`]: optionIndex }));
    
    const validation = question.universalValidation ?? question.validations?.[optionIndex] ?? null;

    setShowValidation(false);
    setValidationMessage(null);

    if (validation) {
      setTimeout(() => {
        setValidationMessage(validation);
        setShowValidation(true);
      }, 400);
    }
  };

  const nextQuestion = () => {
    if (selectedOption === null) return;
    
    setShowValidation(false);
    setValidationMessage(null);

    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
    } else {
      onComplete(answers);
    }
  };

  return (
    <div className="bg-card">
      <div id="progress-area" className="bg-white py-[14px] px-[18px] pb-[10px] border-b-[0.5px] border-cs-border sticky top-0 z-10">
        <div className="flex justify-between mb-1.5">
          <span id="progress-label" className="text-xs text-cs-text-muted">Question {currentQuestion + 1} of {quizData.length}</span>
          <span id="progress-percent" className="text-xs text-cs-text-muted">{Math.round(progressPercent)}%</span>
        </div>
        <div className="w-full h-[5px] bg-cs-bar-bg rounded-full">
          <div id="progress-fill" className="h-[5px] bg-cs-accent rounded-full transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>
      <div id="question-area" className="p-[18px_20px_100px]">
        <span id="phase-pill" className="inline-block text-[10px] tracking-[0.07em] uppercase font-medium p-[3px_10px] rounded-full bg-cs-accent-light text-cs-accent-dark mb-2.5">
          {question.phase}
        </span>
        <h2 id="question-text" className="text-[17px] font-semibold text-cs-text-primary leading-snug mt-2.5 mb-4">
          {question.question}
        </h2>
        <div id="options-container">
          {question.options.map((option, index) => (
            <OptionCard
              key={index}
              text={option}
              isSelected={selectedOption === index}
              onClick={() => selectOption(index)}
            />
          ))}
        </div>
        {validationMessage && (
          <div id="validation-box" className={`bg-cs-success-bg border-l-[3px] border-cs-success rounded-r-lg p-[11px_13px] text-xs text-cs-success leading-relaxed mt-3.5 transition-opacity duration-400 ${showValidation ? 'opacity-100' : 'opacity-0'}`}>
            {validationMessage}
          </div>
        )}
      </div>
      <div id="continue-area" className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-[16px_20px] bg-gradient-to-t from-bg from-70% to-transparent">
        {selectedOption !== null && (
          <button
            id="btn-continue"
            onClick={nextQuestion}
            className="w-full p-[15px] bg-cs-accent text-white font-inter text-sm font-medium rounded-[8px] cursor-pointer hover:bg-cs-accent-dark transition-colors duration-200"
          >
            {currentQuestion === quizData.length - 1 ? 'See my results' : 'Continue'}
          </button>
        )}
      </div>
    </div>
  );
};

const LoadingScreen = ({ onLoadingComplete }: { onLoadingComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onLoadingComplete, 2500);
    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-10 bg-card">
      <div className="spinner w-11 h-11 rounded-full border-2 border-cs-bar-bg border-t-2 border-t-cs-accent mb-4"></div>
      <p className="text-xs text-cs-text-muted mb-1.5">Analyzing your responses...</p>
      <p className="text-sm font-medium text-cs-text-primary">Preparing your personal assessment</p>
    </div>
  );
};


const ScoreBar = ({ label, status, color, fillPercent }: { label: string, status: string, color: string, fillPercent: number }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(fillPercent), 100);
    return () => clearTimeout(timer);
  }, [fillPercent]);

  return (
    <div className="mb-[9px]">
      <div className="flex justify-between text-xs text-cs-text-secondary mb-1">
        <span>{label}</span>
        <span style={{ color }}>{status}</span>
      </div>
      <div className="h-1.5 bg-cs-bar-bg rounded-full">
        <div className="h-1.5 rounded-full transition-all duration-1000 ease-out" style={{ width: `${width}%`, backgroundColor: color }}></div>
      </div>
    </div>
  );
};

const ResultScreen = ({ answers }: { answers: Answers }) => {
  const q3Answer = answers['q3'];
  const isAffairVersion = q3Answer === 0 || q3Answer === 1;

  const content = {
    diagnosisName: isAffairVersion ? "Covenant Breach. Active Stage." : "Covenant Disconnection. Stage 2.",
    diagnosisDesc: isAffairVersion ?
      "Based on your answers, your marriage is under what we call a Covenant Breach. It is a direct spiritual and emotional attack on your union. It feels like the ground disappeared under your feet. We know. And we also know that this is not the end. Covenant Breaches are broken every day by women who refused to give up." :
      "Based on your answers, your marriage is experiencing what we call Covenant Disconnection. It is a pattern where one partner begins to emotionally exit while the other is still fully present. Still fully committed. It is one of the most painful things a woman can go through. And it is one of the most restorable patterns we see.",
    testimonialQuote: isAffairVersion ?
      "I found out about the affair on a Tuesday. I started the protocol that same night. Three months later we were in marriage counseling together. His idea." :
      "My husband had completely checked out. Six weeks after I started the protocol, he initiated a real conversation for the first time in two years.",
    testimonialAuthor: isAffairVersion ? "Rachel K., Georgia. Covenant Breach Active Stage." : "Sarah M., Texas. Covenant Disconnection Stage 2.",
    bridgeBody: isAffairVersion ?
      "Covenant Breach responds to a very specific spiritual intervention. And it works even when <span style='color:hsl(var(--accent)); font-weight:500;'>you are the only one willing to try</span>. In the next few minutes we will show you exactly what that looks like. And why women in your exact situation have used it to restore what felt completely lost." :
      "Covenant Disconnection responds to a very specific approach. Spiritual and relational. And it works even when <span style='color:hsl(var(--accent)); font-weight:500;'>you are the only one willing to try</span>. In the next few minutes we will show you exactly what that approach looks like. And why it has worked for thousands of women in your exact situation."
  };

  return (
    <div className="p-[22px_20px_40px] bg-card">
      <p className="text-[10px] tracking-[0.1em] uppercase text-cs-accent-dark font-medium mb-2">Your assessment result</p>
      <h2 id="result-diagnosis-name" className="text-[22px] font-semibold text-cs-text-primary leading-tight mb-2.5">{content.diagnosisName}</h2>
      <p id="result-diagnosis-desc" className="text-[13px] text-[#444441] leading-relaxed mb-4">{content.diagnosisDesc}</p>
      
      <div className="bg-white border-[0.5px] border-cs-border rounded-[10px] p-[13px] mb-3.5">
        <p className="text-[10px] tracking-[0.07em] uppercase text-cs-text-muted mb-2.5">Your marriage profile</p>
        <ScoreBar label="Emotional distance" status="High" color="hsl(var(--accent))" fillPercent={76} />
        <ScoreBar label="Active conflict" status="Moderate" color="#EF9F27" fillPercent={44} />
        <ScoreBar label="Restoration potential" status="Strong" color="hsl(var(--success))" fillPercent={83} />
      </div>

      <div className="bg-cs-accent-light border-l-[3px] border-cs-accent rounded-r-lg p-3 mb-3.5">
        <p className="text-xs italic text-cs-accent-dark leading-relaxed mb-1.5">"{content.testimonialQuote}"</p>
        <p className="text-xs font-medium text-cs-accent-dark">{content.testimonialAuthor}</p>
      </div>

      <div className="bg-white border-[0.5px] border-cs-border rounded-[10px] p-[13px] mb-4">
        <p className="text-[13px] font-medium text-cs-text-primary mb-1.5">What this means for you</p>
        <p className="text-xs text-cs-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: content.bridgeBody }} />
      </div>

      <button
        onClick={() => alert('VSL goes here')}
        className="w-full p-[15px] bg-cs-accent text-white font-inter text-sm font-medium rounded-[8px] cursor-pointer hover:bg-cs-accent-dark transition-colors duration-200"
      >
        Watch your personalized restoration plan
      </button>
      <p className="text-xs text-cs-text-muted text-center mt-2">4 minutes · No obligation</p>
    </div>
  );
};


export default function CovenantPathQuiz() {
  const [screen, setScreen] = useState('prequiz');
  const [answers, setAnswers] = useState<Answers>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleStartQuiz = () => setScreen('quiz');
  
  const handleQuizComplete = (finalAnswers: Answers) => {
    setAnswers(finalAnswers);
    setScreen('loading');
  };
  
  const handleLoadingComplete = () => setScreen('result');

  const renderScreen = () => {
    switch (screen) {
      case 'prequiz':
        return <PreQuizScreen onStartQuiz={handleStartQuiz} />;
      case 'quiz':
        return <QuizScreen onComplete={handleQuizComplete} />;
      case 'loading':
        return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
      case 'result':
        return <ResultScreen answers={answers} />;
      default:
        return <PreQuizScreen onStartQuiz={handleStartQuiz} />;
    }
  };

  if (!isClient) {
    return (
      <div className="bg-bg min-h-screen flex items-center justify-center">
        <div className="spinner w-11 h-11 rounded-full border-2 border-cs-bar-bg border-t-2 border-t-cs-accent"></div>
      </div>
    );
  }

  return (
    <main className="bg-bg min-h-screen font-body">
      <div className="max-w-[480px] mx-auto">
        <div key={screen} className="animate-fade-in-up">
          {renderScreen()}
        </div>
      </div>
    </main>
  );
}
