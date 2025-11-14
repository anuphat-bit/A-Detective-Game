
import React, { useState, useCallback, useEffect } from 'react';
import { View, Suspect, Clue, Question } from './types';
import { SUSPECTS, CLUES } from './constants';
import GameScreen from './components/GameScreen';
import { MapIcon, CheckCircleIcon, XCircleIcon, SearchIcon, FingerprintIcon, LibraryCardIcon, CctvIcon, PostItIcon, KeyIcon, PowerIcon, CloseIcon, FolderIcon } from './components/Icons';

// FIX: Explicitly type ClueCard as a React.FC to resolve a TypeScript error.
// The type system was failing to recognize it as a component that can accept a 'key' prop,
// leading to a type error when used in a list.
// --- Clue Card Component ---
const ClueCard: React.FC<{ clue: Clue; onClick: () => void; isNew: boolean }> = ({ clue, onClick, isNew }) => {
    const Icon = clue.icon;
    const animationClasses = isNew
        ? 'animate-highlight z-10'
        : 'transform transition-transform hover:scale-110';

    return (
        <button onClick={onClick} className={`w-20 h-28 sm:w-24 sm:h-32 bg-parchment border-2 border-wood-dark rounded-lg flex flex-col items-center justify-center p-2 text-ink shadow-lg hover:border-wood-light focus:outline-none focus:ring-2 focus:ring-wood-light ${animationClasses}`}>
          <Icon className="w-10 h-10 mb-1" />
          <span className="text-xs text-center font-serif font-bold">{clue.text.split(':')[0]}</span>
        </button>
    );
};


// --- Clue Drawer Component ---
const ClueDrawer = ({ isOpen, onClose, foundClues, onClueClick, newClueId }: { isOpen: boolean; onClose: () => void; foundClues: Set<string>; onClueClick: (clueId: string) => void; newClueId: string | null; }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute inset-0 z-30" aria-modal="true">
            <div className="absolute inset-0 bg-black bg-opacity-60" onClick={onClose}></div>
            <div className="absolute bottom-0 left-0 right-0 bg-wood-dark bg-opacity-95 p-4 border-t-4 border-wood-light shadow-2xl animate-slide-in-up max-h-[60vh] flex flex-col">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-center text-parchment font-serif text-xl">เบาะแสที่รวบรวมได้</h3>
                    <button onClick={onClose} className="text-parchment hover:text-danger">
                        <CloseIcon className="w-8 h-8" />
                    </button>
                </div>
                <div className="flex-grow overflow-y-auto">
                    {foundClues.size > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 p-2">
                             {Array.from(foundClues).map((clueId: string) => (
                                <ClueCard key={clueId} clue={CLUES[clueId]} onClick={() => onClueClick(clueId)} isNew={clueId === newClueId} />
                            ))}
                        </div>
                    ) : (
                         <div className="flex items-center justify-center h-full">
                            <p className="text-wood-light italic">ยังไม่มีเบาะแส... เริ่มสอบสวนเพื่อหาหลักฐาน</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


// --- Interrogation Modal ---
const InterrogationModal = ({ suspect, onAskQuestion, onBack, questions, answer, onResetQuestion, unlockedQuestions }: { suspect: Suspect, onAskQuestion: (questionKey: string) => void, onBack: () => void, questions: Record<string, Question>, answer: string | null, onResetQuestion: () => void, unlockedQuestions: Set<string>}) => {
    const availableQuestions = Object.entries(questions).filter(([key, q]) => {
      return q.isInitiallyUnlocked || unlockedQuestions.has(`${suspect.id}-${key}`);
    });

    return (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center animate-fade-in z-20">
            <div className="bg-wood-dark border-4 border-wood-light rounded-xl shadow-2xl p-6 md:p-8 max-w-2xl w-full m-4">
                 <div className="text-center mb-6">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-wood-light">{suspect.title}</h2>
                    <p className="text-lg md:text-xl text-parchment">{suspect.name}</p>
                 </div>

                {answer === null ? (
                    <div className="space-y-3">
                        <p className="text-lg text-center text-parchment mb-4">คุณจะถามอะไร?</p>
                        {availableQuestions.map(([key, q]) => (
                           <button key={key} onClick={() => onAskQuestion(key)} className="w-full text-left p-3 sm:p-4 bg-ink bg-opacity-50 hover:bg-opacity-80 border-2 border-wood-light rounded-lg shadow-lg transition-all duration-300 flex items-center justify-between transform hover:translate-x-2">
                                <span className="text-sm sm:text-base">{q.question}</span>
                                <span className="text-wood-light text-2xl">›</span>
                            </button>
                        ))}
                    </div>
                ) : (
                     <div className="text-center">
                        <div className="bg-ink bg-opacity-50 border-2 border-wood-light rounded-lg p-4 sm:p-6 mb-6">
                            <p className="text-base sm:text-xl text-parchment leading-relaxed">"{answer}"</p>
                        </div>
                        <button onClick={onResetQuestion} className="px-6 py-2 bg-wood-light hover:bg-opacity-80 text-ink font-bold rounded-lg shadow-xl">ถามคำถามอื่น</button>
                    </div>
                )}
                 <div className="text-center mt-8">
                    <button onClick={onBack} className="px-6 py-2 sm:px-8 sm:py-3 bg-gray-700 hover:bg-gray-800 text-parchment text-base sm:text-lg font-bold rounded-lg shadow-xl transition-all duration-300">
                        กลับไปที่แผนที่
                    </button>
                 </div>
            </div>
        </div>
    )
};


// --- Clue Detail Modal ---
const ClueDetailModal = ({ clue, onClose }: { clue: Clue; onClose: () => void }) => {
  // FIX: Assign icon component to a capitalized variable before using it in JSX.
  // This is required because JSX treats lowercase tag names as HTML elements,
  // which was causing a misleading downstream error.
  const Icon = clue.icon;
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center animate-fade-in z-40">
      <div className="relative bg-parchment text-ink p-6 md:p-8 rounded-lg shadow-2xl max-w-md w-full border-4 border-wood-dark mx-4">
        <button onClick={onClose} className="absolute top-2 right-2 text-ink hover:text-danger">
          <CloseIcon className="w-8 h-8" />
        </button>
        <div className="flex flex-col items-center text-center">
          <Icon className="w-16 h-16 md:w-20 md:h-20 mb-4 text-wood-dark" />
          <h3 className="text-xl md:text-2xl font-serif font-bold mb-2">{clue.text}</h3>
          <p className="text-base md:text-lg">{clue.details}</p>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [view, setView] = useState<View>(View.TITLE);
  const [activeSuspect, setActiveSuspect] = useState<Suspect | null>(null);
  const [activeQuestionKey, setActiveQuestionKey] = useState<string | null>(null);
  const [foundClues, setFoundClues] = useState<Set<string>>(new Set());
  const [justFoundClueId, setJustFoundClueId] = useState<string | null>(null);
  const [selectedClue, setSelectedClue] = useState<Clue | null>(null);
  const [isClueDrawerOpen, setIsClueDrawerOpen] = useState(false);
  const [unlockedQuestions, setUnlockedQuestions] = useState<Set<string>>(new Set());

  const handleReset = useCallback(() => {
    setView(View.TITLE);
    setActiveSuspect(null);
    setActiveQuestionKey(null);
    setFoundClues(new Set());
    setJustFoundClueId(null);
    setSelectedClue(null);
    setIsClueDrawerOpen(false);
    setUnlockedQuestions(new Set());
  }, []);

  const handleStartGame = () => setView(View.INTRO);
  const handleEnterLibrary = () => setView(View.GAME);
  
  const handleCloseInterrogation = () => {
    setActiveSuspect(null);
    setActiveQuestionKey(null);
  };

  const handleSelectSuspect = (suspectId: string) => {
    setActiveSuspect(SUSPECTS[suspectId]);
    setActiveQuestionKey(null);
  };

  const handleAskQuestion = (questionKey: string) => {
    setActiveQuestionKey(questionKey);
    if (!activeSuspect) return;

    const question = activeSuspect.questions[questionKey];
    if (!question) return;

    // Reveal a clue if this question has one
    if (question.revealsClueId && !foundClues.has(question.revealsClueId)) {
      const clueId = question.revealsClueId;
      setFoundClues(prev => new Set(prev).add(clueId));
      setJustFoundClueId(clueId);
      setTimeout(() => setJustFoundClueId(null), 2500);
    }

    // Unlock another question if specified
    if (question.unlocksQuestion) {
      const { suspectId, questionKey: keyToUnlock } = question.unlocksQuestion;
      const newUnlockKey = `${suspectId}-${keyToUnlock}`;
      setUnlockedQuestions(prev => new Set(prev).add(newUnlockKey));
    }
  };
  
  const handleAccuse = (suspectId: string) => {
    if (suspectId === 'professor') {
      setView(View.GOOD_ENDING);
    } else {
      setView(View.BAD_ENDING);
    }
  };
  
  const handleClueCardClick = (clueId: string) => {
    setSelectedClue(CLUES[clueId]);
    setIsClueDrawerOpen(false);
  };

  const renderView = () => {
    switch (view) {
      case View.TITLE:
        return (
          <GameScreen>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-center font-bold text-parchment drop-shadow-lg mb-4">ปริศนาหนังสือที่หายไป</h1>
            <p className="text-lg sm:text-xl text-wood-light mb-6 sm:mb-8">A Detective Game</p>
            <button onClick={handleStartGame} className="px-6 py-2 sm:px-8 sm:py-3 bg-wood-dark hover:bg-ink text-parchment text-lg font-bold rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105">
              เริ่มเกม
            </button>
          </GameScreen>
        );

      case View.INTRO:
        return (
          <GameScreen>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-wood-light mb-6 border-b-2 border-wood-light pb-2">บทนำ</h2>
            <p className="text-base sm:text-lg leading-relaxed text-left max-w-2xl animate-fade-in">
              ลมเย็นพัดผ่านบานหน้าต่างของห้องสมุดมหาวิทยาลัย... เพียงไม่กี่ชั่วโมงก่อนงานเปิดตัวนิทรรศการ 'ต้นฉบับหนังสือหายาก' ที่ทุกคนรอคอย แต่แล้ว เสียงกรีดร้องของบรรณารักษ์ก็ดังขึ้น 'หนังสือหายไป!' ต้นฉบับที่มีอายุกว่าร้อยปีและมีมูลค่ามหาศาลได้หายไปจากตู้กระจกนิรภัยอย่างไร้ร่องรอย
              <br/><br/>
              คุณคือ... นักศึกษามหาวิทยาลัยธรรมดาๆ คนหนึ่ง แต่ด้วยความหลงใหลในนิยายสืบสวนสอบสวน คุณจึงตัดสินใจที่จะสวมบทบาทเป็นนักสืบเพื่อคลี่คลายคดีนี้ ก่อนที่ตำรวจจะมาถึงและทำให้คดีนี้กลายเป็นเพียงแฟ้มคดีที่ไร้สีสัน
            </p>
            <button onClick={handleEnterLibrary} className="mt-8 px-6 py-2 sm:px-8 sm:py-3 bg-wood-dark hover:bg-ink text-parchment text-lg font-bold rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105">
              เข้าสู่ห้องสมุด
            </button>
          </GameScreen>
        );

      case View.GAME:
          return (
             <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 pt-12 sm:pt-16">
                 <h2 className="text-3xl sm:text-4xl font-serif font-bold text-wood-light mb-4 drop-shadow-lg">แผนที่ห้องสมุด</h2>
                 <p className="text-base sm:text-lg text-parchment mb-6 sm:mb-8">เลือกสถานที่เพื่อเริ่มการสอบสวน</p>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full max-w-4xl">
                    {Object.values(SUSPECTS).map(suspect => (
                        <button key={suspect.id} onClick={() => handleSelectSuspect(suspect.id)} className="p-4 bg-ink bg-opacity-60 hover:bg-opacity-90 border-2 border-wood-light rounded-lg shadow-lg text-left transition-all duration-300 flex items-center transform hover:scale-105 backdrop-blur-sm">
                            <MapIcon />
                            <div>
                                <p className="font-bold text-lg text-parchment">{suspect.location}</p>
                                <p className="text-sm text-wood-light">พบกับ: {suspect.title}</p>
                            </div>
                        </button>
                    ))}
                 </div>
                 <button onClick={() => setView(View.ACCUSATION)} className="mt-8 sm:mt-12 px-8 py-3 sm:px-10 sm:py-4 bg-danger hover:bg-red-800 text-parchment text-lg sm:text-xl font-bold rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105">
                    ชี้ตัวคนร้าย
                 </button>
             </div>
          );

      case View.ACCUSATION:
        return (
            <GameScreen>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-wood-light mb-4">สรุปคดีและเบาะแส</h2>
                <p className="text-base sm:text-lg mb-6">พิจารณาหลักฐานทั้งหมด แล้วชี้ตัวคนร้าย!</p>

                <div className="bg-ink bg-opacity-50 border-2 border-wood-light rounded-lg p-4 sm:p-6 mb-8 w-full max-w-4xl">
                    <h3 className="text-lg sm:text-xl font-bold font-serif mb-4">เบาะแสที่รวบรวมได้:</h3>
                     <div className="flex justify-center flex-wrap gap-4">
                        {foundClues.size > 0 ? (
                            // FIX: Assign icon component to a capitalized variable before using it in JSX.
                            // This is required because JSX treats lowercase tag names as HTML elements.
                            Array.from(foundClues).map((clueId: string) => {
                                const clue = CLUES[clueId];
                                const ClueIcon = clue.icon;
                                return (
                                    <div key={clueId} className="flex flex-col items-center text-center w-24 sm:w-28">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-parchment border-2 border-wood-dark rounded-full flex items-center justify-center p-2 text-ink shadow-lg">
                                            <ClueIcon className="w-10 h-10 sm:w-12 sm:h-12" />
                                        </div>
                                        <p className="text-xs mt-2 text-parchment font-semibold">{clue.text}</p>
                                    </div>
                                );
                            })
                        ) : (
                            <p className="text-wood-light italic">ยังไม่มีเบาะแส... กลับไปสำรวจเพิ่มเติม</p>
                        )}
                    </div>
                </div>

                <p className="text-lg mb-6 font-bold">ใครคือคนร้ายตัวจริง?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
                    {Object.values(SUSPECTS).map(suspect => (
                        <button key={suspect.id} onClick={() => handleAccuse(suspect.id)} className="p-4 bg-wood-dark hover:bg-danger text-parchment rounded-lg shadow-lg text-center transition-all duration-300 flex flex-col items-center justify-center transform hover:scale-105 min-h-[100px]">
                           <span className="font-bold text-lg">{suspect.title}</span>
                           <span className="text-sm text-wood-light">{suspect.name}</span>
                        </button>
                    ))}
                </div>
                 <button onClick={() => setView(View.GAME)} className="mt-8 px-6 py-2 bg-gray-600 hover:bg-gray-700 text-parchment rounded-lg shadow-xl transition-all duration-300">
                      กลับไปสืบสวนต่อ
                  </button>
            </GameScreen>
        );

      case View.GOOD_ENDING:
        return (
          <GameScreen>
            <CheckCircleIcon />
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-green-400 mb-4">คุณไขคดีสำเร็จ! 🎉</h2>
            <div className="bg-ink bg-opacity-50 border-2 border-wood-light rounded-lg p-4 sm:p-6 mb-6 w-full max-w-2xl text-left leading-relaxed">
              <p className="mb-4 text-base sm:text-lg">"หลักฐานทั้งหมดชี้ไปที่คุณ!"</p>
              <p className="mb-4 text-base sm:text-lg">"ลายมือในโพสต์อิทตรงกับคุณ รอยนิ้วมือก็เป็นของคุณและคุณคือคนเดียวที่รู้วิธีปิดระบบไฟชั่วคราว..."</p>
              <p className="font-bold text-wood-light text-base sm:text-lg">อาจารย์ประวัติศาสตร์: "...ฉันก็แค่ต้องการหนังสือเล่มนั้นเพื่อให้งานวิจัยของฉันสมบูรณ์! ไม่มีใครเข้าใจคุณค่าของมันเท่าฉัน... แต่ฉันไม่คิดว่าคุณจะจับได้เร็วขนาดนี้"</p>
            </div>
            <button onClick={handleReset} className="mt-4 px-8 py-3 bg-wood-dark hover:bg-ink text-parchment text-lg font-bold rounded-lg shadow-xl transition-all duration-300">
              เล่นใหม่
            </button>
          </GameScreen>
        );

      case View.BAD_ENDING:
        return (
          <GameScreen>
            <XCircleIcon />
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-danger mb-4">คุณจับผิดตัว...</h2>
            <p className="text-lg sm:text-xl text-center max-w-xl mb-8">คนร้ายที่แท้จริงยังคงลอยนวล และนิทรรศการต้องถูกยกเลิก</p>
            <button onClick={handleReset} className="mt-4 px-8 py-3 bg-wood-dark hover:bg-ink text-parchment text-lg font-bold rounded-lg shadow-xl transition-all duration-300">
              ลองอีกครั้ง
            </button>
          </GameScreen>
        );

      default:
        return <div>Error</div>;
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-library-bg bg-cover bg-center overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"></div>
      <div className="relative z-10 w-full h-full">
         {renderView()}
      </div>
      
       {view === View.GAME && (
        <>
        <button onClick={() => setIsClueDrawerOpen(true)} className={`fixed bottom-4 right-4 bg-wood-dark hover:bg-ink border-2 border-wood-light text-parchment font-bold py-3 px-5 rounded-full shadow-lg flex items-center gap-3 transition-all duration-300 transform hover:scale-105 z-20 ${justFoundClueId ? 'animate-pulse-glow' : ''}`}>
          <FolderIcon />
          <span>เบาะแส ({foundClues.size}/{Object.keys(CLUES).length})</span>
        </button>
        <ClueDrawer
            isOpen={isClueDrawerOpen}
            onClose={() => setIsClueDrawerOpen(false)}
            foundClues={foundClues}
            onClueClick={handleClueCardClick}
            newClueId={justFoundClueId}
        />
        </>
      )}

      {activeSuspect && (
          <InterrogationModal 
            suspect={activeSuspect}
            onAskQuestion={handleAskQuestion}
            onBack={handleCloseInterrogation}
            questions={activeSuspect.questions}
            answer={activeQuestionKey !== null ? activeSuspect.questions[activeQuestionKey].answer : null}
            onResetQuestion={() => setActiveQuestionKey(null)}
            unlockedQuestions={unlockedQuestions}
           />
      )}

      {selectedClue && (
        <ClueDetailModal clue={selectedClue} onClose={() => setSelectedClue(null)} />
      )}
      
      {justFoundClueId && !isClueDrawerOpen && (
          <div className="fixed bottom-24 right-4 bg-green-900 border-2 border-green-400 text-white p-3 sm:p-4 rounded-lg shadow-2xl animate-slide-in-up z-40">
            <p className="font-bold text-base sm:text-lg flex items-center"><SearchIcon />{CLUES[justFoundClueId].text}</p>
          </div>
        )}
    </div>
  );
}
