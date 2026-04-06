import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { APP } from '../constants/appText'

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
}).refine((v) => v.password === v.confirmPassword, { message: 'Passwords must match', path: ['confirmPassword'] })

export default function Register() {
  const navigate = useNavigate()
  const { register: registerUser } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async ({ confirmPassword, ...values }) => {
    await registerUser(values)
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-page p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[440px] rounded-card border border-border bg-white p-8">
        <h2 className="text-center">{APP.name}</h2>
        <p className="mb-6 text-center text-text-secondary">Create your account</p>
        <input className="mb-2 h-[38px] w-full rounded-lg border border-slate-300 bg-bg-input px-3" placeholder="Full name" {...register('fullName')} />
        <p className="mb-2 text-xs text-primary">{errors.fullName?.message}</p>
        <input className="mb-2 h-[38px] w-full rounded-lg border border-slate-300 bg-bg-input px-3" placeholder="Email" {...register('email')} />
        <p className="mb-2 text-xs text-primary">{errors.email?.message}</p>
        <input type="password" className="mb-2 h-[38px] w-full rounded-lg border border-slate-300 bg-bg-input px-3" placeholder="Password" {...register('password')} />
        <p className="mb-2 text-xs text-primary">{errors.password?.message}</p>
        <input type="password" className="mb-2 h-[38px] w-full rounded-lg border border-slate-300 bg-bg-input px-3" placeholder="Confirm password" {...register('confirmPassword')} />
        <p className="mb-4 text-xs text-primary">{errors.confirmPassword?.message}</p>
        <button disabled={isSubmitting} className="w-full rounded-[10px] bg-primary px-4 py-3 font-medium text-white hover:-translate-y-[1px]">
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </button>
        <p className="mt-4 text-center text-sm">Already have an account? <Link className="text-accent" to="/login">Login</Link></p>
      </form>
    </div>
  )
}
