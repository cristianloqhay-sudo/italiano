import React, { useState, useEffect } from 'react';
import { APP_DATA } from '../constants';
import { QuizQuestion, VocabItem } from '../types';
import { RefreshCcw, BookOpen, Check, X } from 'lucide-react';

export const Quiz: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [questionAnswered, setQuestionAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  useEffect(() => {
    generateQuiz();
  }, []);

  const generateQuiz = () => {
    const allVocab: VocabItem[] = [];
    Object.keys(APP_DATA).forEach(key => {
      allVocab.push(...APP_DATA[key].items);
    });

    // Shuffle vocabulary
    const shuffle = <T,>(array: T[]): T[] => {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    const shuffledVocab = shuffle(allVocab);
    const quizItems = shuffledVocab.slice(0, 10);

    const generatedQuestions: QuizQuestion[] = quizItems.map(item => {
      const correct = item.es;
      const pool = allVocab.filter(v => v.es !== correct);
      const shuffledPool = shuffle(pool);
      const incorrectOptions = shuffledPool.slice(0, 2).map(v => v.es);
      
      let options = shuffle([...incorrectOptions, correct]);
      let questionText = `Traduce la palabra: "${item.it}"`;
      let correctAnswerText = correct;

      // 50% chance for phrase question if available
      if (Math.random() < 0.5 && item.fraseIt && item.fraseEs) {
        questionText = `Si alguien dice: "${item.fraseIt}", ¿cuál es el significado más cercano?`;
        correctAnswerText = item.fraseEs;

        // Generate distractors for phrase
        const phraseDistractors = [];
        phraseDistractors.push(item.es); // Use the word itself as a distractor
        
        const contextPool = allVocab.filter(v => v.fraseEs && v.fraseEs !== correctAnswerText);
        const randomDistractor = shuffle(contextPool)[0];
        
        if (randomDistractor && randomDistractor.fraseEs) {
          phraseDistractors.push(randomDistractor.fraseEs);
        } else {
          phraseDistractors.push("No se entiende el contexto");
        }
        
        // Ensure unique
        const uniqueOptions = Array.from(new Set([correctAnswerText, ...phraseDistractors]));
        
        // Fill if needed
        while(uniqueOptions.length < 3) {
           const filler = shuffle(allVocab.filter(v => !uniqueOptions.includes(v.es)))[0].es;
           if(filler) uniqueOptions.push(filler);
           else break;
        }
        
        options = shuffle(uniqueOptions.slice(0, 3));
      }

      return {
        question: questionText,
        correctAnswer: correctAnswerText,
        options: options
      };
    });

    setQuestions(generatedQuestions);
    setScore(0);
    setCurrentQuestionIndex(0);
    setIsFinished(false);
    setQuestionAnswered(false);
    setSelectedOption(null);
  };

  const handleOptionClick = (option: string) => {
    if (questionAnswered) return;

    setQuestionAnswered(true);
    setSelectedOption(option);

    const currentQ = questions[currentQuestionIndex];
    if (option === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setQuestionAnswered(false);
        setSelectedOption(null);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  if (questions.length === 0) return <div className="p-8 text-center">Cargando test...</div>;

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    let feedback = '';
    if (percentage >= 80) feedback = '¡Felicidades! Tienes un excelente dominio del vocabulario.';
    else if (percentage >= 50) feedback = '¡Buen trabajo! Estás en el camino correcto.';
    else feedback = 'Necesitas un poco más de práctica.';

    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-xl shadow-lg border-t-4 border-[#3A5A40] text-center animate-fade-in">
        <h3 className="text-3xl font-bold text-[#3A5A40] mb-4">Test Completado</h3>
        <p className="text-2xl mb-4 text-gray-600">Tu puntuación final es:</p>
        <div className="text-6xl font-extrabold text-[#D4A373] mb-2">{score}/{questions.length}</div>
        <p className="text-lg text-gray-500 mb-6">({percentage}%)</p>
        <p className="text-xl text-gray-800 font-medium mb-8">{feedback}</p>
        
        <div className="bg-[#FDFBF7] p-6 rounded-lg border border-[#DAD7CD] mb-8">
           <h4 className="text-xl font-bold text-[#D4A373] mb-3">¡Lleva tu italiano al siguiente nivel!</h4>
           <p className="text-gray-700 mb-4">Domina estas palabras y muchas más con fluidez en nuestro curso completo.</p>
           <a 
             href="https://go.hotmart.com/U103170151V" 
             target="_blank" 
             rel="noopener noreferrer"
             className="inline-flex items-center justify-center bg-[#D4A373] text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-[#b08d55] transition-colors w-full sm:w-auto"
           >
             <BookOpen className="w-5 h-5 mr-2" />
             Iniciar Curso Digital
           </a>
        </div>
        
        <button 
          onClick={generateQuiz}
          className="inline-flex items-center text-gray-600 font-semibold py-2 px-6 hover:text-[#3A5A40] transition-colors"
        >
          <RefreshCcw className="w-4 h-4 mr-2" />
          Reiniciar Test
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg border-t-4 border-[#3A5A40]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#3A5A40]">🧠 Test de Vocabulario</h2>
        <span className="text-sm font-semibold text-gray-500">Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
      </div>

      <div className="mb-8">
        <p className="text-xl font-medium text-gray-800 leading-relaxed">{currentQuestion.question}</p>
      </div>

      <div className="space-y-3">
        {currentQuestion.options.map((option, idx) => {
          let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex justify-between items-center ";
          
          if (questionAnswered) {
             if (option === currentQuestion.correctAnswer) {
               btnClass += "bg-green-50 border-green-500 text-green-800";
             } else if (option === selectedOption) {
               btnClass += "bg-red-50 border-red-500 text-red-800";
             } else {
               btnClass += "bg-gray-50 border-transparent opacity-50";
             }
          } else {
            btnClass += "bg-gray-50 border-transparent hover:bg-gray-100 hover:border-gray-300 cursor-pointer";
          }

          return (
            <button 
              key={idx} 
              className={btnClass}
              onClick={() => handleOptionClick(option)}
              disabled={questionAnswered}
            >
              <span className="font-medium">{option}</span>
              {questionAnswered && option === currentQuestion.correctAnswer && <Check className="w-5 h-5 text-green-600" />}
              {questionAnswered && option === selectedOption && option !== currentQuestion.correctAnswer && <X className="w-5 h-5 text-red-600" />}
            </button>
          );
        })}
      </div>
      
      <div className="mt-6 flex justify-between items-center">
        <p className="text-sm font-bold text-gray-600">Puntuación: {score}</p>
        <div className="w-32 bg-gray-200 rounded-full h-2">
           <div 
             className="bg-[#3A5A40] h-2 rounded-full transition-all duration-300" 
             style={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
           ></div>
        </div>
      </div>
    </div>
  );
};