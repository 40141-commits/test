import React, { useState, useEffect } from 'react';
import InputSection from './components/InputSection';
import ResultDisplay from './components/ResultDisplay';
import HistoryDrawer from './components/HistoryDrawer';
import { GradingRequest, GradingResult, GradingStatus, GradingHistoryItem } from './types';
import { gradeExam } from './services/geminiService';
import { addHistoryItem, getHistory, deleteHistoryItem, clearHistory } from './services/dbService';

const App: React.FC = () => {
  const [question, setQuestion] = useState<string>('');
  const [rubric, setRubric] = useState<string>('');
  const [studentAnswer, setStudentAnswer] = useState<string>('');
  const [maxScore, setMaxScore] = useState<number>(10);
  
  const [status, setStatus] = useState<GradingStatus>(GradingStatus.IDLE);
  const [result, setResult] = useState<GradingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [history, setHistory] = useState<GradingHistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const items = await getHistory();
      setHistory(items);
    } catch (e) {
      console.error("Failed to load history", e);
    }
  };

  const handleGrade = async () => {
    setStatus(GradingStatus.GRADING);
    setError(null);
    setResult(null);

    const request: GradingRequest = {
      question,
      studentAnswer,
      rubric: rubric.trim() === '' ? undefined : rubric,
      maxScore,
    };

    try {
      const gradingResult = await gradeExam(request);
      setResult(gradingResult);
      setStatus(GradingStatus.SUCCESS);

      // Save to DB
      const historyItem: Omit<GradingHistoryItem, 'id'> = {
        timestamp: Date.now(),
        question,
        studentAnswer,
        rubric: request.rubric,
        maxScore,
        result: gradingResult
      };

      await addHistoryItem(historyItem);
      await loadHistory();

    } catch (err) {
      console.error(err);
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI กรุณาลองใหม่อีกครั้ง");
      setStatus(GradingStatus.ERROR);
    }
  };

  const resetForm = () => {
    setStudentAnswer('');
    setResult(null);
    setStatus(GradingStatus.IDLE);
  };

  const handleSelectHistory = (item: GradingHistoryItem) => {
    setQuestion(item.question);
    setRubric(item.rubric || '');
    setStudentAnswer(item.studentAnswer);
    setMaxScore(item.maxScore);
    setResult(item.result);
    setStatus(GradingStatus.SUCCESS);
    setIsHistoryOpen(false);
  };

  const handleDeleteHistory = async (id: number) => {
    if (window.confirm("คุณแน่ใจหรือไม่ที่จะลบรายการนี้?")) {
      await deleteHistoryItem(id);
      await loadHistory();
    }
  };

  const handleClearHistory = async () => {
    if (window.confirm("คุณแน่ใจหรือไม่ที่จะลบประวัติทั้งหมด?")) {
      await clearHistory();
      await loadHistory();
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <HistoryDrawer 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistory}
        onDelete={handleDeleteHistory}
        onClearAll={handleClearHistory}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-2 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight hidden sm:block">AI Exam Grader</h1>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight sm:hidden">AI Grader</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>ประวัติ <span className="hidden sm:inline">({history.length})</span></span>
            </button>
            <div className="text-sm text-gray-500 hidden md:block">
              Powered by Google Gemini 3
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Intro Text */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl font-sans">
            ระบบตรวจข้อสอบข้อเขียนอัตโนมัติ
          </h2>
          <p className="mt-3 text-xl text-gray-500 sm:mt-4">
            ให้ AI ช่วยตรวจคำตอบ วิเคราะห์จุดแข็งจุดอ่อน และให้คะแนนอย่างแม่นยำ
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column: Inputs */}
          <div className="w-full lg:w-1/2 sticky top-24">
            <InputSection 
              question={question}
              setQuestion={setQuestion}
              rubric={rubric}
              setRubric={setRubric}
              studentAnswer={studentAnswer}
              setStudentAnswer={setStudentAnswer}
              maxScore={maxScore}
              setMaxScore={setMaxScore}
              onGrade={handleGrade}
              isLoading={status === GradingStatus.GRADING}
            />
          </div>

          {/* Right Column: Results */}
          <div className="w-full lg:w-1/2">
             {status === GradingStatus.IDLE && (
                <div className="bg-white/50 border-2 border-dashed border-gray-300 rounded-xl p-12 text-center text-gray-400">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    <p className="text-lg">กรอกข้อมูลทางซ้ายมือแล้วกด "ตรวจคำตอบ" เพื่อเริ่มใช้งาน</p>
                    {history.length > 0 && (
                      <button 
                        onClick={() => setIsHistoryOpen(true)}
                        className="mt-4 text-primary hover:underline text-sm"
                      >
                        หรือดูประวัติการตรวจก่อนหน้า
                      </button>
                    )}
                </div>
             )}

             {status === GradingStatus.ERROR && (
               <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-600 animate-pulse">
                  <p>{error}</p>
               </div>
             )}

             {status === GradingStatus.SUCCESS && result && (
               <div className="space-y-4">
                  <ResultDisplay result={result} />
                  <div className="flex justify-end gap-4">
                      <button 
                         onClick={() => {
                           setStudentAnswer('');
                           setResult(null);
                           setStatus(GradingStatus.IDLE);
                         }}
                         className="text-gray-500 hover:text-gray-700 underline text-sm px-4 py-2"
                      >
                        ตรวจคนถัดไป (Clear Answer)
                      </button>
                      <button 
                        onClick={resetForm}
                        className="bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                      >
                        ล้างข้อมูลทั้งหมด (Reset All)
                      </button>
                  </div>
               </div>
             )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;