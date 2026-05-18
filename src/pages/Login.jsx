import { useState } from 'react'
import {Link} from 'react-router-dom'
import {Paths} from '../router/Routes'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Backend from '../shared/hooks/Apis'
import {useNavigate} from 'react-router-dom'
import Logo from '../assets/MosoqLogo.jpeg'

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
    <div className="min-h-screen bg-[#741121] flex items-center justify-center p-6 font-sans">
      <AnimatePresence mode="wait">
        {step === 'select' && (
          <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-md w-full bg-[#f5f2ee] rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-12 text-center space-y-8">
              <div className='flex justify-center items-center'>
                <img src={Logo} className='size-50' />
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-black text-[#C2964D] tracking-tighter uppercase">MOSOQ</h1>
                <p className="text-[#e1b672] text-sm font-bold uppercase tracking-widest">Proveedor Listo</p>
              </div>
              <div className="space-y-4 pt-6">
                <button onClick={() => setStep('login')} className="w-full py-4 bg-[#741121] text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:border-[#C2964D] hover:text-[#C2964D] transition-all flex items-center justify-center gap-3 shadow-xl">
                  Acceso Corporativo MOSOQ <ArrowRight size={16} />
                </button>
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                  <div className="relative flex justify-center text-[10px] font-black uppercase text-[#e1b672] bg-[#f5f2ee] px-4">Proceso Proveedores</div>
                </div>
                <button onClick={() => setStep('register')} className="w-full py-4 bg-[#741121] border-2 border-slate-100 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:border-[#C2964D] hover:text-[#C2964D] transition-all">
                  Soy Empresa
                </button>
              </div>
              <div className="space-y-4 pt-6">
                <a href='https://drive.google.com/file/d/1e9nIH98ISAAU1Hj63XrAX90mXIOvBQfW/view?usp=sharing' className='w-full py-4 px-2 bg-[#1e70ae] border-2 border-slate-100 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:border-[#C2964D] hover:text-[#C2964D]' target='_blank'>
                  Manual de Usuario
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'login' && (
          <motion.div key="login" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-md w-full bg-[#f5f2ee] rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-10 space-y-8">
              <div className="text-center space-y-2">
                <div className='flex justify-center items-center'>
                <img src={Logo} className='size-50' />
              </div>
                <h2 className="text-xl font-black text-[#C2964D] uppercase tracking-tight">Acceso</h2>
                <p className="text-[10px] font-bold text-[#e1b672] uppercase tracking-[0.2em]">Login Mosoq</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-6 text-left">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest ml-1">ID de Usuario / Email</label>
                    <input 
                      type="email" 
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm font-medium transition-all" 
                      placeholder="admin@mosoq.pe" 
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center px-1">
                      <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest">Contraseña</label>
                      <button type="button" className="text-[9px] font-black text-[#C2964D] uppercase tracking-widest">Recuperar</button>
                    </div>
                    <input 
                      type="password" 
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm font-medium transition-all" 
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button type="submit" className="w-full py-4 bg-[#741121] text-white hover:border-[#C2964D] hover:text-[#C2964D] text-[11px] font-black uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-900/10 group">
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
          <motion.div key="register" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-md w-full bg-[#f5f2ee] rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-10 space-y-6">
              <h2 className="text-xl font-black text-[#C2964D] uppercase tracking-tight text-left">Registro de Cuenta</h2>
              <div className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest">Nombre Completo</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm" placeholder="Juan Perez" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest">Correo Corporativo</label>
                  <input type="email" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm" placeholder="juan@empresa.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest">Empresa</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest">RUC</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#e1b672] uppercase tracking-widest">Contraseña</label>
                  <input type="password" className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#C2964D] text-sm" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-center pt-2">
                  <p className="text-[10px] font-bold text-[#e1b672] uppercase tracking-widest mb-1">¿Tienes una cuenta?</p>
                  <button 
                    onClick={() => setStep('login')}
                    className="text-[#e1b672] font-black text-[11px] uppercase tracking-widest hover:text-[#C2964D] transition-colors"
                  >
                    Ya tengo cuenta, iniciar sesión
                  </button>
                </div>
                
                <button onClick={() => setStep('payment')} className="w-full py-4 bg-[#741121] text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:border-[#C2964D] hover:text-[#C2964D] transition-all flex items-center justify-center gap-2">
                  Continuar <ArrowRight size={16} />
                </button>
                
                <button onClick={() => setStep('select')} className="w-full text-[10px] font-black text-slate-300 uppercase">Volver</button>
              </div>

            </div>
          </motion.div>
        )}

        {step === 'payment' && (
          <motion.div key="payment" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full bg-[#f5f2ee] rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-10 space-y-8">
              <div className="text-center space-y-2">
                <span className="px-3 py-1 bg-[#c2954d2f] text-[#C2964D] text-[10px] font-black rounded-full uppercase tracking-widest">Membresía Digital</span>
                <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Acceso Premium</h2>
              </div>
              
              <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-4 shadow-xl text-left">
                <div className="flex justify-between items-center text-left">
                  <p className="text-xs font-black uppercase text-[#C2964D]">Plan Preparación FEN</p>
                  <ShieldCheck size={24} className="text-[#C2964D]" />
                </div>
                <div className="space-y-3">
                  {['Diagnóstico Digital Ilimitado', 'Gestión de Evidencias SST/Calidad', 'Pasaporte Digital Verificable', 'Reporte Automatizado de Brechas'].map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-tight opacity-70">
                      <div className="w-1 h-1 bg-[#C2964D] rounded-full"></div>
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