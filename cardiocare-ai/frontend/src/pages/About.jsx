import { APP } from '../constants/appText'

export default function About() {
  return (
    <div className="min-h-screen bg-bg-page p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-card border border-border bg-white p-6">
          <h1>Mission statement</h1>
          <p className="text-text-secondary">We provide fast, explainable cardiac risk intelligence for patients and clinicians.</p>
        </div>
        <div className="rounded-card border border-border bg-white p-6">
          <h2>How the ML model works</h2>
          <p className="text-text-secondary">An ensemble model analyses 13 clinical parameters and returns risk score, confidence, and risk level.</p>
        </div>
        <div className="rounded-card border border-border bg-white p-6">
          <h2>Dataset</h2>
          <p className="text-text-secondary">UCI Cleveland Heart Disease dataset is used to train and validate prediction performance.</p>
        </div>
        <div className="rounded-card border-2 border-primary bg-white p-6">
          <h2>Disclaimer</h2>
          <p className="text-text-secondary">{APP.disclaimer}</p>
        </div>
      </div>
    </div>
  )
}
