import { useState } from 'react';
import { Upload, FileText, Camera, Video, Sparkles, CheckCircle, AlertCircle, X, ChevronRight, Trophy } from 'lucide-react';
import Navbar from './components/Navbar';
// @ts-ignore
import './index.css';

interface Shot {
  title: string;
  script: string;
  visual: string;
}

interface ShotListResponse {
  name: string;
  role: string;
  shots: Shot[];
  score: number;
  shortSummary: string;
}

interface BulkResponse {
  candidates: ShotListResponse[];
}

function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [targetSkills, setTargetSkills] = useState('');
  const [loading, setLoading] = useState(false);
  const [bulkResults, setBulkResults] = useState<BulkResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedCandidateIndex, setSelectedCandidateIndex] = useState<number | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles.length > 0) {
      if (files.length + selectedFiles.length > 10) {
        setError("Maximum 10 resumes allowed for bulk processing.");
        return;
      }
      setFiles(prev => [...prev, ...selectedFiles]);
      setError(null);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setError("Please select at least one resume.");
      return;
    }

    setLoading(true);
    setBulkResults(null);
    setSelectedCandidateIndex(null);
    setError(null);

    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    formData.append('skills', targetSkills);

    // @ts-ignore
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
    try {
      const response = await fetch(`${apiBaseUrl}/api/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorMsg = await response.text();
        throw new Error(errorMsg || "Failed to process resumes.");
      }

      const data = await response.json();
      setBulkResults(data);
      // Smooth scroll to leaderboard
      setTimeout(() => {
        document.getElementById('shortlist')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4" type="video/mp4" />
      </video>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow flex flex-col items-center justify-center px-6 pt-32 pb-40 py-[90px] text-center">
          <h1 
            className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal text-foreground"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Where dreams rise <em className="not-italic text-muted-foreground">through the silence.</em>
          </h1>
          
          <p className="animate-fade-rise-delay text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed font-body">
            Bulk Shortlisting & Cinematic Intelligence. Process PDF, Word, or Photos of resumes at once and find your top match instantly.
          </p>

          <div className="animate-fade-rise-delay-2 mt-12 w-full max-w-3xl">
            <div className="liquid-glass rounded-[2rem] p-8 md:p-12 shadow-2xl">
              <label htmlFor="resume-upload" className="group cursor-pointer block border-2 border-dashed border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 bg-white/[0.02]">
                <input 
                  type="file" 
                  id="resume-upload" 
                  hidden 
                  multiple
                  onChange={handleFileChange} 
                  accept=".pdf,.docx,.doc,.jpg,.jpeg,.png"
                />
                <div className="flex flex-col items-center space-y-4">
                  <div className="p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                    <Upload className="w-8 h-8 text-foreground" />
                  </div>
                  <div className="text-xl font-display text-foreground">
                    {files.length > 0 ? `${files.length} Resumes Selected` : "Choose Resumes (PDF, Word, or Photo)"}
                  </div>
                </div>
              </label>

              {/* File List */}
              {files.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-foreground group">
                      <span className="truncate max-w-[150px]">{f.name}</span>
                      <button onClick={() => removeFile(i)} className="text-muted-foreground hover:text-red-400">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-8 space-y-6">
                <div className="text-left">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">Target Skills to Shortlist By</label>
                  <input 
                    type="text" 
                    value={targetSkills}
                    onChange={(e) => setTargetSkills(e.target.value)}
                    placeholder="e.g. Java, React, SQL..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-white/20 transition-all"
                  />
                </div>

                <button 
                  onClick={handleUpload}
                  disabled={loading || files.length === 0}
                  className="liquid-glass rounded-full px-14 py-5 text-base font-medium text-foreground w-full sm:w-auto hover:scale-[1.03] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <span className="flex items-center space-x-2">
                       <span className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
                       <span>Shortlisting Candidates...</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Start Shortlisting</span>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Shortlist Dashboard Section */}
        {bulkResults && (
           <div id="shortlist" className="relative z-10 px-6 pb-20 max-w-7xl mx-auto w-full">
            <div className="liquid-glass rounded-[2.5rem] p-8 md:p-16 border border-white/10">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center space-x-4">
                  <Trophy className="w-10 h-10 text-amber-400" />
                  <div>
                    <h2 className="text-4xl font-display text-foreground">Shortlist Leaderboard</h2>
                    <p className="text-muted-foreground mt-1">Candidates ranked by match score for <span className="text-foreground">{targetSkills || "General Roles"}</span></p>
                  </div>
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground border border-white/10 rounded-full px-4 py-2 bg-white/5">
                  {bulkResults.candidates.length} Profiles Processed
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {bulkResults.candidates.map((candidate, index) => (
                  <div key={index} 
                    className={`liquid-glass rounded-3xl p-6 transition-all duration-300 border ${selectedCandidateIndex === index ? 'border-primary/50 bg-white/10' : 'border-white/5 hover:border-white/20'}`}
                  >
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                      <div className="flex items-center space-x-6">
                        <div className="text-3xl font-display text-muted-foreground/50 w-12">#{index + 1}</div>
                        <div>
                          <h3 className="text-2xl font-display text-foreground">{candidate.name}</h3>
                          <p className="text-sm text-primary/80 font-medium">{candidate.role}</p>
                        </div>
                      </div>
                      
                      <div className="flex-grow max-w-xl">
                        <p className="text-muted-foreground text-sm leading-relaxed italic border-l-2 border-white/10 pl-6 py-1">
                          "{candidate.shortSummary}"
                        </p>
                      </div>

                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <div className="text-2xl font-display text-foreground">{candidate.score}%</div>
                          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Match</div>
                        </div>
                        <button 
                          onClick={() => setSelectedCandidateIndex(selectedCandidateIndex === index ? null : index)}
                          className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-foreground transition-all group"
                        >
                          <ChevronRight className={`w-6 h-6 transition-transform duration-300 ${selectedCandidateIndex === index ? 'rotate-90' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Shot List for Candidate */}
                    {selectedCandidateIndex === index && (
                      <div className="mt-8 pt-8 border-t border-white/10 animate-fade-rise">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                          {candidate.shots.map((shot, sIndex) => (
                            <div key={sIndex} className="bg-white/5 rounded-2xl p-6 border border-white/5">
                              <div className="flex items-center space-x-3 mb-4">
                                <span className="text-xs font-bold text-muted-foreground">0{sIndex + 1}</span>
                                <h4 className="text-sm font-medium text-foreground">{shot.title}</h4>
                              </div>
                              <p className="text-xs text-foreground/70 italic mb-4">"{shot.script}"</p>
                              <div className="pl-3 border-l border-primary/20 bg-white/5 py-1.5 rounded-r-lg">
                                <span className="text-[9px] uppercase tracking-widest text-primary/80 block mb-1">Visual</span>
                                <p className="text-[10px] text-muted-foreground leading-tight">{shot.visual}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
           </div>
        )}

        {error && (
          <div className="fixed bottom-8 right-8 z-50 animate-fade-rise">
            <div className="liquid-glass rounded-2xl px-6 py-4 flex items-center space-x-3 bg-red-500/10 border border-red-500/20 text-red-500">
               <AlertCircle className="w-5 h-5" />
               <span className="text-sm font-medium">{error}</span>
            </div>
          </div>
        )}

        <footer className="relative z-10 py-12 text-center text-muted-foreground text-sm font-body">
          <p>&copy; 2026 Velorah® Cloud. Cinematic Resume Intelligence.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
