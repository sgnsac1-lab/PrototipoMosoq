import { useState } from 'react'
import {Link} from 'react-router-dom'
import {Paths} from '../router/Routes'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Backend from '../shared/hooks/Apis'
import {useNavigate} from 'react-router-dom'

const Login = () => {
  const {loginUsuario} = Backend()
  const navigate = useNavigate()
  const [step, setStep] = useState('select')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const handleLogin = async(e) => {
    e.preventDefault()
    // Simulate login logic
    try {
      const response = await loginUsuario(loginEmail,loginPassword)
      if(response.message == "Invalid login credentials"){
        alert("Credenciales incorrectas")
        return
      }
      navigate(Paths.DashboardAdmin)
    } catch (error) {
      alert("Hubo un error en el login")
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <AnimatePresence mode="wait">
        {step === 'select' && (
          <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-12 text-center space-y-8">
              <div className="w-20 h-20 bg-sky-500 rounded-2xl mx-auto flex items-center justify-center text-white shadow-2xl shadow-sky-500/20 font-black italic text-4xl">M</div>
              <div className="space-y-2">
                <h1 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">MOSOQ Portal</h1>
                <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Preparación Empresarial</p>
              </div>
              <div className="space-y-4 pt-6">
                <button onClick={() => setStep('login')} className="w-full py-4 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-xl">
                  Acceso Corporativo MOSOQ <ArrowRight size={16} />
                </button>
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                  <div className="relative flex justify-center text-[10px] font-black uppercase text-slate-300 bg-white px-4">Proceso Proveedores</div>
                </div>
                <button onClick={() => setStep('register')} className="w-full py-4 bg-white border-2 border-slate-100 text-slate-800 text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:border-sky-500 hover:text-sky-600 transition-all">
                  Soy Empresa
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'login' && (
          <motion.div key="login" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-10 space-y-8">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-sky-500 rounded-2xl mx-auto flex items-center justify-center text-white shadow-xl font-black italic text-2xl mb-4">M</div>
                <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Acceso</h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Login Mossoq</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-6 text-left">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ID de Usuario / Email</label>
                    <input 
                      type="email" 
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm font-medium transition-all" 
                      placeholder="admin@mosoq.pe" 
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center px-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contraseña</label>
                      <button type="button" className="text-[9px] font-black text-sky-500 uppercase tracking-widest">Recuperar</button>
                    </div>
                    <input 
                      type="password" 
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm font-medium transition-all" 
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button type="submit" className="w-full py-4 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-900/10 group">
                    Iniciar Sesión <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>

              <div className="text-center">
                <button onClick={() => setStep('select')} className="text-[10px] font-black text-slate-300 hover:text-slate-500 uppercase tracking-widest transition-colors">Volver al Inicio</button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'register' && (
          <motion.div key="register" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-10 space-y-6">
              <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight text-left">Registro de Cuenta</h2>
              <div className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre Completo</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" placeholder="Juan Perez" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Correo Corporativo</label>
                  <input type="email" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" placeholder="juan@empresa.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Empresa</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">RUC</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contraseña</label>
                  <input type="password" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-center pt-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">¿Tienes una cuenta?</p>
                  <button 
                    onClick={() => setStep('login')}
                    className="text-sky-500 font-black text-[11px] uppercase tracking-widest hover:text-sky-600 transition-colors"
                  >
                    Ya tengo cuenta, iniciar sesión
                  </button>
                </div>
                
                <button onClick={() => setStep('payment')} className="w-full py-4 bg-sky-500 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-sky-600 transition-all flex items-center justify-center gap-2">
                  Continuar <ArrowRight size={16} />
                </button>
                
                <button onClick={() => setStep('select')} className="w-full text-[10px] font-black text-slate-300 uppercase">Volver</button>
              </div>

            </div>
          </motion.div>
        )}

        {step === 'payment' && (
          <motion.div key="payment" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-10 space-y-8">
              <div className="text-center space-y-2">
                <span className="px-3 py-1 bg-sky-50 text-sky-600 text-[10px] font-black rounded-full uppercase tracking-widest">Membresía Digital</span>
                <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Acceso Premium</h2>
              </div>
              
              <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-4 shadow-xl text-left">
                <div className="flex justify-between items-center text-left">
                  <p className="text-xs font-black uppercase text-sky-400">Plan Preparación FEN</p>
                  <ShieldCheck size={24} className="text-sky-400" />
                </div>
                <div className="space-y-3">
                  {['Diagnóstico Digital Ilimitado', 'Gestión de Evidencias SST/Calidad', 'Pasaporte Digital Verificable', 'Reporte Automatizado de Brechas'].map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-tight opacity-70">
                      <div className="w-1 h-1 bg-sky-500 rounded-full"></div>
                      {f}
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <p className="text-[10px] opacity-40 uppercase font-black text-left">Inversión Única</p>
                  <p className="text-2xl font-black">S/ 499 <span className="text-[10px] opacity-40">.00</span></p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[9px] text-slate-400 uppercase font-black text-center tracking-widest">Pago Protegido por MOSOQ Secure</p>
                <Link to={Paths.RegistroEmpresa} className="w-full flex justify-center p-4 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 text-center">
                  Confirmar Pago y Acceder (demo gratuita)
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Login