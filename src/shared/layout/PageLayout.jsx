import Sidebar from '../components/Navbar'
import Header from '../components/Header'
import { motion, AnimatePresence } from 'motion/react'
import { 
  BarChart3, 
  ClipboardCheck, 
  Files, 
  LayoutDashboard, 
  Settings, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Building2,
  AlertCircle,
  Lock,
  Files as FilesIcon
} from 'lucide-react';
import { useState, useEffect } from 'react'
import {Paths} from '../../router/Routes'


const PageLayout = ({children}) => {
  const [activeModule, setActiveModule] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [user, setUser] = useState(null)

  // Modal States
  const [isUserModalOpen, setIsUserModalOpen] = useState(false)
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false)
  const [selectedAudit, setSelectedAudit] = useState(null)

  const adminModules = [
    { id: 'dashboard', label: 'Monitor Global', icon: LayoutDashboard, path: (Paths.DashboardAdmin) },
    { id: 'supervision', label: 'Empresas registradas', icon: Building2, path: (Paths.EmpresasRegistradas) },
    { id: 'admin', label: 'Panel Administrativo', icon: Lock, path: (Paths.PanelConfigAdmin) },
  ]

  const empresaModules = [
    { id: 'registro', label: 'Registro Empresa', icon: Building2, path: (Paths.RegistroEmpresa) },
    { id: 'diagnostico', label: 'Diagnóstico Digital', icon: ClipboardCheck, path: (Paths.DiagnosticoEmpresa) },
    { id: 'evidencias', label: 'Gestión Evidencias', icon: FilesIcon, path: (Paths.EvidenciaEmpresa) },
    { id: 'score', label: 'Score & Semáforo', icon: BarChart3, path: (Paths.ScoreEmpresa) },
    { id: 'brechas', label: 'Reporte de Brechas', icon: AlertCircle, path: (Paths.Reportes_BrechasEmpresa) },
    { id: 'control', label: 'Control Operativo', icon: Settings, path: (Paths.ControlOperativoEmpresa) },
    { id: 'pasaporte', label: 'Pasaporte Digital', icon: ShieldCheck, path: (Paths.PasaporteDigitalEmpresa) },
  ]



  const modules = user?.rol === 'Admin' ? adminModules : empresaModules

  useEffect(()=>{
    const transformUser = localStorage.getItem("mosoq_user")
    if (transformUser) {
      try {
        const data = JSON.parse(transformUser);
        setUser(data);
      } catch (e) {
        console.error("Error parseando el usuario", e);
        setUser(null);
      }
    }
  },[])


  return (
     <div className="h-screen bg-[#e5d0ad5e] flex text-slate-900 font-sans selection:bg-sky-100 selection:text-sky-900 overflow-hidden">
      
        <Sidebar 
            isSidebarOpen={isSidebarOpen}
            userRole={user?.rol || 'Empresa'}
            modules={modules}
            activeModule={activeModule}
            setActiveModule={setActiveModule}
        />

        <main className="flex-1 flex flex-col h-screen overflow-hidden">
            
            <Header 
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
            userRole={user?.rol || 'Empresa'}
            />

            {/* Content View Container */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth relative">
            <AnimatePresence mode="wait">
                <motion.div
                key={activeModule}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="max-w-7xl mx-auto"
                >
                {children}
                </motion.div>
            </AnimatePresence>
            </div>
        </main>
    </div>
  )
}

export default PageLayout