import { motion } from 'motion/react'
import { Building2, ClipboardCheck, ShieldCheck, LayoutDashboard} from 'lucide-react'

const DashboardAdmin = () => {
  return (
     <div id="dashboard-view" className="space-y-6">
        <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold text-[#741121] tracking-tight">Dashboard e Indicadores Gerenciales</h1>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Datos en Tiempo Real
        </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
            { label: 'Empresas Registradas', value: '1,248', icon: Building2, color: 'text-sky-600', trend: '+12%' },
            { label: 'Diagnósticos Realizados', value: '856', icon: ClipboardCheck, color: 'text-sky-600', trend: '75%' },
            { label: 'Pasaportes Emitidos', value: '432', icon: ShieldCheck, color: 'text-purple-600', trend: '43%' },
            { label: 'Sectores Evaluados', value: '12', icon: LayoutDashboard, color: 'text-emerald-600', trend: 'Piura' },
        ].map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-3">
                <div className={`p-2 rounded-lg bg-slate-50 ${stat.color}`}>
                <stat.icon size={20} />
                </div>
                <span className="text-[9px] font-black text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded uppercase">{stat.trend}</span>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className="text-xl font-black text-[#741121]">{stat.value}</p>
            </div>
        ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Brechas Frecuentes por Categoría</h2>
            <div className="space-y-4">
            {[
                { label: 'Seguridad y Salud (SST)', val: 65, color: 'bg-red-500' },
                { label: 'Medio Ambiente', val: 40, color: 'bg-amber-500' },
                { label: 'Calidad e Infraestructura', val: 25, color: 'bg-sky-500' },
                { label: 'Experiencia y Documentación', val: 15, color: 'bg-emerald-500' }
            ].map((item, i) => (
                <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-tight">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="text-slate-400">{item.val}% Incidencia</span>
                </div>
                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${item.val}%` }} className={`h-full ${item.color}`} />
                </div>
                </div>
            ))}
            </div>
        </div>
        
        <div className="bg-[#741121] p-6 rounded-xl text-white relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
            <h2 className="text-[10px] font-black mb-6 opacity-40 uppercase tracking-[0.3em]">Operaciones Piura</h2>
            <div className="space-y-4">
                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <p className="text-[10px] font-bold text-sky-400 uppercase tracking-widest mb-1">Estado Crítico</p>
                <p className="text-xs font-medium">85 empresas con infraestructura de riesgo detectada.</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/5">
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Pasaportes Verdes</p>
                <p className="text-xs font-medium">12 nuevas empresas listas para derivación este mes.</p>
                </div>
            </div>
            </div>
            <button className="mt-8 py-3 bg-[#C2964D] hover:bg-[#896730] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all">
            Exportar Reporte KPIs
            </button>
        </div>
        </div>
    </div>
  )
}

export default DashboardAdmin