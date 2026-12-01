import React, { useState } from 'react'
import { Lock, Mail, User, X } from 'lucide-react'
import { useStayora } from '../context/StayoraContext'
import { Logo } from './Logo'

export const AuthModal: React.FC = () => {
  const { activeModal, setActiveModal, login } = useStayora()
  const isLogin = activeModal === 'login'
  const isSignup = activeModal === 'signup'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!isLogin && !isSignup) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    login(email.trim(), isSignup ? name : undefined)
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1727]/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-7 border border-[#E6DDD0] shadow-search relative animate-modal">
        <button
          type="button"
          onClick={() => setActiveModal(null)}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#5A6778] hover:text-[#0F2138] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <Logo size="sm" />
          <h2 className="text-2xl font-bold text-[#0F2138] mt-4">
            {isLogin ? 'Welcome back' : 'Create your Stayora account'}
          </h2>
          <p className="text-sm text-[#5A6778] mt-1">
            {isLogin
              ? 'Sign in to access saved stays, member rates, and upcoming itineraries.'
              : 'Unlock complimentary upgrades and member-only seasonal offers.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5A6778] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D7CBB8] text-sm focus:outline-none focus:border-[#0F2138]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#0F2138] hover:bg-[#18304F] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            {isLogin ? 'Sign In' : 'Join Stayora'}
          </button>
        </form>

        <div className="mt-5 pt-5 border-t border-[#F3EFE8] text-center text-xs text-[#5A6778]">
          {isLogin ? (
            <>
              New to Stayora?{' '}
              <button
                type="button"
                onClick={() => setActiveModal('signup')}
                className="font-semibold text-[#0F2138] hover:text-[#A8843E] cursor-pointer"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setActiveModal('login')}
                className="font-semibold text-[#0F2138] hover:text-[#A8843E] cursor-pointer"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
