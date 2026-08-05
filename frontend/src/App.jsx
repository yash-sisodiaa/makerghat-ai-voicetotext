import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Upload, Mic, Users, Clock, AlertCircle } from 'lucide-react';

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('https://makerghat-ai-voicetotext.onrender.com/api/audio/sessions');
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching history", err);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('audio', file);

    try {
      const res = await axios.post('https://makerghat-ai-voicetotext.onrender.com/api/audio/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setAnalysis(res.data);
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert('Error processing audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-white to-purple-50 p-4 md:p-8 font-sans selection:bg-indigo-100">
      <header className="max-w-6xl mx-auto mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl shadow-lg shadow-indigo-200">
              <Mic className="text-white" size={28} />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-900 to-purple-800">
              Classroom Voice Analytics
            </span>
          </h1>
          <p className="text-indigo-600/70 font-medium mt-2 ml-14 tracking-wide text-sm uppercase">MakerGhat AI Prototype</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar: Upload & History */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upload Card */}
          <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl shadow-indigo-100/50 border border-white/50 relative overflow-hidden group transition-all hover:bg-white/90">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-100 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>
            
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Upload size={22} className="text-indigo-500"/> Upload Audio
            </h2>
            
            <div className="relative border-2 border-dashed border-indigo-200 rounded-2xl p-8 text-center hover:bg-indigo-50/50 transition-colors group-hover:border-indigo-400">
              <input 
                type="file" 
                accept="audio/*" 
                onChange={handleFileChange} 
                className="hidden" 
                id="audio-upload"
              />
              <label htmlFor="audio-upload" className="cursor-pointer flex flex-col items-center">
                <div className="bg-gradient-to-br from-indigo-100 to-purple-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform shadow-sm">
                  <Mic className="text-indigo-600" size={28}/>
                </div>
                <span className="text-sm text-gray-700 font-semibold mb-1">
                  {file ? file.name : 'Drag & drop or browse'}
                </span>
                <span className="text-xs text-gray-400 font-medium">MP3, WAV up to 100MB</span>
              </label>
            </div>
            
            <button
              onClick={handleUpload}
              disabled={!file || loading}
              className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 rounded-xl font-bold tracking-wide hover:shadow-lg hover:shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Analyzing with AI...
                </span>
              ) : 'Analyze Audio'}
            </button>
          </div>

          {/* History Card */}
          <div className="bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl shadow-indigo-100/50 border border-white/50 max-h-[400px] flex flex-col">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-purple-500"/> Recent Sessions
            </h2>
            <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar flex-1">
              {history.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">No history yet</p>
              ) : (
                history.map((h, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setAnalysis(h)}
                    className="w-full text-left p-3.5 hover:bg-white rounded-xl border border-transparent hover:border-indigo-100 hover:shadow-sm transition-all group"
                  >
                    <p className="text-sm font-semibold text-gray-700 truncate group-hover:text-indigo-600 transition-colors">{h.filename}</p>
                    <p className="text-xs text-gray-400 mt-1 font-medium">{new Date(h.createdAt).toLocaleDateString()} at {new Date(h.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Area: Dashboard */}
        <div className="lg:col-span-8 space-y-6 flex flex-col h-full">
          {analysis ? (
            <div className="animate-fade-in-up flex-1 flex flex-col gap-6">
              
              {/* Summary */}
              {analysis.summary && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-3xl shadow-sm border border-blue-100/50">
                  <div className="flex gap-4 items-start">
                    <div className="bg-white p-2 rounded-full shadow-sm text-blue-500 mt-1">✨</div>
                    <div>
                      <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wider mb-1">AI Classroom Summary</h3>
                      <p className="text-blue-800/80 text-base leading-relaxed font-medium">{analysis.summary}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: "Total Duration", value: `${(analysis.metrics.totalDuration / 1000).toFixed(1)}s`, color: "from-blue-400 to-cyan-400", tip: "Total length of speech detected." },
                  { label: "Teacher Time", value: `${(analysis.metrics.teacherTalkTime / 1000).toFixed(1)}s`, color: "from-emerald-400 to-teal-400", tip: "Time spoken by the Teacher." },
                  { label: "Dominance", value: `${analysis.metrics.teacherDominanceRatio}%`, color: "from-orange-400 to-amber-400", tip: "Teacher Time / Total Time. Higher means less student talk." },
                  { label: "Questions", value: analysis.metrics.questionCount, color: "from-purple-400 to-fuchsia-400", tip: "Estimated questions asked." },
                  { label: "Responses", value: analysis.metrics.studentResponseCount || 0, color: "from-pink-400 to-rose-400", tip: "Count of student interactions." }
                ].map((m, i) => (
                  <div key={i} className="bg-white/80 backdrop-blur-xl p-5 rounded-3xl shadow-lg shadow-indigo-100/40 border border-white group relative cursor-help hover:-translate-y-1 transition-transform">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${m.color} mb-3 shadow-sm`}></div>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">{m.label}</p>
                    <p className="text-2xl font-black text-gray-800 tracking-tight">{m.value}</p>
                    <div className="hidden group-hover:block absolute z-10 bg-gray-900/90 backdrop-blur-sm text-white text-xs p-3 rounded-xl -top-12 left-0 w-48 shadow-2xl">
                      {m.tip}
                    </div>
                  </div>
                ))}
              </div>

              {/* Transcript */}
              <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-xl shadow-indigo-100/50 border border-white/50 flex-1 flex flex-col min-h-[400px]">
                <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <Users size={20} className="text-indigo-500"/> Smart Transcript
                </h2>
                <div className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar">
                  {analysis.transcript.map((utterance, idx) => {
                    const isTeacher = utterance.speaker === 'Teacher';
                    return (
                      <div key={idx} className={`flex flex-col ${isTeacher ? 'items-start' : 'items-end'} animate-fade-in`}>
                        <span className="text-[11px] font-bold text-gray-400/80 uppercase tracking-wider mb-1.5 mx-2">
                          {utterance.speaker} <span className="mx-1">•</span> {Math.floor(utterance.start / 1000)}s
                        </span>
                        <div className={`px-5 py-3.5 rounded-2xl max-w-[85%] shadow-sm ${
                          isTeacher 
                            ? 'bg-gradient-to-br from-indigo-50 to-blue-50/50 text-indigo-900 rounded-tl-none border border-indigo-100' 
                            : 'bg-gradient-to-br from-emerald-50 to-teal-50/50 text-emerald-900 rounded-tr-none border border-emerald-100'
                        }`}>
                          <p className="text-sm font-medium leading-relaxed">{utterance.text}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/60 backdrop-blur-xl p-12 rounded-3xl shadow-xl shadow-indigo-100/50 border border-white/50 h-full flex flex-col items-center justify-center text-center">
              <div className="bg-gradient-to-br from-gray-100 to-white p-6 rounded-full mb-6 shadow-inner">
                <AlertCircle className="text-indigo-300" size={48}/>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No Session Selected</h3>
              <p className="text-gray-500 font-medium max-w-sm leading-relaxed">Upload a new audio file or choose a previous session from your history panel to view the AI insights.</p>
            </div>
          )}
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
      `}} />
    </div>
  );
}

export default App;
