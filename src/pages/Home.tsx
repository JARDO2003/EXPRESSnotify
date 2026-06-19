import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Bell, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

type AppState = 'welcome' | 'installed'

export default function Home() {
  const [appState, setAppState] = useState<AppState>('welcome')
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('express-notify-state')
    if (saved === 'installed') {
      setAppState('installed')
    }
  }, [])

  const handleDownload = () => {
    setIsDownloading(true)
    setTimeout(() => {
      setIsDownloading(false)
      setAppState('installed')
      localStorage.setItem('express-notify-state', 'installed')
    }, 2500)
  }

  const handleAccess = () => {
    window.location.href = 'https://mypush-iota.vercel.app'
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f]">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
            top: '-10%',
            left: '-10%',
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)',
            bottom: '-5%',
            right: '-10%',
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)',
            top: '40%',
            right: '20%',
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        {/* Logo */}
        <motion.div
          className="mb-12"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        >
          <div className="relative">
            <motion.div
              className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600 shadow-2xl"
              animate={{
                boxShadow: [
                  '0 0 40px rgba(139,92,246,0.3)',
                  '0 0 60px rgba(139,92,246,0.5)',
                  '0 0 40px rgba(139,92,246,0.3)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Bell className="h-12 w-12 text-white" strokeWidth={1.5} />
            </motion.div>
            <motion.div
              className="absolute -right-2 -top-2"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles className="h-6 w-6 text-yellow-400" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="mb-4 text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Express{' '}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Notify
          </span>
        </motion.h1>

        {/* State-based content */}
        <AnimatePresence mode="wait">
          {appState === 'welcome' && (
            <motion.div
              key="welcome"
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.p
                className="mb-10 max-w-md text-center text-lg text-white/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Bienvenue ! Veuillez télécharger l'application pour accéder à tous nos services.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <Button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="group relative h-14 px-8 text-lg font-semibold text-white transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #3b82f6 100%)',
                    boxShadow: '0 0 30px rgba(139,92,246,0.3)',
                  }}
                >
                  <motion.div
                    className="flex items-center gap-3"
                    animate={isDownloading ? { opacity: [1, 0.5, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    {isDownloading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Download className="h-5 w-5" />
                        </motion.div>
                        <span>Téléchargement...</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
                        <span>Télécharger l'application</span>
                      </>
                    )}
                  </motion.div>
                </Button>
              </motion.div>

              {/* Feature highlights */}
              <motion.div
                className="mt-16 grid grid-cols-3 gap-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                {[
                  { icon: Bell, label: 'Notifications', desc: 'Instantanées' },
                  { icon: Sparkles, label: 'Intelligent', desc: 'Automatisé' },
                  { icon: ArrowRight, label: 'Rapide', desc: 'Efficace' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="flex flex-col items-center gap-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                      <item.icon className="h-5 w-5 text-violet-400" />
                    </div>
                    <p className="text-sm font-medium text-white/80">{item.label}</p>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {appState === 'installed' && (
            <motion.div
              key="installed"
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="mb-6 flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-emerald-400"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 }}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm font-medium">Application installée</span>
              </motion.div>

              <motion.p
                className="mb-10 max-w-md text-center text-lg text-white/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Votre application est prête. Accédez maintenant à Express Notify.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                <Button
                  onClick={handleAccess}
                  className="group relative h-14 px-10 text-lg font-semibold text-white transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #3b82f6 100%)',
                    boxShadow: '0 0 40px rgba(139,92,246,0.4)',
                  }}
                >
                  <span className="flex items-center gap-3">
                    <span>Accéder à Express Notify</span>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Button>
              </motion.div>

              {/* Decorative line */}
              <motion.div
                className="mt-16 h-px w-48 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 1 }}
              />

              <motion.p
                className="mt-6 text-sm text-white/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                Redirection vers mypush-iota.vercel.app
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          className="absolute bottom-6 text-center text-xs text-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Express Notify &copy; {new Date().getFullYear()}
        </motion.footer>
      </div>
    </div>
  )
}
