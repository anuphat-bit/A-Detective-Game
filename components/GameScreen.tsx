import React from 'react';

interface GameScreenProps {
  children: React.ReactNode;
}

const GameScreen: React.FC<GameScreenProps> = ({ children }) => {
  return (
    <div className="relative z-10 w-full min-h-screen mx-auto flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-wood-dark bg-opacity-80 border-4 border-wood-light rounded-xl shadow-2xl p-4 sm:p-6 md:p-10 backdrop-blur-md animate-fade-in flex flex-col items-center">
        {children}
      </div>
    </div>
  );
};

export default GameScreen;