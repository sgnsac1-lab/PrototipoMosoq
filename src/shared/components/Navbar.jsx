import { LayoutDashboard } from 'lucide-react'
import {Link, useNavigate, useLocation} from 'react-router-dom'
import {Paths} from '../../router/Routes'
import Logo from '../../assets/MosoqLogo.jpeg'

const Navbar = ({ 
  isSidebarOpen, 
  userRole, 
  modules, 
  activeModule, 
  setActiveModule, 
  setUserRole 
}) => {

  const navigate = useNavigate()
  const location = useLocation()

  const logOut = () => {
    localStorage.removeItem("mosoq_user")
    navigate(Paths.Login)
  }

  return (
    <aside className={`z-50 h-full bg-[#FDF8F0] text-black flex flex-col transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-72' : 'w-24'} overflow-hidden shrink-0`}>
      <div className="flex flex-col h-full">
        
        {/* Logo Section */}
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="bg-sky-500 w-10 h-10 rounded-xl flex items-center justify-center text-black shadow-lg shadow-sky-500/20 font-black italic text-2xl shrink-0">
              <img src={Logo} className='size-15' />
            </div>
            <div className={`transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 scale-0'}`}>
              <h1 className="text-xl font-black text-[#C2964D] tracking-tighter uppercase italic">MOSOQ</h1>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-6 space-y-2 overflow-hidden">
          <div className={`px-4 mb-6 text-[11px] uppercase font-black text-[#C2964D] tracking-[0.2em] ${!isSidebarOpen && 'hidden'}`}>
            {userRole === 'Admin' ? 'Gestión Central' : 'Mi Proceso'}
          </div>
          <div className='flex flex-col overflow-y-auto'>
            {modules.map((mod) => {
              const isActive = location.pathname.startsWith(mod.path)
              return(
                  <Link
                    key={mod.id}
                    to={mod.path}
                    onClick={() => setActiveModule(mod.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                      isActive
                      ? 'bg-[#741121] text-[#C2964D] shadow-xl shadow-red-500/20' 
                      : 'text-[#e1b672] hover:text-[#741121]'
                    }`}
                  >
                    <mod.icon size={20} className={`shrink-0 ${isActive ? 'text-white' : 'opacity-50 group-hover:opacity-100 transition-opacity'}`} />
                    <span className={`text-[12px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 scale-0'}`}>
                      {mod.label}
                    </span>
                  </Link>
                )
            })}
          </div>
        </nav>

        {/* User Section */}
        <div className="p-6 bg-[#FDF8F0] flex flex-col gap-4">
          <div className={`flex items-center gap-4 ${!isSidebarOpen && 'justify-center'}`}>
            <div className={`w-10 h-10 rounded-xl ${userRole === 'Admin' ? 'bg-sky-400' : 'bg-emerald-400'} shrink-0 shadow-inner flex items-center justify-center text-white font-black`}>
              {userRole === 'Admin' ? 'A' : 'E'}
            </div>
            <div className={`transition-all duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 scale-0'}`}>
              <p className="text-xs font-black text-[#C2964D] uppercase tracking-tight">{userRole === 'Admin' ? 'Consultor MOSOQ' : 'Piura Ind. SAC'}</p>
              <p className="text-[10px] text-[#e1b672] font-bold uppercase tracking-widest leading-none mt-0.5">Activo</p>
            </div>
          </div>
          <button 
            onClick={logOut}
            className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#e1b672] hover:text-[#741121] hover:bg-white/10 transition-all font-sans"
          >
            {isSidebarOpen ? 'Cerrar Sesión' : 'X'}
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Navbar