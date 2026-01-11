import React from 'react';

interface InputSectionProps {
  question: string;
  setQuestion: (val: string) => void;
  rubric: string;
  setRubric: (val: string) => void;
  studentAnswer: string;
  setStudentAnswer: (val: string) => void;
  maxScore: number;
  setMaxScore: (val: number) => void;
  onGrade: () => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({
  question,
  setQuestion,
  rubric,
  setRubric,
  studentAnswer,
  setStudentAnswer,
  maxScore,
  setMaxScore,
  onGrade,
  isLoading
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        ข้อมูลการสอบ (Exam Input)
      </h2>

      {/* Question Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          โจทย์ข้อสอบ (Question) <span className="text-red-500">*</span>
        </label>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
          rows={3}
          placeholder="เช่น จงอธิบายสาเหตุของการเกิดภาวะโลกร้อน..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          disabled={isLoading}
        />
      </div>

      {/* Rubric Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          เกณฑ์การให้คะแนน หรือ เฉลย (Rubric / Key)
        </label>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
          rows={3}
          placeholder="เช่น ต้องมีคีย์เวิร์ด: ก๊าซเรือนกระจก, การตัดไม้ทำลายป่า..."
          value={rubric}
          onChange={(e) => setRubric(e.target.value)}
          disabled={isLoading}
        />
        <p className="text-xs text-gray-500 mt-1">
          หากไม่ระบุ AI จะใช้เกณฑ์มาตรฐานทั่วไป
        </p>
      </div>

      {/* Max Score Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          คะแนนเต็ม (Max Score)
        </label>
        <input
          type="number"
          min="1"
          max="1000"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
          value={maxScore}
          onChange={(e) => setMaxScore(parseInt(e.target.value) || 10)}
          disabled={isLoading}
        />
      </div>

      {/* Student Answer Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          คำตอบของนักเรียน (Student Answer) <span className="text-red-500">*</span>
        </label>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition bg-indigo-50"
          rows={6}
          placeholder="วางคำตอบที่ต้องการตรวจที่นี่..."
          value={studentAnswer}
          onChange={(e) => setStudentAnswer(e.target.value)}
          disabled={isLoading}
        />
      </div>

      {/* Action Button */}
      <button
        onClick={onGrade}
        disabled={isLoading || !question || !studentAnswer}
        className={`w-full py-3 px-6 rounded-lg text-white font-bold text-lg shadow-md transition-all duration-200 transform hover:-translate-y-0.5
          ${isLoading || !question || !studentAnswer
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-primary to-secondary hover:shadow-lg'
          }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            กำลังตรวจข้อสอบ... (Grading)
          </span>
        ) : (
          "ตรวจคำตอบ (Grade Now)"
        )}
      </button>
    </div>
  );
};

export default InputSection;