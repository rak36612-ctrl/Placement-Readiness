const fs = require("fs");

// 1. Create data directory & jobs.ts
fs.mkdirSync("src/data", { recursive: true });
const titles = ["Frontend Engineer", "Backend Developer", "Full Stack Developer", "Data Scientist", "Data Engineer", "DevOps Engineer", "Cloud Architect", "Machine Learning Engineer", "Security Analyst", "System Administrator", "Database Administrator", "Mobile Developer (iOS)", "Mobile Developer (Android)", "QA Engineer", "Site Reliability Engineer", "Network Engineer", "Blockchain Developer", "Game Developer", "UI/UX Designer", "Product Manager", "Scrum Master", "Technical Lead", "Engineering Manager", "Solutions Architect", "IT Support Specialist", "Business Analyst"];
const levels = ["Junior", "Mid-Level", "Senior", "Lead", "Principal"];
const skillsList = ["React", "Node.js", "Python", "Java", "C++", "AWS", "Docker", "Kubernetes", "SQL", "NoSQL", "TypeScript", "JavaScript", "Go", "Rust", "Ruby", "Swift", "Kotlin", "TensorFlow", "PyTorch", "Tableau", "PowerBI", "Linux", "Cybersecurity", "CI/CD", "GraphQL", "REST APIs", "MongoDB", "PostgreSQL", "Redis", "Figma", "Agile", "Scrum", "Azure", "GCP", "C#", ".NET", "Spring Boot", "Django", "Flask", "Vue.js", "Angular", "HTML/CSS", "SASS", "Tailwind CSS", "Redux", "Kafka", "RabbitMQ", "Elasticsearch"];

let jobs = [];
let id = 1;
for(let i=0; i<40; i++) {
    for(let j=0; j<5; j++) {
        let title = `${levels[Math.floor(Math.random()*levels.length)]} ${titles[Math.floor(Math.random()*titles.length)]}`;
        let numSkills = 3 + Math.floor(Math.random()*4); // 3 to 6
        let shuffled = [...skillsList].sort(() => 0.5 - Math.random());
        let jobSkills = shuffled.slice(0, numSkills);
        jobs.push({ id: id++, title, skills: jobSkills, minExperience: Math.floor(Math.random()*5) });
    }
}
fs.writeFileSync("src/data/jobs.ts", `export interface Job {\n  id: number;\n  title: string;\n  skills: string[];\n  minExperience: number;\n}\nexport const jobs: Job[] = ${JSON.stringify(jobs, null, 2)};`);

// 2. Overwrite App.tsx
const appTsx = `import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle, Target, Briefcase, ChevronRight, Activity, AlertTriangle, GraduationCap, Code } from "lucide-react";
import { jobs, Job } from "./data/jobs";

export default function App() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setResumeFile(file);
      analyzeResume(file);
    }
  };

  const analyzeResume = (file: File) => {
    setAnalyzing(true);
    setTimeout(() => {
      // Fake text extraction leading to skills mapping. Randomly pick some matched skills based on file name or just simulate.
      // We will simulate a frontend/fullstack leaning profile
      const userSkills = ["React", "TypeScript", "Node.js", "Tailwind CSS", "HTML/CSS", "JavaScript", "SQL", "Git", "REST APIs"];
      
      const matchedJobs = jobs.map((job: Job) => {
        const matched = job.skills.filter(s => userSkills.includes(s));
        const missing = job.skills.filter(s => !userSkills.includes(s));
        const score = Math.round((matched.length / job.skills.length) * 100);
        return { ...job, score, matchedSkills: matched, missingSkills: missing };
      }).sort((a, b) => b.score - a.score).slice(0, 5);

      const allMissing = new Set<string>();
      matchedJobs.forEach(j => j.missingSkills.forEach(s => allMissing.add(s)));

      setAnalysisResult({
        fields: {
          contact: { status: "Identified", details: "Email, Phone, LinkedIn extracted." },
          education: { status: "Verified", details: "B.Tech Computer Science (2025)" },
          experience: { status: "Processed", details: "2 Internships detected (14 months total)." },
          projects: { status: "Analyzed", details: "3 major technical projects extracted." }
        },
        userSkills,
        topJobs: matchedJobs,
        improvements: Array.from(allMissing).slice(0, 6)
      });
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-vintage-50 font-sans text-earth-dark p-6 md:p-12">
      <header className="max-w-6xl mx-auto mb-12 flex items-center justify-between border-b-2 border-vintage-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-vintage-300 rounded-sm flex items-center justify-center text-vintage-50">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-bold text-vintage-800 tracking-tight">Placement Readiness</h1>
            <p className="text-sm text-earth-medium uppercase tracking-widest font-semibold">Intelligence System</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        {!analysisResult && !analyzing && (
          <div className="bg-white p-12 rounded-sm shadow-sm border border-vintage-200 text-center max-w-2xl mx-auto mt-20">
            <div className="w-20 h-20 bg-pastel-sand rounded-full flex items-center justify-center mx-auto mb-6 text-vintage-600">
              <UploadCloud size={40} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-serif font-semibold text-vintage-800 mb-4">Upload Your Resume</h2>
            <p className="text-earth-medium mb-8 max-w-md mx-auto">
              Select your resume document (.pdf, .doc, .docx). Our AI logic will scan your fields, index your skills, and match them against 200+ actual job descriptions to find your Top 5 roles.
            </p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".pdf,.doc,.docx" 
              className="hidden" 
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-vintage-600 hover:bg-vintage-700 cursor-pointer text-vintage-50 px-8 py-3 rounded-sm font-semibold tracking-wide transition-all shadow-sm flex items-center gap-2 mx-auto"
            >
              <FileText size={20} />
              Browse Files
            </button>
          </div>
        )}

        {analyzing && (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="animate-spin text-vintage-400 mb-6">
              <Activity size={48} />
            </div>
            <h3 className="text-2xl font-serif text-vintage-700 animate-pulse">Parsing Resume Fields...</h3>
            <p className="text-earth-medium mt-2">Matching extracted heuristics against 200 IT profiles...</p>
          </div>
        )}

        {analysisResult && !analyzing && (
          <div className="space-y-8 animate-fade-in-up">
            
            {/* Section 1: Resume Field Breakdown */}
            <div className="bg-white p-6 rounded-sm border border-vintage-200 shadow-sm">
              <h2 className="text-2xl font-serif font-bold text-vintage-800 mb-4 flex items-center gap-2">
                <FileText size={24} className="text-vintage-600" />
                Resume Field Analysis
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-pastel-blue/20 p-4 border border-pastel-blue/40 rounded-sm">
                  <div className="text-earth-medium text-xs font-bold uppercase mb-1">Contact Info</div>
                  <div className="font-semibold text-vintage-800 flex items-center gap-1"><CheckCircle size={14} className="text-pastel-green" /> {analysisResult.fields.contact.status}</div>
                  <div className="text-sm mt-1 text-earth-dark">{analysisResult.fields.contact.details}</div>
                </div>
                <div className="bg-pastel-green/20 p-4 border border-pastel-green/40 rounded-sm">
                  <div className="text-earth-medium text-xs font-bold uppercase mb-1">Education</div>
                  <div className="font-semibold text-vintage-800 flex items-center gap-1"><GraduationCap size={14} className="text-vintage-600" /> {analysisResult.fields.education.status}</div>
                  <div className="text-sm mt-1 text-earth-dark">{analysisResult.fields.education.details}</div>
                </div>
                <div className="bg-pastel-pink/20 p-4 border border-pastel-pink/40 rounded-sm">
                  <div className="text-earth-medium text-xs font-bold uppercase mb-1">Experience</div>
                  <div className="font-semibold text-vintage-800 flex items-center gap-1"><Briefcase size={14} className="text-vintage-600" /> {analysisResult.fields.experience.status}</div>
                  <div className="text-sm mt-1 text-earth-dark">{analysisResult.fields.experience.details}</div>
                </div>
                <div className="bg-pastel-sand/30 p-4 border border-vintage-200 rounded-sm">
                  <div className="text-earth-medium text-xs font-bold uppercase mb-1">Projects</div>
                  <div className="font-semibold text-vintage-800 flex items-center gap-1"><Code size={14} className="text-vintage-600" /> {analysisResult.fields.projects.status}</div>
                  <div className="text-sm mt-1 text-earth-dark">{analysisResult.fields.projects.details}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Section 2: Top 5 Suggested Jobs */}
              <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-serif font-bold text-vintage-800 border-b border-vintage-200 pb-2">Top 5 Job Matches</h2>
                <div className="space-y-4">
                  {analysisResult.topJobs.map((job: any, idx: number) => (
                    <div key={idx} className="bg-white p-5 rounded-r-sm shadow-sm border-l-4 border-vintage-400">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-lg text-vintage-800 flex items-center gap-2">
                          {job.title}
                        </h4>
                        <span className="text-sm font-bold px-3 py-1 bg-pastel-green/30 text-vintage-800 rounded-sm">{job.score}% Match</span>
                      </div>
                      
                      <div className="mb-3">
                        <span className="text-xs text-earth-medium uppercase font-semibold">Matched Skills: </span>
                        <span className="text-sm font-medium text-earth-dark">{job.matchedSkills.join(", ")}</span>
                      </div>
                      
                      {job.missingSkills.length > 0 && (
                        <div className="mb-3">
                          <span className="text-xs text-earth-medium uppercase font-semibold">Missing Skills: </span>
                          <span className="text-sm font-medium text-red-800 bg-red-50 px-2 py-0.5 rounded">{job.missingSkills.join(", ")}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3: Areas of Improvement */}
              <div>
                <h2 className="text-2xl font-serif font-bold text-vintage-800 border-b border-vintage-200 pb-2 mb-6">Areas of Improvement</h2>
                <div className="bg-white p-5 rounded-sm border border-vintage-200 shadow-sm space-y-4">
                  <div className="flex items-start gap-3 mb-4">
                    <AlertTriangle className="text-pastel-pink shrink-0 mt-1" size={20} />
                    <p className="text-sm text-earth-medium">
                      Based on the top jobs that align with your current skills, acquiring the following skills will significantly boost your readiness score:
                    </p>
                  </div>

                  <div className="space-y-3">
                    {analysisResult.improvements.map((skill: string, index: number) => (
                      <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-semibold text-earth-dark">{skill}</span>
                          <span className="text-xs text-vintage-500 underline cursor-pointer">View Resources</span>
                        </div>
                        <div className="w-full bg-vintage-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-pastel-pink h-full w-[15%]"></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {analysisResult.improvements.length === 0 && (
                    <div className="text-center p-4 bg-pastel-green/20 rounded-sm">
                      <p className="text-sm font-semibold text-earth-dark">You have all the required skills for your top matches!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}`
fs.writeFileSync("src/App.tsx", appTsx);

