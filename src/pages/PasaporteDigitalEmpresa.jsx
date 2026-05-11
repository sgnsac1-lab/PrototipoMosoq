import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { QrCode, ShieldCheck, Download, ArrowRight, CheckCircle2 } from 'lucide-react'

const PasaporteDigitalEmpresa = () => {
    const [isDeriving, setIsDeriving] = useState(false)

  return (
    <div id="module-passport" className="max-w-4xl mx-auto space-y-12 py-10">
      <div className="relative bg-[#741121] p-12 rounded-2xl shadow-2xl overflow-hidden text-white border-l-12 border-[#9c0821]">
        <div className="absolute -right-32 -top-32 w-80 h-80 bg-white/5 rounded-full"></div>
        
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-16">
          <div className="space-y-10 flex-1">
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.4em] font-black text-[#C2964D]">Pasaporte Digital</p>
              <h1 className="text-4xl font-black tracking-tighter italic">MOSOQ</h1>
            </div>
            
            <div className="grid grid-cols-2 gap-y-8 gap-x-16 border-t border-white/10 pt-8">
              <div>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Empresa Certificada</p>
                <p className="text-lg font-black tracking-tight">PIURA LOGÍSTICA SAC</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">RUC REGISTRADO</p>
                <p className="font-bold text-base">20485739201</p>
              </div>
              <div className="col-span-2">
                <div className="flex items-center gap-4">
                  <div className="px-4 py-1.5 bg-sky-500 rounded text-[10px] font-black uppercase tracking-widest">Score Prep: 88 %</div>
                  <div className="px-4 py-1.5 bg-emerald-500 rounded text-[10px] font-black uppercase tracking-widest">Nivel Verde</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-inner">
            <div className="w-36 h-36 bg-white rounded-2xl p-3 flex items-center justify-center shadow-2xl">
              <QrCode size={120} className="text-slate-900" />
            </div>
            <p className="text-[10px] font-black text-white/30 tracking-widest uppercase">ID: MSQ-2026-X83</p>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-md">
            <p className="text-[9px] opacity-40 italic leading-snug tracking-wider uppercase">
              NOTA LEGAL OBLIGATORIA: EL PASAPORTE DIGITAL MOSOQ ES UNA CONSTANCIA DE PREEVALUACIÓN.
              ESTE DOCUMENTO NO EQUIVALE A UNA CERTIFICACIÓN OFICIAL DE CALIDAD O SST EMITIDA POR ORGANISMO ACREDITADO.
            </p>
          </div>
          <div className="flex gap-1 opacity-20">
            <ShieldCheck size={40} /><ShieldCheck size={40} />
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="px-10 py-5 bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-2xl">
          <Download size={20} /> Descargar Pasaporte PDF
        </button>
        <button 
          onClick={() => setIsDeriving(true)}
          className="px-10 py-5 bg-[#741121] text-white hover:border-[#C2964D] hover:text-[#C2964D] text-[11px] font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-[#74112272]"
        >
          <ArrowRight size={20} /> Derivar a Certificación Aliada
        </button>
      </div>

      <AnimatePresence>
        {isDeriving && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-60 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div initial={{scale:0.9}} animate={{scale:1}} className="bg-white max-w-lg w-full p-10 rounded-2xl shadow-2xl space-y-8">
              <div className="text-center space-y-2">
                <CheckCircle2 size={48} className="text-sky-500 mx-auto" />
                <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Derivación Estratégica</h3>
                <p className="text-slate-500 text-sm">Su nivel de preparación cumple con los requisitos mínimos para iniciar una auditoría formal.</p>
              </div>
              <div className="space-y-3">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Seleccione Aliado Certificador para Piura</p>
                {['CertiPyme Perú SAC', 'GlobalAudit Piura', 'Bureau Veritas Aliado'].map(a => (
                  <button key={a} className="w-full p-4 border border-slate-100 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-sky-50 hover:border-sky-200 transition-all flex justify-between items-center group">
                    {a} <ArrowRight size={14} className="opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
              <button onClick={() => setIsDeriving(false)} className="w-full text-[10px] font-black text-slate-400 uppercase">Volver</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default PasaporteDigitalEmpresa