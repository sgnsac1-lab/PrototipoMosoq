import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AlertCircle, Files as FilesIcon } from 'lucide-react'
import Backend from '../shared/hooks/Apis'

const EmpresasRegistradas = () => {

    const {Listar_empresas} = Backend()
    const [empresas, setEmpresas] = useState([])

    const [isAuditModalOpen, setIsAuditModalOpen] = useState(false)
    const [selectedAudit, setSelectedAudit] = useState(null)

    const TraerDatos = async() => {
      const data = await Listar_empresas()
      setEmpresas(data)
      console.log(data)
    }

    useEffect(()=>{
      TraerDatos()
    },[])

  return (
     <div className="space-y-8">
      <h1 className="text-xl font-black text-slate-800 uppercase tracking-tight">Supervisión de Empresas registradas</h1>
      <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Empresa / RUC</th>
              <th className="px-6 py-4">Sector</th>
              <th className="px-6 py-4">Score Prep.</th>
              <th className="px-6 py-4 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {empresas?.map((emp) => (
              <tr key={emp.id} className="text-xs font-bold text-slate-600 hover:bg-slate-50/30 transition-all">
                <td className="px-6 py-4">
                  <p>{emp.razon_social}</p>
                  <p className="text-[9px] text-slate-400 font-medium">{emp.ruc}</p>
                </td>
                <td className="px-6 py-4 text-[10px] uppercase tracking-tighter">{emp.sector_economico?.nombre}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${emp.score > 80 ? 'bg-emerald-500' : emp.score > 50 ? 'bg-amber-400' : 'bg-red-500'}`}></span>
                    {emp.score}%
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => { 
                              setSelectedAudit(emp); 
                              setIsAuditModalOpen(true) 
                            }}
                    className="px-4 py-2 bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-all"
                  >
                    Auditar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth relative">
        <AnimatePresence>
            {isAuditModalOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-100 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6">
                <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white max-w-3xl w-full rounded-2xl shadow-2xl overflow-hidden">
                  <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-[#741121] text-white">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C2964D]">Auditoría en Curso</p>
                      <h3 className="text-xl font-black uppercase tracking-tight">{selectedAudit?.razon_social}</h3>
                    </div>
                    <button onClick={() => setIsAuditModalOpen(false)} className="text-white/40 hover:text-white font-black">Cerrar</button>
                  </div>
                  <div className="p-10 space-y-8 h-[60vh] overflow-y-auto no-scrollbar">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-[9px] font-black text-slate-400 uppercase mb-1">RUC Certificado</p>
                        <p className="text-sm font-bold text-slate-800">{selectedAudit?.ruc}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Sector Piura</p>
                        <p className="text-sm font-bold text-slate-800">{selectedAudit?.sector_economico?.nombre}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Score Actual</p>
                        <p className="text-xl font-black text-[#C2964D]">{selectedAudit?.score}%</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Evidencias Críticas (Pre-visualización)</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { name: 'Matriz IPERC Rev.2', date: '25/04/2026', status: 'Revisado' },
                          { name: 'Certificado Defensa Civil', date: '10/03/2026', status: 'Válido' },
                          { name: 'Plan de Contingencia FEN', date: '18/04/2026', status: 'Crítico' },
                          { name: 'Lista de Trabajadores 2026', date: '05/04/2026', status: 'Revisado' },
                        ].map((doc, i) => (
                          <div key={i} className="flex justify-between items-center p-3 bg-slate-50/50 rounded-lg border border-slate-100">
                            <div className="flex items-center gap-3">
                              <FilesIcon size={14} className="text-slate-300" />
                              <div>
                                <p className="text-[11px] font-bold text-slate-700">{doc.name}</p>
                                <p className="text-[9px] text-slate-400">{doc.date}</p>
                              </div>
                            </div>
                            <span className={`text-[9px] font-black uppercase ${doc.status === 'Crítico' ? 'text-red-500' : 'text-emerald-500'}`}>{doc.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 bg-amber-50 border border-amber-100 rounded-xl flex gap-4">
                      <AlertCircle className="text-amber-500 shrink-0" size={20} />
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-amber-800 uppercase tracking-tight">Observación de Auditor:</p>
                        <p className="text-xs text-amber-700 italic">"La empresa requiere actualización inmediata del plan de contingencia ante El Niño. Los drenajes de planta 2 no han sido validados fotográficamente."</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase italic">Reporte generado vía MOSOQ Central</p>
                    <div className="flex gap-4">
                      <button onClick={() => setIsAuditModalOpen(false)} className="px-8 py-3 bg-[#741121] text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-xl shadow-slate-900/20">Validar Bloque</button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
      </div>
    </div>
  )
}

export default EmpresasRegistradas