
import React, { useState, useCallback } from 'react';
import { AnalysisResult } from './types';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
import { analyzeDataWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    setAnalysis(null);
    setError(null);
  };

  const handleAnalyze = useCallback(async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const fileContent = await file.text();
      const result = await analyzeDataWithGemini(fileContent);
      setAnalysis(result);
    } catch (err) {
      console.error("Analysis Error:", err);
      setError(err instanceof Error ? err.message : "An unknown error occurred during analysis.");
    } finally {
      setIsLoading(false);
    }
  }, [file]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-700">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-indigo-400">Upload Your Data File</h2>
          <p className="text-center text-gray-400 mb-8">
            Upload a CSV or text file containing your company data. Gemini will automatically analyze it and generate an interactive dashboard for you.
          </p>
          <FileUpload onFileChange={handleFileChange} onAnalyze={handleAnalyze} isLoading={isLoading} />
          
          {error && (
            <div className="mt-6 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
        </div>

        <div className="mt-12">
          {isLoading && <LoadingSpinner />}
          {!isLoading && analysis && <Dashboard result={analysis} />}
          {!isLoading && !analysis && !error && (
             <div className="text-center text-gray-500 mt-16">
                <p className="text-lg">Your dashboard will appear here once the analysis is complete.</p>
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
