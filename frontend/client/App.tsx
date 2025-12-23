
import React, { useState, useEffect } from 'react';
import { AppState, UserProfile, ContentPreferences, INTEREST_OPTIONS } from './types';
import { ProgressBar } from './components/UI/ProgressBar';
import { Card } from './components/UI/Card';
import { submitForArticle } from './services/geminiService';

// --- Sub-components (Steps) Moved Outside to Fix Focus Bug ---

const Welcome = ({ onNext }: { onNext: () => void }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center mb-8 shadow-2xl rotate-3">
      <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    </div>
    <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-black">Meet Inkwell.</h1>
    <p className="text-gray-600 text-lg max-w-md mb-10 leading-relaxed">
      Your personal writing desk, powered by AI. We craft stories and insights specifically for how you think and read.
    </p>
    <button 
      onClick={onNext}
      className="px-10 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl active:scale-95"
    >
      Get Started
    </button>
  </div>
);

const Step1 = ({ profile, onUpdate, onNext }: { profile: UserProfile, onUpdate: (u: Partial<UserProfile>) => void, onNext: () => void }) => (
  <div className="max-w-xl mx-auto py-20 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h2 className="text-3xl font-bold mb-2 text-black">Tell us about yourself</h2>
    <p className="text-gray-600 mb-12">We use this to anchor the context of our writing.</p>
    
    <div className="space-y-8">
      <div>
        <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Age Range</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['under 13', 'teen', '20s', '30s', '40+'].map((age) => (
            <Card 
              key={age}
              selected={profile.ageRange === age}
              onClick={() => onUpdate({ ageRange: age as any })}
              className="py-3 px-4 text-center text-sm font-medium"
            >
              {age}
            </Card>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Where are you based?</label>
        <input 
          type="text"
          placeholder="e.g. United Kingdom"
          className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all placeholder:text-gray-400"
          value={profile.country}
          onChange={(e) => onUpdate({ country: e.target.value })}
        />
      </div>
    </div>

    <div className="mt-16 flex justify-end">
      <button 
        disabled={!profile.ageRange || !profile.country}
        onClick={onNext}
        className="px-8 py-3 bg-black text-white rounded-full font-semibold disabled:opacity-30 transition-all active:scale-95"
      >
        Continue
      </button>
    </div>
  </div>
);

const Step2 = ({ profile, onToggleInterest, onNext }: { profile: UserProfile, onToggleInterest: (i: string) => void, onNext: () => void }) => (
  <div className="max-w-xl mx-auto py-20 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h2 className="text-3xl font-bold mb-2 text-black">What sparks your curiosity?</h2>
    <p className="text-gray-600 mb-12">Select your core interests to help us find relevant connections.</p>
    
    <div className="flex flex-wrap gap-3">
      {INTEREST_OPTIONS.map((interest) => (
        <button
          key={interest}
          onClick={() => onToggleInterest(interest)}
          className={`
            px-6 py-3 rounded-full border transition-all duration-200 text-sm font-semibold
            ${profile.interests.includes(interest) 
              ? 'bg-black text-white border-black shadow-md' 
              : 'bg-white text-gray-900 border-gray-200 hover:border-gray-400'}
          `}
        >
          {interest}
        </button>
      ))}
    </div>

    <div className="mt-16 flex justify-between items-center">
      <p className="text-sm text-gray-500 font-medium">{profile.interests.length} interests selected</p>
      <button 
        disabled={profile.interests.length === 0}
        onClick={onNext}
        className="px-8 py-3 bg-black text-white rounded-full font-semibold disabled:opacity-30 transition-all active:scale-95"
      >
        Continue
      </button>
    </div>
  </div>
);

const Step3 = ({ profile, onUpdate, onNext }: { profile: UserProfile, onUpdate: (u: Partial<UserProfile>) => void, onNext: () => void }) => (
  <div className="max-w-xl mx-auto py-20 px-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h2 className="text-3xl font-bold mb-2 text-black">Your persona (optional)</h2>
    <p className="text-gray-600 mb-12">Describe yourself in a sentence. It helps us nail the tone.</p>
    
    <textarea 
      rows={4}
      placeholder="e.g. 'I'm a design student focused on sustainable architecture' or 'I'm a seasoned developer looking for concise technical summaries.'"
      className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 text-lg text-black focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all resize-none placeholder:text-gray-400"
      value={profile.description}
      onChange={(e) => onUpdate({ description: e.target.value })}
    />

    <div className="mt-16 flex justify-end gap-4">
      <button 
        onClick={onNext}
        className="px-8 py-3 text-gray-500 hover:text-black font-semibold transition-all"
      >
        Skip
      </button>
      <button 
        onClick={onNext}
        className="px-8 py-3 bg-black text-white rounded-full font-semibold transition-all active:scale-95"
      >
        Finish Onboarding
      </button>
    </div>
  </div>
);

const Preferences = ({ profile, preferences, onUpdate, onNext }: { profile: UserProfile, preferences: ContentPreferences, onUpdate: (u: Partial<ContentPreferences>) => void, onNext: () => void }) => (
  <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in duration-700">
    <div className="flex flex-col md:flex-row gap-12">
      <div className="flex-1 space-y-12">
        <div>
          <h2 className="text-3xl font-bold mb-8 text-black">What are we writing today?</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">The Topic</label>
              <input 
                type="text"
                placeholder="The future of decentralized finance..."
                className="w-full border-b-2 border-gray-200 py-3 text-2xl text-black focus:outline-none focus:border-black transition-colors placeholder:text-gray-300"
                value={preferences.topic}
                onChange={(e) => onUpdate({ topic: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Content Goal</label>
                <div className="space-y-2">
                  {['Inform', 'Spark interest', 'Persuade'].map((g) => (
                    <div 
                      key={g}
                      onClick={() => onUpdate({ goal: g as any })}
                      className={`px-4 py-3 rounded-xl border cursor-pointer font-medium transition-all ${preferences.goal === g ? 'bg-black text-white border-black' : 'hover:border-gray-400 border-gray-200 text-gray-900'}`}
                    >
                      {g}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Writing Tone</label>
                <div className="space-y-2">
                  {['Friendly', 'Neutral', 'Professional'].map((t) => (
                    <div 
                      key={t}
                      onClick={() => onUpdate({ tone: t as any })}
                      className={`px-4 py-3 rounded-xl border cursor-pointer font-medium transition-all ${preferences.tone === t ? 'bg-black text-white border-black' : 'hover:border-gray-400 border-gray-200 text-gray-900'}`}
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:w-80 space-y-8">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm space-y-8">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Read Depth</label>
            <div className="flex rounded-full bg-gray-50 p-1">
              {['Trend', 'Detail'].map((type) => (
                <button
                  key={type}
                  onClick={() => onUpdate({ contentType: type as any })}
                  className={`flex-1 py-2 text-sm font-bold rounded-full transition-all ${preferences.contentType === type ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Knowledge Level</label>
            <div className="space-y-2">
              {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                <div 
                  key={lvl}
                  onClick={() => onUpdate({ knowledgeLevel: lvl as any })}
                  className={`flex items-center gap-3 cursor-pointer group`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${preferences.knowledgeLevel === lvl ? 'border-black' : 'border-gray-300 group-hover:border-gray-500'}`}>
                    {preferences.knowledgeLevel === lvl && <div className="w-2 h-2 bg-black rounded-full" />}
                  </div>
                  <span className={`text-sm font-medium ${preferences.knowledgeLevel === lvl ? 'font-bold text-black' : 'text-gray-600'}`}>{lvl}</span>
                </div>
              ))}
            </div>
          </div>

          <button 
            disabled={!preferences.topic}
            onClick={onNext}
            className="w-full py-4 bg-black text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-gray-800 disabled:opacity-20 transition-all active:scale-95"
          >
            Generate Article
          </button>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 text-xs text-gray-500 leading-relaxed italic">
          "We're crafting an article specifically tailored for a {profile.ageRange} reader in {profile.country || 'the world'} interested in {profile.interests[0] || 'emerging trends'}."
        </div>
      </div>
    </div>
  </div>
);

const Generating = ({ loadingMsg }: { loadingMsg: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
    <div className="relative w-24 h-24 mb-12">
      <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
      <div className="absolute inset-0 border-4 border-black rounded-full border-t-transparent animate-spin"></div>
    </div>
    <h2 className="text-2xl font-bold mb-3 transition-all duration-500 ease-in-out text-black">
      {loadingMsg}
    </h2>
    <p className="text-gray-500 animate-pulse font-medium">This might take a few moments...</p>
  </div>
);

const Result = ({ result, onBack, onReset }: { result: string, onBack: () => void, onReset: () => void }) => (
  <div className="max-w-2xl mx-auto py-16 px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
    <div className="flex items-center gap-4 mb-12">
      <button 
        onClick={onBack}
        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-black"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Your Personalized Result</span>
    </div>
    
    <div className="prose prose-lg prose-black">
      <div className="whitespace-pre-wrap text-gray-900 leading-relaxed font-serif text-lg">
        {result}
      </div>
    </div>

    <div className="mt-20 pt-12 border-t border-gray-100 flex justify-between items-center">
      <p className="text-sm text-gray-500 italic font-medium">Generated by Inkwell AI engine</p>
      <div className="flex gap-4">
        <button 
           onClick={() => window.print()}
           className="px-6 py-2 border border-gray-200 rounded-full text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-all"
        >
          Save as PDF
        </button>
        <button 
           onClick={onReset}
           className="px-6 py-2 bg-black text-white rounded-full text-sm font-semibold transition-all shadow-md active:scale-95"
        >
          New Session
        </button>
      </div>
    </div>
  </div>
);

const INITIAL_STATE: AppState = {
  step: 'welcome',
  profile: {
    ageRange: '',
    country: '',
    interests: [],
    description: ''
  },
  preferences: {
    topic: '',
    contentType: 'Trend',
    goal: 'Inform',
    tone: 'Neutral',
    knowledgeLevel: 'Intermediate'
  }
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [result, setResult] = useState<string>('');

  const loadingMessages = [
    "Analyzing your unique profile...",
    "Finding the perfect angle for your interests...",
    "Tailoring content to your expertise level...",
    "Generating articles just for you...",
    "Applying the finishing touches..."
  ];

  useEffect(() => {
    let interval: any;
    if (state.step === 'generating') {
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [state.step]);

  const nextStep = () => {
    const steps: AppState['step'][] = ['welcome', 'onboarding-1', 'onboarding-2', 'onboarding-3', 'preferences', 'generating', 'result'];
    const currentIndex = steps.indexOf(state.step);
    if (currentIndex < steps.length - 1) {
      const next = steps[currentIndex + 1];
      setState(prev => ({ ...prev, step: next }));
      
      if (next === 'generating') {
        handleGeneration();
      }
    }
  };

  const handleGeneration = async () => {
    const text = await submitForArticle(state.profile, state.preferences);
    setResult(text);
    setState(prev => ({ ...prev, step: 'result' }));
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState(prev => ({ ...prev, profile: { ...prev.profile, ...updates } }));
  };

  const updatePreferences = (updates: Partial<ContentPreferences>) => {
    setState(prev => ({ ...prev, preferences: { ...prev.preferences, ...updates } }));
  };

  const toggleInterest = (interest: string) => {
    const current = state.profile.interests;
    if (current.includes(interest)) {
      updateProfile({ interests: current.filter(i => i !== interest) });
    } else {
      updateProfile({ interests: [...current, interest] });
    }
  };

  const renderContent = () => {
    switch (state.step) {
      case 'welcome': 
        return <Welcome onNext={nextStep} />;
      case 'onboarding-1': 
        return <Step1 profile={state.profile} onUpdate={updateProfile} onNext={nextStep} />;
      case 'onboarding-2': 
        return <Step2 profile={state.profile} onToggleInterest={toggleInterest} onNext={nextStep} />;
      case 'onboarding-3': 
        return <Step3 profile={state.profile} onUpdate={updateProfile} onNext={nextStep} />;
      case 'preferences': 
        return <Preferences profile={state.profile} preferences={state.preferences} onUpdate={updatePreferences} onNext={nextStep} />;
      case 'generating': 
        return <Generating loadingMsg={loadingMessages[loadingMsgIndex]} />;
      case 'result': 
        return <Result result={result} onBack={() => setState(prev => ({ ...prev, step: 'preferences' }))} onReset={() => setState(INITIAL_STATE)} />;
      default: return null;
    }
  };

  const getProgress = () => {
    const map: Record<AppState['step'], number> = {
      'welcome': 0,
      'onboarding-1': 1,
      'onboarding-2': 2,
      'onboarding-3': 3,
      'preferences': 4,
      'generating': 5,
      'result': 5
    };
    return map[state.step];
  };

  return (
    <div className="min-h-screen">
      {['onboarding-1', 'onboarding-2', 'onboarding-3', 'preferences'].includes(state.step) && (
        <ProgressBar current={getProgress()} total={4} />
      )}
      
      <main>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
