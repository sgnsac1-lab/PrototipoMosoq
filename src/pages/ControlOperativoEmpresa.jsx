import { Plus } from 'lucide-react'

const ControlOperativoEmpresa = () => {
  return (
    <div id="module-ops" className="space-y-8 max-w-5xl mx-auto">
        <div className="bg-white p-10 rounded-xl border border-slate-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-6">
            <div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight mb-2 uppercase">Infraestructura y Continuidad (FEN)</h2>
            <p className="text-slate-500 text-sm max-w-xl leading-relaxed">Evaluación de condiciones mínimas de operatividad ante riesgos ambientales y sistémicos (Inspirado en FEN Resiliente Piura).</p>
            </div>
            <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Validado por Consultor</span>
            </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
            <div>
                <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em] mb-6">Estado de Infraestructura Crítica</h3>
                <div className="space-y-6">
                {[
                    { label: 'Condición estructural de Almacenes', status: 'Óptimo', color: 'text-emerald-500' },
                    { label: 'Sistemas de evacuación y drenaje', status: 'Observado', color: 'text-amber-500' },
                    { label: 'Respaldo Energético (Generadores)', status: 'Ausente', color: 'text-red-500' },
                    { label: 'Protección de Activos Digitales', status: 'Óptimo', color: 'text-emerald-500' },
                ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg border border-slate-100 group hover:border-sky-200 transition-all">
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">{item.label}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${item.color}`}>{item.status}</span>
                    </div>
                ))}
                </div>
            </div>
            </div>

            <div className="space-y-8">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em] mb-6">Evidencia Fotográfica de Campo</h3>
            <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                <div 
                key={i} 
                className="aspect-square bg-slate-100 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 group hover:border-[#C2964D] hover:text-[#C2964D] transition-all cursor-pointer overflow-hidden relative"
                >
                <Plus size={24} />
                <span className="text-[9px] font-black uppercase">Cargar Foto {i}</span>
                
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-all"></div>

                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                </div>
                ))} 
            </div>
            <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
                <p className="text-[10px] font-bold text-red-600 uppercase tracking-tight leading-relaxed">⚠ Si no hay evidencia fotográfica, el estado figurará como PENDIENTE de Score.</p>
            </div>
            </div>
        </div>
        </div>
    </div>
  )
}

export default ControlOperativoEmpresa