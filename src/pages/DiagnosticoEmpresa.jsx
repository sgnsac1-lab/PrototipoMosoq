import { useState } from 'react'
import { motion } from 'motion/react'
import { 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  FileText, 
  Building2, 
  Settings, 
  LayoutDashboard, 
  Users 
} from 'lucide-react'

const DiagnosticoEmpresa = () => {
    const [activeStep, setActiveStep] = useState(0);
    const categories = [
        { id: 'calidad', title: 'Calidad', icon: CheckCircle2 },
        { id: 'sst', title: 'SST', icon: ShieldCheck },
        { id: 'ambiente', title: 'Ambiente', icon: TrendingUp },
        { id: 'legal', title: 'Doc. Legal', icon: FileText },
        { id: 'experiencia', title: 'Experiencia', icon: Building2 },
        { id: 'capacidad', title: 'Cap. Operativa', icon: Settings },
        { id: 'infra', title: 'Infraestructura', icon: LayoutDashboard },
        { id: 'trabajadores', title: 'Trabajadores', icon: Users },
    ]
  return (
    <div id="module-diagnosis" className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        {categories.map((cat, i) => (
          <button 
            key={cat.id} 
            onClick={() => setActiveStep(i)}
            className={`flex-none px-5 py-3 rounded-xl flex flex-col items-center gap-1 transition-all border ${
              activeStep === i 
              ? 'bg-[#741121] text-[#C2964D] shadow-lg shadow-[#74112272] hover:border-[#C2964D]' 
              : 'bg-white text-slate-400 border-slate-100 hover:border-[#C2964D] hover:text-[#C2964D]'
            }`}
          >
            <cat.icon size={18} />
            <span className="text-[9px] font-black uppercase tracking-tighter">{cat.title}</span>
          </button>
        ))}
      </div>

      <motion.div 
        key={activeStep}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-xl border border-slate-100 shadow-sm space-y-8"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-black text-[#741121] tracking-tight uppercase">Evaluación: {categories[activeStep].title}</h2>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-lg">Fase {activeStep + 1} / 8</span>
        </div>

        <div className="space-y-6">
          {[1, 2, 3].map((q) => (
            <div key={q} className="p-6 rounded-xl bg-slate-50/50 border border-slate-100 group hover:bg-white hover:border-sky-100 transition-all">
              <p className="text-sm font-bold text-slate-700 mb-4 leading-relaxed">¿Cuenta la organización con un {categories[activeStep].title.toLowerCase()} definido y documentado bajo los estándares actuales de la industria?</p>
              <div className="flex flex-col sm:flex-row gap-4">
                {['Cumple Totalmente', 'Parcialmente', 'No Cumple'].map((opt) => (
                  <label key={opt} className="flex-1 flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 cursor-pointer hover:border-[#C2964D] transition-all group/opt">
                    <input type="radio" name={`q-${activeStep}-${q}`} className="accent-[#C2964D]" />
                    <span className="text-xs font-bold text-slate-500 group-hover/opt:text-[#C2964D] uppercase tracking-tighter">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-slate-50 flex justify-between">
          <button 
            disabled={activeStep === 0}
            onClick={() => setActiveStep(prev => prev - 1)}
            className="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 disabled:opacity-20"
          >
            Anterior
          </button>
          <button 
            onClick={() => activeStep < 7 ? setActiveStep(prev => prev + 1) : null}
            className="px-8 py-3 bg-[#741121] text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl shadow-[#7411225b]"
          >
            {activeStep === 7 ? 'Enviar Diagnóstico Final' : 'Siguiente Categoría'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default DiagnosticoEmpresa