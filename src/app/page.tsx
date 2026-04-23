"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { quizData, QuizQuestion } from '@/lib/quiz-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronLeft } from 'lucide-react';

type Answers = { [key: string]: number };

const heroImage = PlaceHolderImages.find(img => img.id === 'prequiz-hero');

const PreQuizScreen = ({ onStartQuiz }: { onStartQuiz: () => void }) => {
  return (
    <div className="bg-card">
      <div className="bg-surface flex items-center justify-center gap-[6px] py-[9px] px-4">
        <div className="relative w-[10px] h-[9px] border-[1.5px] border-solid border-text-muted rounded-[2px]">
          <div className="absolute top-[-6px] left-0 w-[6px] h-[5px] border-[1.5px] border-solid border-text-muted rounded-t-[3px] border-b-0"></div>
        </div>
        <span className="text-[11px] text-text-muted tracking-[0.03em]">
          Your answers are 100% private and confidential.
        </span>
      </div>
      <div className="w-full h-40 md:h-[220px] bg-[#e4ddd4] flex items-center justify-center overflow-hidden">
        {heroImage ? (
           <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={480}
            height={220}
            className="w-full h-auto"
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
            data-ai-hint={heroImage.imageHint}
          />
        ) : (
          <p className="text-xs text-muted-foreground">Photo: woman alone, warm window light</p>
        )}
      </div>
      <div className="p-[20px_18px_22px] sm:p-[22px_20px_24px] md:p-7">
        <p className="text-[10px] tracking-[0.1em] uppercase text-accent-dark font-medium mb-2">Free Marriage Assessment</p>
        <h1 className="text-[19px] sm:text-xl md:text-2xl font-semibold text-text-primary leading-tight mb-2.5">
          Is your marriage <em>still</em> worth fighting for?
        </h1>
        <p className="text-[13px] text-text-secondary leading-relaxed mb-4">
          Answer 7 honest questions and find out exactly where your marriage stands right now. And what to do next.
        </p>
        <div className="flex items-center gap-2.5 bg-surface rounded-lg md:rounded-[10px] p-[10px_12px] md:p-[12px_16px] mb-[18px]">
          <div className="flex">
            <Image
              src="https://i.imgur.com/hVkEhuV.png"
              alt="User photo"
              width={26}
              height={26}
              className="w-[26px] h-[26px] rounded-full border-2 border-card object-cover -mr-[7px]"
            />
            <Image
              src="https://i.imgur.com/lImMeno.png"
              alt="User photo"
              width={26}
              height={26}
              className="w-[26px] h-[26px] rounded-full border-2 border-card object-cover -mr-[7px]"
            />
            <Image
              src="https://i.imgur.com/T2517SZ.png"
              alt="User photo"
              width={26}
              height={26}
              className="w-[26px] h-[26px] rounded-full border-2 border-card object-cover"
            />
          </div>
          <p className="text-xs text-text-secondary leading-snug">
            <strong className="text-text-primary">14,382 women</strong> took this assessment this month
          </p>
        </div>
        <button
          id="btn-start"
          onClick={onStartQuiz}
          className="w-full p-[15px] md:p-[17px] bg-primary text-primary-foreground font-inter text-sm md:text-[15px] font-medium rounded-[8px] md:rounded-[10px] mb-2.5 cursor-pointer hover:bg-accent-dark transition-colors duration-200"
        >
          Take the Free Assessment
        </button>
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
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
      className={`p-[10px_12px] sm:p-[12px_14px] md:p-[14px_18px] border-[0.5px] rounded-[9px] md:rounded-[11px] bg-white mb-[9px] cursor-pointer flex items-start gap-2.5 transition-all duration-150 active:scale-[0.98] ${
        isSelected ? 'border-primary bg-secondary' : 'border-border'
      }`}
      onClick={onClick}
      onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <div
        className={`w-5 h-5 rounded-full border-[1.5px] flex-shrink-0 mt-0.5 flex items-center justify-center transition-all duration-150 ${
          isSelected ? 'bg-primary border-primary' : 'border-border'
        }`}
      >
        <div className={`w-[7px] h-[7px] rounded-full bg-white transition-opacity duration-150 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
      </div>
      <span className={`text-[13px] leading-snug font-inter ${isSelected ? 'text-accent-dark' : 'text-text-primary'}`}>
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
  const [showNext, setShowNext] = useState(false);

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
        setShowNext(true);
      }, 400);
    } else {
        setShowNext(true);
    }
  };
  
  const prevQuestion = () => {
    if (currentQuestion > 0) {
        const prevQuestionIndex = currentQuestion - 1;
        setCurrentQuestion(prevQuestionIndex);
        const prevAnswer = answers[`q${prevQuestionIndex + 1}`];
        setSelectedOption(typeof prevAnswer === 'number' ? prevAnswer : null);
        setValidationMessage(null);
        setShowValidation(false);
        setShowNext(typeof prevAnswer === 'number' ? true : false);
    }
  };

  const nextQuestion = () => {
    if (selectedOption === null) return;
    
    setShowValidation(false);
    setValidationMessage(null);
    setShowNext(false);

    if (currentQuestion < quizData.length - 1) {
      const nextQuestionIndex = currentQuestion + 1;
      setCurrentQuestion(nextQuestionIndex);
      const nextAnswer = answers[`q${nextQuestionIndex + 1}`];
      setSelectedOption(typeof nextAnswer === 'number' ? nextAnswer : null);
      setShowNext(typeof nextAnswer === 'number' ? true : false);
    } else {
      onComplete(answers);
    }
  };

  return (
    <div className="bg-card">
      <div id="progress-area" className="bg-white py-[12px] px-[16px] pb-[8px] sm:py-[14px] sm:px-[18px] sm:pb-[10px] md:p-[16px_22px_12px] border-b-[0.5px] border-border sticky top-0 z-10">
        <div className="flex justify-between items-center mb-1.5">
            {currentQuestion > 0 ? (
                <button onClick={prevQuestion} className="text-muted-foreground hover:text-foreground p-1 -ml-1">
                    <ChevronLeft className="w-5 h-5" />
                </button>
            ) : <div className="w-7 h-7" />}
          <div className='flex-grow text-center'>
            <span id="progress-label" className="text-xs text-muted-foreground">Question {currentQuestion + 1} of {quizData.length}</span>
          </div>
          <span id="progress-percent" className="text-xs text-muted-foreground w-7 text-right">{Math.round(progressPercent)}%</span>
        </div>
        <div className="w-full h-[5px] bg-bar-bg rounded-full">
          <div id="progress-fill" className="h-[5px] bg-primary rounded-full transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>
      <div id="question-area" className="p-[16px_18px_100px] sm:p-[18px_20px_100px] md:p-[28px_28px_100px]">
        <span id="phase-pill" className="inline-block text-[10px] tracking-[0.07em] uppercase font-medium p-[3px_10px] rounded-full bg-secondary text-accent-dark mb-2.5">
          {question.phase}
        </span>
        <h2 id="question-text" className="text-base sm:text-[17px] md:text-[19px] font-semibold text-text-primary leading-snug mt-2.5 mb-4">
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
          <div id="validation-box" className={`bg-success-bg border-l-[3px] border-success rounded-r-lg md:rounded-r-[10px] p-[11px_13px] text-xs text-success leading-relaxed mt-3.5 transition-opacity duration-400 ${showValidation ? 'opacity-100' : 'opacity-0'}`}>
            {validationMessage}
          </div>
        )}
      </div>
      <div id="continue-area" className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] md:max-w-[580px] lg:max-w-[620px] p-[14px_18px] sm:p-[16px_20px] bg-gradient-to-t from-background from-70% to-transparent">
        {showNext && (
          <button
            id="btn-continue"
            onClick={nextQuestion}
            className="w-full p-[15px] md:p-[17px] bg-primary text-primary-foreground font-inter text-sm md:text-[15px] font-medium rounded-[8px] md:rounded-[10px] cursor-pointer hover:bg-accent-dark transition-colors duration-200 animate-fade-in-up"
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
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-10 md:p-7 bg-card">
      <div className="spinner w-11 h-11 md:w-[52px] md:h-[52px] rounded-full border-2 border-bar-bg border-t-2 border-t-primary mb-4"></div>
      <p className="text-xs text-muted-foreground mb-1.5">Analyzing your responses...</p>
      <p className="text-sm md:text-[15px] font-medium text-text-primary">Preparing your personal assessment</p>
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
      <div className="flex justify-between text-xs text-text-secondary mb-1">
        <span>{label}</span>
        <span style={{ color }}>{status}</span>
      </div>
      <div className="h-1.5 md:h-2 bg-bar-bg rounded-full">
        <div className="h-1.5 md:h-2 rounded-full transition-all duration-1000 ease-out" style={{ width: `${width}%`, backgroundColor: color }}></div>
      </div>
    </div>
  );
};

const ResultScreen = ({ answers, onWatchVideo }: { answers: Answers; onWatchVideo: () => void }) => {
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
    testimonialAuthor: isAffairVersion ? "Rachel K., Georgia. Covenant Breach Active Stage." : "Suzan M., Texas. Covenant Disconnection Stage 2.",
    testimonialImage: isAffairVersion ? "https://i.imgur.com/g2rEcdO.jpeg" : "https://i.imgur.com/cjj2NoG.png",
    bridgeBody: isAffairVersion ?
      "Covenant Breach responds to a very specific spiritual intervention. And it works even when <span style='color:hsl(var(--primary)); font-weight:500;'>you are the only one willing to try</span>. In the next few minutes we will show you exactly what that looks like. And why women in your exact situation have used it to restore what felt completely lost." :
      "Covenant Disconnection responds to a very specific approach. Spiritual and relational. And it works even when <span style='color:hsl(var(--primary)); font-weight:500;'>you are the only one willing to try</span>. In the next few minutes we will show you exactly what that approach looks like. And why it has worked for thousands of women in your exact situation."
  };

  return (
    <div className="p-[20px_18px_38px] sm:p-[22px_20px_40px] md:p-7 bg-card">
      <p className="text-[10px] tracking-[0.1em] uppercase text-accent-dark font-medium mb-2">Your assessment result</p>
      <h2 id="result-diagnosis-name" className="text-[21px] sm:text-[22px] md:text-[25px] font-semibold text-text-primary leading-tight mb-2.5">{content.diagnosisName}</h2>
      <p id="result-diagnosis-desc" className="text-[13px] text-text-secondary leading-relaxed mb-4">{content.diagnosisDesc}</p>
      
      <div className="bg-white border-[0.5px] border-border rounded-[10px] md:rounded-[12px] p-[13px] mb-3.5">
        <p className="text-[10px] tracking-[0.07em] uppercase text-muted-foreground mb-2.5">Your marriage profile</p>
        <ScoreBar label="Emotional distance" status="High" color="hsl(var(--primary))" fillPercent={76} />
        <ScoreBar label="Active conflict" status="Moderate" color="#EF9F27" fillPercent={44} />
        <ScoreBar label="Restoration potential" status="Strong" color="hsl(var(--success))" fillPercent={83} />
      </div>

      <div className="bg-secondary border-l-[3px] border-primary rounded-r-lg md:rounded-r-[10px] p-3 md:p-4 mb-3.5 flex items-start gap-3">
        <Image
            src={content.testimonialImage}
            alt="Testimonial author"
            width={40}
            height={40}
            className="rounded-full object-cover"
        />
        <div>
            <p className="text-xs italic text-accent-dark leading-relaxed mb-1.5">"{content.testimonialQuote}"</p>
            <p className="text-xs font-medium text-accent-dark">{content.testimonialAuthor}</p>
        </div>
      </div>

      <div className="bg-white border-[0.5px] border-border rounded-[10px] md:rounded-[12px] p-[13px] mb-4">
        <p className="text-[13px] font-medium text-text-primary mb-1.5">What this means for you</p>
        <p className="text-xs text-text-secondary leading-relaxed" dangerouslySetInnerHTML={{ __html: content.bridgeBody }} />
      </div>

      <button
        onClick={onWatchVideo}
        className="w-full p-[15px] md:p-[17px] bg-primary text-primary-foreground font-inter text-sm md:text-[15px] font-medium rounded-[8px] md:rounded-[10px] cursor-pointer hover:bg-accent-dark transition-colors duration-200"
      >
        Watch your personalized restoration plan
      </button>
      <p className="text-xs text-muted-foreground text-center mt-2">4 minutes · No obligation</p>
    </div>
  );
};

const VSLScreen = () => {
  useEffect(() => {
    const scriptId = 'vturb-player-script';
    if (document.getElementById(scriptId)) {
      return;
    }
    const s = document.createElement("script");
    s.id = scriptId;
    s.src = "https://scripts.converteai.net/15c55340-cc1a-4abb-9c8a-da5918cd9642/players/69e920ec0b351269d470ea54/v4/player.js";
    s.async = true;
    document.head.appendChild(s);
  }, []);

  return (
    <div className="bg-card p-[22px_18px] sm:p-[24px_20px] md:p-7">
      <h2 className="font-headline text-[21px] sm:text-[22px] md:text-[25px] font-semibold text-text-primary text-center leading-[1.3] mb-2">
        Your Covenant Protocol Is Ready
      </h2>
      <p className="text-[13px] text-text-secondary text-center mb-6">
        Watch this short video before you do anything else.
      </p>
      <div id="vturb-embed" dangerouslySetInnerHTML={{ __html: '<vturb-smartplayer id="vid-69e920ec0b351269d470ea54" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"></vturb-smartplayer>' }} />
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

  const handleWatchVideo = () => setScreen('vsl');

  const renderScreen = () => {
    switch (screen) {
      case 'prequiz':
        return <PreQuizScreen onStartQuiz={handleStartQuiz} />;
      case 'quiz':
        return <QuizScreen onComplete={handleQuizComplete} />;
      case 'loading':
        return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
      case 'result':
        return <ResultScreen answers={answers} onWatchVideo={handleWatchVideo} />;
      case 'vsl':
        return <VSLScreen />;
      default:
        return <PreQuizScreen onStartQuiz={handleStartQuiz} />;
    }
  };

  if (!isClient) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="spinner w-11 h-11 rounded-full border-2 border-bar-bg border-t-2 border-t-primary"></div>
      </div>
    );
  }

  return (
    <main className="bg-background min-h-screen font-body">
      <div className="max-w-[480px] md:max-w-[580px] lg:max-w-[620px] mx-auto">
        <div key={screen} className="animate-fade-in-up">
          {renderScreen()}
        </div>
      </div>
    </main>
  );
}
