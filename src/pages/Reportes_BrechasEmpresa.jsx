import { Download } from 'lucide-react'

const Reportes_BrechasEmpresa = () => {
  return (
    <div id="module-gaps" className="space-y-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
            <h1 className="text-xl font-black text-[#741121] tracking-tight uppercase">Reporte de Brechas y Plan de Mejora</h1>
            <p className="text-slate-500 text-sm">Priorización estratégica de acciones pendientes para alcanzar el Pasaporte Verde.</p>
        </div>
        <button className="flex items-center gap-2 text-[#C2964D] text-[10px] font-black uppercase tracking-widest bg-white px-5 py-3 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-all">
            <Download size={14} /> Exportar Plan Maestro
        </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
            { label: 'Brechas Críticas', count: 3, color: 'bg-red-500', text: 'Impacto en Certificación' },
            { label: 'Brechas Medias', count: 5, color: 'bg-amber-500', text: 'Impacto Operativo' },
            { label: 'Brechas Leves', count: 8, color: 'bg-sky-500', text: 'Mejora Continua' }
        ].map((b, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-2">
            <div className={`w-12 h-1.5 ${b.color} rounded-full mb-2`}></div>
            <span className="text-3xl font-black text-slate-800">{b.count}</span>
            <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{b.label}</p>
            <p className="text-[9px] text-slate-300 font-bold uppercase">{b.text}</p>
            </div>
        ))}
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <tr>
                <th className="px-6 py-4">Acción Recomendada / Brecha</th>
                <th className="px-6 py-4">Responsable</th>
                <th className="px-6 py-4">Plazo</th>
                <th className="px-6 py-4">Estado</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
            {[
                { cat: 'SST', gap: 'Inexistencia de Matriz IPERC', priority: 'Crítica', action: 'Implementación inmediata de matriz', owner: 'Jefe de Planta', due: '15 MAY', status: 'Pendiente' },
                { cat: 'Ambiente', gap: 'Falta registro de residuos', priority: 'Media', action: 'Crear libro de actas digital', owner: 'Adm. Logística', due: '30 MAY', status: 'En Proceso' },
                { cat: 'Calidad', gap: 'Manuales desactualizados', priority: 'Leve', action: 'Revisión y firma de manuales', owner: 'Gerencia Gral.', due: '20 JUN', status: 'Pendiente' },
            ].map((item, i) => (
                <tr key={i} className="text-xs font-bold text-slate-600 transition-colors group hover:bg-slate-50/30">
                <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                    <div className={`w-2 h-10 rounded-full ${item.priority === 'Crítica' ? 'bg-red-500' : item.priority === 'Media' ? 'bg-amber-400' : 'bg-sky-500' } opacity-30`}></div>
                    <div>
                        <p className="text-[10px] text-sky-400 font-black uppercase tracking-tighter mb-0.5">{item.cat} • {item.priority}</p>
                        <p className="text-slate-800 leading-tight">{item.action}</p>
                        <p className="text-[9px] text-slate-400 font-normal mt-1 italic">Brecha: {item.gap}</p>
                    </div>
                    </div>
                </td>
                <td className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-tight">{item.owner}</td>
                <td className="px-6 py-5 text-[10px] font-black text-slate-700">{item.due}</td>
                <td className="px-6 py-5">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${item.status === 'Pendiente' ? 'bg-slate-50 text-slate-300' : 'bg-amber-50 text-amber-500'}`}>
                    {item.status}
                    </span>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    </div>
  )
}

export default Reportes_BrechasEmpresa