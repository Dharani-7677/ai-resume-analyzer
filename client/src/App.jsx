import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);

  // Handle local application file input state check changes trigger parameters
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setError('');
    } else {
      setError('Please select a valid PDF file only, bro!');
      setFile(null);
    }
  };

  // Submit file binary payload multi-part stream engine context dynamic flow
  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a resume file first!');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysisResult(null);

    const formData = new FormData();
    formData.append('resume', file); // Field name matched directly with upload backend interceptor Multer property key

    try {
      // Connect dynamic payload directly target port local server address point location url link
      const res = await axios.post("https://YOUR-RENDER-BACKEND-URL.onrender.com/api/resumes/upload", formData);, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setAnalysisResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Something went wrong while connecting with Gemini Engine!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased font-sans pb-12">
      
      {/* Dynamic Header Structural Banner Navigation Core Layout Section */}
      <header className="border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              AI
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-white tracking-tight">AI Resume Analyzer</h1>
              <p className="text-xs text-slate-400">Gemini Core 2.0 Real-Time Pipeline Pro</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Cloud Server Pipeline Connected
          </div>
        </div>
      </header>

      {/* Main Container Layout Area Space Processing Grid Matrix View */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        
        {/* Left Grid Side Bar Section Column Components: Interactive Upload Workspace Form Control Card Panel */}
        <section className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
            <h2 className="text-lg font-bold text-white mb-2">Upload Resume Workspace</h2>
            <p className="text-sm text-slate-400 mb-6">Drop your standard technical engineering profile PDF resume structure to initiate Gemini core analyzer validation protocols.</p>
            
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500/50 rounded-xl p-6 text-center transition group bg-slate-950/40 relative cursor-pointer">
                <input 
                  type="file" 
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="space-y-2 pointer-events-none">
                  <div className="mx-auto w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition">
                    📂
                  </div>
                  <div className="text-sm font-medium text-slate-300">
                    {file ? <span className="text-indigo-400 font-semibold">{file.name}</span> : 'Click to select or drag PDF file'}
                  </div>
                  <p className="text-xs text-slate-500">Supported configuration formatting limit standard binary Max size: 5MB</p>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-medium">
                  ⚠️ {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !file}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm tracking-wide text-white transition shadow-lg flex items-center justify-center gap-2 ${
                  loading || !file 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none border border-slate-700/50' 
                    : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-indigo-500/10 active:scale-[0.98]'
                }`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Analyzing Core Profiles...
                  </>
                ) : '🎯 Run Core Intelligent Analysis'}
              </button>
            </form>
          </div>
        </section>

        {/* Right Grid Content Section Column Components: AI Analytics Core Generated Records JSON Display Dashboard View Output Results Container Panel */}
        <section className="lg:col-span-7">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm min-h-[400px] flex flex-col">
            <h2 className="text-lg font-bold text-white mb-1">Intelligent Live Analysis Board</h2>
            <p className="text-sm text-slate-400 mb-4">Real-time structured feedback parsed response indicators direct from Google AI Engine database parameters maps logs matrix.</p>
            
            <hr className="border-slate-800/80 mb-4" />

            {!analysisResult && !loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-800 rounded-xl bg-slate-950/20">
                <div className="text-4xl mb-3 opacity-40">🤖</div>
                <h3 className="text-sm font-semibold text-slate-300">Ready for System Execution</h3>
                <p className="text-xs text-slate-500 max-w-xs mt-1">Upload a professional engineering portfolio layout profile file and hit execution trigger to retrieve standard parameters reports visualization elements mapping charts structure lists look logs.</p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                <div className="w-12 h-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin mb-4"></div>
                <h3 className="text-sm font-semibold text-indigo-400 animate-pulse">De-segmenting Binary Streams & Querying AI Engine...</h3>
                <p className="text-xs text-slate-500 max-w-xs mt-1">Extracting text content buffer grids layout patterns configuration lines analysis workflow vectors properties records processing loops check.</p>
              </div>
            )}

            {analysisResult && (
              <div className="flex-1 space-y-6 animate-fadeIn">
                {/* Score Section View Card Metrics Panel Row Column Controls Element Design */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 flex flex-col justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Overall ATS Fit Score</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl font-black text-emerald-400">{analysisResult.atsScore}</span>
                      <span className="text-slate-500 text-sm">/ 100</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${analysisResult.atsScore}%` }}></div>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 flex flex-col justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Structural Evaluation Match</span>
                    <div className="text-sm font-bold text-white mt-2 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                      {analysisResult.matchingRole || 'General Technical Profile'}
                    </div>
                    <span className="text-xs text-slate-500 mt-1 block">Dynamic Role Classifications mapped logs metrics context profile matching levels</span>
                  </div>
                </div>

                {/* Analysis Breakdown Information Layout Blocks Boxes List Loops Records View */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2">🎯 Core Summary Overview</h3>
                    <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/40 text-sm text-slate-300 leading-relaxed">
                      {analysisResult.summary}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">✅ Key Strengths Identified</h3>
                      <ul className="space-y-2">
                        {analysisResult.strengths?.map((str, idx) => (
                          <li key={idx} className="text-xs text-slate-300 bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-lg flex items-start gap-2">
                            <span className="text-emerald-400 mt-0.5">✔</span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">⚠️ Areas for Critical Improvement</h3>
                      <ul className="space-y-2">
                        {analysisResult.weaknesses?.map((weak, idx) => (
                          <li key={idx} className="text-xs text-slate-300 bg-amber-500/5 border border-amber-500/10 p-2.5 rounded-lg flex items-start gap-2">
                            <span className="text-amber-400 mt-0.5">❗</span>
                            <span>{weak}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </section>

      </main>
    </div>
  );
}

export default App;