import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, AlertCircle } from 'lucide-react'

const RegistroEmpresa = () => {
    const [subTab, setSubTab] = useState('datos')

  return (
    <div id="module-registration" className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex justify-between items-center">
          <div className="flex gap-6">
            {['datos', 'representante', 'operaciones'].map((t) => (
              <button 
                key={t}
                onClick={() => setSubTab(t)}
                className={`text-[10px] font-black uppercase tracking-widest pb-1 border-b-2 transition-all ${
                  subTab === t ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                {t === 'datos' ? 'Datos Generales' : t === 'representante' ? 'Representante' : 'Sector y Operación'}
              </button>
            ))}
          </div>
          <span className="px-2.5 py-1 bg-amber-50 text-amber-600 text-[9px] font-black uppercase tracking-widest rounded border border-amber-100">
            ⚠ Perfil Incompleto
          </span>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div 
              key={subTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {subTab === 'datos' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Razón Social *</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="Nombre de la empresa" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RUC *</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="20XXXXXXXXX" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dirección Fiscal</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="Av. Principal 123" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ciudad / Ubicación</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="Piura, Perú" />
                  </div>
                </>
              )}
              {subTab === 'representante' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre Representante *</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Correo Electrónico *</label>
                    <input type="email" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Teléfono Directo</label>
                    <input type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                </>
              )}
              {subTab === 'operaciones' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sector Económico</label>
                    <select className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm">
                      <option>Transporte & Logística</option>
                      <option>Construcción</option>
                      <option>Agroindustria</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nro de Trabajadores</label>
                    <input type="number" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Años de Experiencia</label>
                    <input type="number" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-10 pt-6 border-t border-slate-50 flex justify-between items-center">
            <p className="text-[9px] text-slate-400 italic">Cada empresa cuenta con un código único de registro.</p>
            <button className="px-10 py-3 bg-sky-500 hover:bg-sky-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl shadow-sky-500/20 transition-all flex items-center gap-2">
              Registrar Empresa <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 rounded-xl p-6 border border-amber-100 flex gap-4 items-start">
        <AlertCircle className="text-amber-500 shrink-0" size={24} />
        <div className="space-y-1">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-tight">Información de Regla de Negocio:</p>
          <p className="text-[11px] text-amber-700 leading-relaxed">No se podrá generar el diagnóstico final si la empresa no completa los datos mínimos obligatorios (marcados con *).</p>
        </div>
      </div>
    </div>
  )
}

export default RegistroEmpresa