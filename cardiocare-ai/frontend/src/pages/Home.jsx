import { Activity, BrainCircuit, ClipboardList, FileText, Gauge, HeartPulse, History, Upload, ShieldCheck, Cpu } from 'lucide-react'
import { APP, FAQ } from '../constants/appText'

export default function Home() {
  const features = [
    { title: 'Ensemble ML model', desc: 'Random forest and gradient boosting voting model.', icon: Cpu },
    { title: 'ECG image upload', desc: 'Attach ECG imagery as optional supporting input.', icon: Upload },
    { title: 'PDF report download', desc: 'Export a full clinical-ready summary report.', icon: FileText },
    { title: 'Prediction history', desc: 'Track past assessments in one secure dashboard.', icon: History },
    { title: 'Confidence score', desc: 'Each prediction includes model confidence.', icon: Gauge },
    { title: 'Clinical advice', desc: 'Risk-level specific patient guidance and actions.', icon: ShieldCheck },
  ]
  return (
    <div className="bg-bg-page">
      <section className="min-h-[480px] bg-navy px-6 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h1 className="mb-4 text-white">AI-Powered Cardiac Risk Intelligence</h1>
            <p className="mb-8 text-slate-300">Premium hospital-grade heart disease prediction platform for patients.</p>
            <div className="flex flex-wrap gap-3">
              <a href="/register" className="rounded-[10px] bg-primary px-5 py-3 font-medium">Start Free Assessment</a>
              <a href="#how" className="rounded-[10px] border border-white px-5 py-3 font-medium">Learn How It Works</a>
            </div>
          </div>
          <div className="rounded-card border border-white/20 p-6">
            <svg viewBox="0 0 220 80" className="w-full">
              <polyline className="ecg-line" fill="none" stroke="white" strokeOpacity="0.8" strokeWidth="2" points="0,40 30,40 40,10 50,70 60,40 90,40 100,20 110,60 120,40 160,40 170,15 180,65 190,40 220,40" />
            </svg>
          </div>
        </div>
        <div className="mx-auto mt-8 grid max-w-6xl gap-3 text-sm md:grid-cols-4">
          {['94.2% Accuracy', '12,400+ Patients', '<2s Results', 'Clinically Validated'].map((stat) => (
            <div key={stat} className="rounded-full border border-white/30 px-4 py-2 text-center">{stat}</div>
          ))}
        </div>
      </section>
      <section id="how" className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[{ text: 'Fill in patient details', icon: ClipboardList }, { text: 'AI analyses 13 clinical parameters', icon: BrainCircuit }, { text: 'Get instant risk report', icon: Activity }].map((item, idx) => (
            <div key={item.text} className="rounded-card border border-border bg-white p-6 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)]">
              <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">{idx + 1}</div>
              <item.icon className="mb-2 text-primary" size={18} />
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <h2 className="mb-6">Platform features</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-card border border-border bg-white p-6 hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)]">
              <feature.icon className="mb-2 text-primary" size={18} />
              <h3 className="mb-2">{feature.title}</h3>
              <p className="text-text-secondary">{feature.desc}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-navy py-8 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-6 text-lg">
          <span>94.2% Model Accuracy</span><span>AUC-ROC 0.91</span><span>13 Clinical Parameters</span><span>HIPAA-Aligned Design</span>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6">Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQ.map((f) => <div key={f.q} className="rounded-card border border-border bg-white p-5"><h3>{f.q}</h3><p className="text-text-secondary">{f.a}</p></div>)}
        </div>
      </section>
      <footer className="bg-navy px-6 py-8 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-2"><HeartPulse size={18} /><span>{APP.name}</span></div>
          <p className="text-xs text-slate-300">{APP.disclaimer}</p>
        </div>
      </footer>
    </div>
  )
}
