import { LayoutDashboard, Settings } from 'lucide-react'

const Header = ({ isSidebarOpen, setIsSidebarOpen, userRole }) => {
  return (
    <header className="h-20 shrink-0 bg-white border-b border-slate-100 px-8 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all text-slate-400"
        >
          <LayoutDashboard size={20} />
        </button>
      </div>

      <div className="flex items-center gap-8">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-black text-slate-800 tracking-tight uppercase">
            {userRole === 'Admin' ? 'Panel de Administración' : 'Módulo de Proveedor'}
          </p>
          <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
            Región Piura • 2026
          </p>
        </div>
        <div className="h-10 w-px bg-slate-100"></div>
        <button className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 hover:text-sky-500 hover:bg-sky-50 transition-all relative">
          <Settings size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-sky-500 rounded-full"></span>
        </button>
      </div>
    </header>
  )
}

export default Header