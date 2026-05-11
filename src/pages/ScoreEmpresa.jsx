import { motion } from 'motion/react'

const ScoreEmpresa = () => {
  return (
    <div id="module-score" className="max-w-4xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white p-10 rounded-xl card-shadow border border-slate-100">
        <div className="flex flex-col items-center justify-center space-y-6">
            <h2 className="text-[10px] font-black text-[#741121] uppercase tracking-[0.2em]">Score de Preparación</h2>
            <div className="relative flex items-center justify-center">
            <svg className="w-52 h-52">
                <circle cx="104" cy="104" r="94" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-slate-100" />
                <motion.circle 
                cx="104" cy="104" r="94" stroke="currentColor" strokeWidth="16" fill="transparent" 
                strokeDasharray="590.62" 
                initial={{ strokeDashoffset: 590.62 }}
                animate={{ strokeDashoffset: 590.62 * (1 - 0.68) }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="text-amber-400" 
                strokeLinecap="round"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-6xl font-black text-slate-800 tracking-tighter">68</span>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Puntos de 100</span>
            </div>
            </div>
            <div className="px-8 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] bg-amber-50 text-amber-500 border border-amber-100 shadow-sm shadow-amber-500/10">
            Nivel: Alerta Amarilla
            </div>
        </div>
        
        <div className="space-y-6 text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#741121] leading-tight tracking-tight">Estado: Preparación Parcial Detectada</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Su empresa cuenta con una base sólida pero presenta brechas importantes en SST y Control de Procesos que deben ser atendidas antes de una homologación oficial.</p>
            
            <div className="space-y-4 pt-4">
            {[
                { label: 'Documentación Legal', score: 95, color: 'bg-sky-500' },
                { label: 'Seguridad y Salud (SST)', score: 45, color: 'bg-red-500' },
                { label: 'Gestión Calidad', score: 70, color: 'bg-amber-400' },
                { label: 'Capacidad Operativa', score: 60, color: 'bg-amber-400' },
            ].map((item, i) => (
                <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-tight text-slate-400">
                    <span>{item.label}</span>
                    <span className="text-slate-800">{item.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                    <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    className={`h-full ${item.color}`}
                    />
                </div>
                </div>
            ))}
            </div>
        </div>
        </div>
        
        <div className="bg-[#741121] p-8 rounded-xl text-white flex flex-col md:flex-row justify-between items-center gap-8 card-shadow relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-sky-500/10 rounded-full translate-x-12 -translate-y-12"></div>
        <div className="relative z-10">
            <p className="text-[#C2964D] text-[10px] font-black uppercase tracking-[0.2em] mb-2">Siguiente Paso Estratégico</p>
            <h3 className="text-xl font-bold tracking-tight">Cierre de Brechas Críticas en Seguridad Salud en el Trabajo</h3>
            <p className="text-sm opacity-60 mt-1 max-w-md italic font-light leading-relaxed">La resolución de estas brechas le permitirá alcanzar el Nivel Verde (Score {'>'}85) y emitir su Pasaporte Digital.</p>
        </div>
        <button className="px-10 py-4 bg-[#C2964D] text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-lg shadow-xl shadow-[#c2954d82] hover:bg-[#88662f] hover:-translate-y-1 transition-all">
            Ver Plan de Acción
        </button>
        </div>
    </div>
  )
}

export default ScoreEmpresa