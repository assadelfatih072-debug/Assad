import { useEffect, useState } from 'react';
import questionsData from './data.json';

export interface Question {
  id: number;
  topic: string;
  text: string;
  options: { id: string; text: string }[];
  correctAnswerId: string;
}

const questions: Question[] = questionsData as Question[];

function InitialModal({ onStart }: { onStart: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl transform transition-all text-center space-y-6">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight leading-snug">
          امتحان بسام <br /> للعبور بسلام
        </h2>
        <p className="text-slate-600">
          امتحان كيمياء عامة شامل يغطي الغازات، المحاليل، والاتزان الكيميائي. يتكون من 100 سؤال اختياري.
        </p>
        <button
          onClick={onStart}
          className="w-full py-3.5 px-6 mt-4 text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all focus:outline-none focus:ring-4 focus:ring-indigo-100"
        >
          ابدأ الامتحان الآن
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleSelectAnswer = (questionId: number, optionId: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswerId) {
        score++;
      }
    });
    return score;
  };

  const handleSubmit = () => {
    if (window.confirm("هل أنت متأكد من تسليم الإجابات؟")) {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!hasStarted) {
    return <InitialModal onStart={() => setHasStarted(true)} />;
  }

  if (isSubmitted) {
    const score = calculateScore();
    const percentage = (score / questions.length) * 100;
    
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">النتيجة النهائية</h2>
          <div className="flex justify-center items-end gap-2 mb-2">
            <span className="text-6xl font-black text-indigo-600">{score}</span>
            <span className="text-2xl text-slate-500 font-medium mb-1">/ {questions.length}</span>
          </div>
          <p className="text-lg text-slate-600 font-medium">النسبة المئوية: {percentage.toFixed(1)}%</p>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">مراجعة الإجابات:</h3>
          {questions.map((q, idx) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctAnswerId;
            const isUnanswered = !userAnswer;

            return (
              <div key={q.id} className={`p-6 rounded-2xl border ${isCorrect ? 'border-emerald-200 bg-emerald-50/50' : (isUnanswered ? 'border-amber-200 bg-amber-50/50' : 'border-rose-200 bg-rose-50/50')}`}>
                <div className="flex gap-4 mb-4">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                    ${isCorrect ? 'bg-emerald-100 text-emerald-700' : (isUnanswered ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700')}`}>
                    {q.id}
                  </div>
                  <h4 className="text-lg font-medium text-slate-800 leading-relaxed pt-0.5">{q.text}</h4>
                </div>
                
                <div className="grid gap-2 pr-12">
                  {q.options.map((opt) => {
                    const isOptionUserAnswer = userAnswer === opt.id;
                    const isOptionCorrect = q.correctAnswerId === opt.id;
                    
                    let bgClass = "bg-white border-slate-200 text-slate-600";
                    if (isOptionCorrect) {
                      bgClass = "bg-emerald-100 border-emerald-300 text-emerald-800 font-semibold";
                    } else if (isOptionUserAnswer && !isCorrect) {
                      bgClass = "bg-rose-100 border-rose-300 text-rose-800 font-semibold";
                    }

                    return (
                      <div key={opt.id} className={`p-3 rounded-xl border flex items-center gap-3 ${bgClass}`}>
                        <span className="w-6 font-bold opacity-70">{opt.id}</span>
                        <span>{opt.text}</span>
                        {isOptionCorrect && <svg className="w-5 h-5 mr-auto text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>}
                        {isOptionUserAnswer && !isCorrect && <svg className="w-5 h-5 mr-auto text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active exam view
  const currentQ = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar for Navigation */}
      <div className="w-full md:w-80 bg-white border-l border-slate-200 flex flex-col h-auto md:h-screen sticky top-0 hidden md:flex p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">🧪</div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">كيمياء عامة</h1>
            <p className="text-xs text-slate-500">100 سؤال اختيار من متعدد</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-700">خريطة الأسئلة</h2>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">المجاب عليه: {answeredCount}/{questions.length}</span>
          </div>
          <div className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-1.5">
            {questions.map((q, idx) => {
              const isAnswered = !!answers[q.id];
              const isCurrent = idx === currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-full aspect-square rounded-md text-xs font-semibold flex items-center justify-center transition-colors
                    ${isCurrent ? 'ring-2 ring-indigo-600 ring-offset-1' : ''}
                    ${isAnswered ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`
                  }
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>
        <div className="pt-6 mt-4 border-t border-slate-200">
          <button 
            onClick={handleSubmit}
            className="w-full py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors"
          >
            تسليم الامتحان
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:h-screen md:overflow-y-auto pb-24 md:pb-0">
        <div className="flex-1 max-w-3xl w-full mx-auto p-4 md:p-8 flex flex-col justify-center">
          
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
               <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-semibold tracking-wide">
                {currentQ.topic}
              </span>
              <span className="text-slate-500 font-medium">سؤال {currentQ.id} من {questions.length}</span>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 leading-relaxed">
              {currentQ.text}
            </h2>
          </div>

          <div className="space-y-3 relative">
            {currentQ.options.map((opt) => {
              const isSelected = answers[currentQ.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectAnswer(currentQ.id, opt.id)}
                  className={`w-full text-right p-5 rounded-2xl border-2 transition-all flex items-center gap-4 group
                    ${isSelected ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'}
                  `}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors
                    ${isSelected ? 'border-indigo-600' : 'border-slate-300 group-hover:border-indigo-400'}
                  `}>
                    {isSelected && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                  </div>
                  <div className="flex items-center gap-2 flex-1">
                    <span className={`font-bold ${isSelected ? 'text-indigo-700' : 'text-slate-500 group-hover:text-slate-700'}`}>
                      {opt.id})
                    </span>
                    <span className={`text-lg font-medium ${isSelected ? 'text-indigo-950' : 'text-slate-700'}`}>
                      {opt.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
        
        {/* Mobile Navigation Footer (visible only on small screens without sidebar, but we keep it here generally for next/prev) */}
        <div className="max-w-3xl w-full mx-auto p-4 md:p-8 flex items-center justify-between mt-auto">
          <button
            onClick={() => setCurrentQuestionIndex(i => Math.max(0, i - 1))}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 bg-white border border-slate-200 rounded-xl font-semibold text-slate-600 disabled:opacity-50 hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            السابق
          </button>
          
          <div className="md:hidden">
            <button 
              onClick={handleSubmit}
              className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors"
            >
              تسليم
            </button>
          </div>

          <button
            onClick={() => setCurrentQuestionIndex(i => Math.min(questions.length - 1, i + 1))}
            disabled={currentQuestionIndex === questions.length - 1}
             className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold disabled:opacity-50 hover:bg-indigo-700 transition-colors flex items-center gap-2"
          >
            التالي
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
