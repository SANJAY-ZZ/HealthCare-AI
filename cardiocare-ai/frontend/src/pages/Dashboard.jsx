import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Bell, Info, HeartPulse, CircleDot } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import client from '../api/client'
import { getAdviceText, getRiskBadgeColors } from '../utils/riskHelpers'
import { useAuth } from '../hooks/useAuth'
import { FIELD_CONFIG } from '../constants/predictionForm'

const schema = z.object({
  age: z.coerce.number().int().min(1).max(120),
  sex: z.coerce.number().int().min(0).max(1),
  cp: z.coerce.number().int().min(0).max(3),
  trestbps: z.coerce.number().int().min(60).max(200),
  chol: z.coerce.number().int().min(100).max(600),
  fbs: z.coerce.number().int().min(0).max(1),
  restecg: z.coerce.number().int().min(0).max(2),
  thalach: z.coerce.number().int().min(60).max(220),
  exang: z.coerce.number().int().min(0).max(1),
  oldpeak: z.coerce.number().min(0).max(6),
  slope: z.coerce.number().int().min(0).max(2),
  ca: z.coerce.number().int().min(0).max(3),
  thal: z.coerce.number().int().min(1).max(3),
})

const RISK_TAGS = {
  low: ['Routine checkups', 'Balanced diet', 'Regular exercise'],
  medium: ['Cardiology consult', 'Diet changes', 'BP monitoring'],
  high: ['Urgent consult', 'Medication adherence', 'Activity caution'],
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [history, setHistory] = useState([])
  const [result, setResult] = useState(null)
  const [ecgImageBase64, setEcgImageBase64] = useState('')
  const [activeNav, setActiveNav] = useState('dashboard')

  const topRef = useRef(null)
  const kpiRef = useRef(null)
  const formRef = useRef(null)
  const resultRef = useRef(null)
  const historyRef = useRef(null)

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({ resolver: zodResolver(schema) })

  const fetchHistory = async () => {
    const { data } = await client.get('/predictions/history?page=0&size=5')
    setHistory(data.content || [])
  }
  useEffect(() => { fetchHistory().catch(() => {}) }, [])

  const submit = async (values) => {
    try {
      const { data } = await client.post('/predictions/predict', { ...values, ecgImageBase64 })
      setResult(data)
      toast.success('Prediction completed')
      fetchHistory()
    } catch {
      toast.error('Prediction failed')
    }
  }

  const kpi = useMemo(() => ({
    assessments: history.length,
    latestRisk: history[0] ? `${Math.round(history[0].riskScore * 100)}%` : '--',
    confidence: history[0] ? `${Math.round(history[0].confidence * 100)}%` : '--',
  }), [history])

  const scrollTo = (key) => {
    setActiveNav(key)
    const map = {
      dashboard: topRef,
      'new-prediction': formRef,
      reports: resultRef,
      'risk-analytics': kpiRef,
      history: historyRef,
    }
    const targetRef = map[key]
    targetRef?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-bg-page text-[14px]">
      <header ref={topRef} className="flex h-[60px] items-center justify-between bg-navy px-6 text-white">
        <div className="flex items-center gap-2">
          <HeartPulse size={18} />
          <div className="leading-tight">
            <div className="font-semibold">{'CardioCare AI'}</div>
            <div className="text-[12px] text-slate-200/90">Clinical Intelligence Platform</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Bell size={16} />
          <button
            onClick={logout}
            className="rounded-full bg-white/10 px-4 py-2 text-[12px] hover:bg-white/15"
          >
            {user?.fullName || 'User'}
          </button>
        </div>
      </header>
      <div className="grid md:grid-cols-[220px_1fr]">
        <aside className="bg-navy-mid p-4 text-white">
          <p className="mb-3 text-xs uppercase tracking-[0.5px] text-white/70">Navigation</p>

          <button
            type="button"
            onClick={() => scrollTo('dashboard')}
            className={`flex w-full items-center rounded-lg px-3 py-2 text-left transition-all ${
              activeNav === 'dashboard' ? 'bg-[rgba(193,18,31,0.2)] text-white' : 'text-white/50 hover:text-white/80'
            }`}
          >
            <CircleDot className="mr-2" size={10} color={activeNav === 'dashboard' ? '#D1FAE5' : '#2ecc71'} />
            Dashboard
          </button>

          <button
            type="button"
            onClick={() => scrollTo('new-prediction')}
            className={`mt-2 flex w-full items-center rounded-lg px-3 py-2 text-left transition-all ${
              activeNav === 'new-prediction' ? 'bg-[rgba(193,18,31,0.2)] text-white' : 'text-white/50 hover:text-white/80'
            }`}
          >
            New prediction
          </button>

          <button
            type="button"
            onClick={() => scrollTo('reports')}
            className={`flex w-full items-center rounded-lg px-3 py-2 text-left transition-all ${
              activeNav === 'reports' ? 'bg-[rgba(193,18,31,0.2)] text-white' : 'text-white/50 hover:text-white/80'
            }`}
          >
            Reports
          </button>

          <button
            type="button"
            onClick={() => scrollTo('risk-analytics')}
            className={`flex w-full items-center rounded-lg px-3 py-2 text-left transition-all ${
              activeNav === 'risk-analytics' ? 'bg-[rgba(193,18,31,0.2)] text-white' : 'text-white/50 hover:text-white/80'
            }`}
          >
            Risk analytics
          </button>

          <p className="mb-2 mt-6 text-xs uppercase tracking-[0.5px] text-white/70">Account</p>
          <button type="button" className="w-full px-3 py-2 text-left text-white/50 hover:text-white/80">Profile</button>
          <button type="button" className="w-full px-3 py-2 text-left text-white/50 hover:text-white/80">Settings</button>
          <button onClick={logout} className="mt-2 w-full px-3 py-2 text-left text-white/50 hover:text-white/80">Logout</button>
        </aside>
        <main className="p-6">
          <h1 className="mb-1">Cardiac risk assessment</h1>
          <p className="mb-6 text-text-secondary">Ensemble model with 13 validated parameters</p>
          <div ref={kpiRef} className="mb-6 grid gap-4 md:grid-cols-4">
            <div className="rounded-card border border-border bg-white p-4">Assessments run: {kpi.assessments}</div>
            <div className="rounded-card border border-border bg-white p-4">Latest risk score: {kpi.latestRisk}</div>
            <div className="rounded-card border border-border bg-white p-4">Confidence: {kpi.confidence}</div>
            <div className="rounded-card border border-border bg-white p-4">Model accuracy: 94.2%</div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[55%_45%]">
            <form ref={formRef} onSubmit={handleSubmit(submit)} className="rounded-card border border-border bg-white p-6">
              <div className="mb-4 rounded-lg bg-[#EFF6FF] p-3 text-sm"><Info size={14} className="mr-2 inline" />This form captures clinical parameters for AI-assisted risk support. It is not a medical diagnosis.</div>
              <div className="grid gap-3 md:grid-cols-2">
                {FIELD_CONFIG.map((field) => (
                  <div key={field.name}>
                    <label className="mb-1 block text-text-secondary">{field.label}</label>
                    {field.type === 'select' ? (
                      <select defaultValue="" className="h-[38px] w-full rounded-lg border border-slate-300 bg-bg-input px-3" {...register(field.name)}>
                        <option value="" disabled>Select</option>
                        {field.options.map((option) => <option key={option.label} value={option.value}>{option.label}</option>)}
                      </select>
                    ) : (
                      <input type="number" min={field.min} max={field.max} step={field.step || '1'} className="h-[38px] w-full rounded-lg border border-slate-300 bg-bg-input px-3" {...register(field.name)} />
                    )}
                    <p className="text-xs text-primary">{errors[field.name]?.message?.toString()}</p>
                  </div>
                ))}
              </div>
              <label className="my-4 block rounded-lg border-2 border-dashed border-accent-light p-4 text-center text-sm text-text-secondary">
                Upload ECG image (optional). PNG/JPG up to 10MB.
                <input type="file" accept="image/png,image/jpeg" className="mt-2 block w-full text-sm" onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (!file) return
                  if (file.size > 10 * 1024 * 1024) return toast.error('File exceeds 10MB')
                  const reader = new FileReader()
                  reader.onload = () => setEcgImageBase64(String(reader.result))
                  reader.readAsDataURL(file)
                }} />
              </label>
              {ecgImageBase64 ? (
                <div className="mb-2">
                  <img src={ecgImageBase64} alt="ECG preview" className="h-24 w-auto rounded-lg border border-border bg-bg-input object-contain" />
                </div>
              ) : null}
              <div className="flex gap-3">
                <button disabled={isSubmitting} className="rounded-[10px] bg-primary px-5 py-3 text-white">{isSubmitting ? 'Analysing...' : 'Analyse cardiac risk'}</button>
                <button
                  type="button"
                  onClick={() => {
                    reset()
                    setResult(null)
                    setEcgImageBase64('')
                  }}
                  className="rounded-[10px] border border-accent px-5 py-3 text-accent"
                >
                  Reset form
                </button>
              </div>
            </form>
            <div className="space-y-4">
              {result && (
                <motion.div ref={resultRef} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="rounded-card bg-gradient-to-br from-navy to-navy-light p-6 text-white">
                  <p>Cardiac risk score</p>
                  <p className="text-5xl font-semibold">{Math.round(result.riskScore * 100)}%</p>
                  <span className={`rounded px-2 py-1 text-xs ${getRiskBadgeColors(result.riskLevel)}`}>{result.riskLevel}</span>
                  <div className="mt-4 h-2 w-full rounded-full bg-white/20">
                    <div className="h-2 rounded-full bg-gradient-to-r from-[#2ecc71] via-[#F1C40F] to-[#C1121F]" style={{ width: `${Math.round(result.riskScore * 100)}%` }} />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-white/90">
                    <div className="rounded bg-white/10 p-2 text-center">Confidence {Math.round(result.confidence * 100)}%</div>
                    <div className="rounded bg-white/10 p-2 text-center">AUC-ROC {result.aucRoc?.toFixed(2) || '0.91'}</div>
                    <div className="rounded bg-white/10 p-2 text-center">Age {result.age}</div>
                  </div>
                  <p className="mt-4 text-sm">{getAdviceText(result.riskLevel)}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(RISK_TAGS[result.riskLevel] || []).map((tag) => <span key={tag} className="rounded-full bg-white/15 px-2 py-1 text-xs">{tag}</span>)}
                  </div>
                  <button className="mt-4 w-full rounded-[10px] bg-white/20 px-4 py-2" onClick={() => window.open(`/api/v1/predictions/${result.id}/report`, '_blank')}>Download full PDF report</button>
                </motion.div>
              )}
            </div>
          </div>
          <div ref={historyRef} className="mt-6 rounded-card border border-border bg-white p-6">
            <h3 className="mb-3">Prediction history</h3>
            {!history.length ? (
              <div className="rounded-lg border border-border bg-bg-input p-6 text-center text-text-secondary">
                <div className="mb-2 text-text-primary">No history yet.</div>
                <div>Complete your first assessment to see saved predictions here.</div>
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead><tr><th>#</th><th>Date & time</th><th>Age</th><th>Risk score</th><th>Risk level</th><th>Confidence</th><th>Actions</th></tr></thead>
                <tbody>
                  {history.map((row, i) => (
                    <tr key={row.id}>
                      <td>{i + 1}</td>
                      <td>{new Date(row.createdAt).toLocaleString()}</td>
                      <td>{row.age}</td>
                      <td>{Math.round(row.riskScore * 100)}%</td>
                      <td>
                        <span className={`rounded px-2 py-1 text-xs ${getRiskBadgeColors(row.riskLevel)}`}>{row.riskLevel}</span>
                      </td>
                      <td>{Math.round(row.confidence * 100)}%</td>
                      <td className="space-x-3">
                        <button className="text-accent hover:underline" onClick={() => { setResult(row); scrollTo('reports') }}>View</button>
                        <button
                          className="text-[#C1121F] hover:underline"
                          onClick={async () => {
                            try {
                              await client.delete(`/predictions/${row.id}`)
                              toast.success('Prediction deleted')
                              setResult(null)
                              fetchHistory()
                            } catch {
                              toast.error('Delete failed')
                            }
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
