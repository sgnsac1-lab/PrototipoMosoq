import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, AlertCircle } from 'lucide-react'
import Backend from '../shared/hooks/Apis'

const RegistroEmpresa = () => {
    const [subTab, setSubTab] = useState('datos')
    const {Crear_empresa, ListarCategorias_peso} = Backend()
    const [categorias, setCategorias] = useState([])
    const [empresa, setEmpresa] = useState({
      razon_social: '',
      ruc: '',
      direccion_fiscal: '',
      ubicacion: '',
      nombre_representante: '',
      correo_representante: '',
      telefono_representante: '',
      sector_economico: '',
      nro_trabajadores: '',
      anios_experiencia: '',
    })

    const Crear = async() => {
      await Crear_empresa(empresa)
      alert("Empresa Creada Exitosamente")
    }

    const TraerDatos = async() => {
      const data = await ListarCategorias_peso()
      setCategorias(data)
    }

    useEffect(()=>{
      TraerDatos()
    },[])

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
                  subTab === t ? 'border-[#741121] text-[#741121]' : 'border-transparent text-slate-400 hover:text-slate-600'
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
                    <input value={empresa.razon_social} onChange={(e) => setEmpresa({...empresa, razon_social: e.target.value})} type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="Nombre de la empresa" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RUC *</label>
                    <input value={empresa.ruc} onChange={(e) => setEmpresa({...empresa, ruc: e.target.value})} type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="20XXXXXXXXX" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dirección Fiscal</label>
                    <input value={empresa.direccion_fiscal} onChange={(e) => setEmpresa({...empresa, direccion_fiscal: e.target.value})} type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="Av. Principal 123" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ciudad / Ubicación</label>
                    <input value={empresa.ubicacion} onChange={(e) => setEmpresa({...empresa, ubicacion: e.target.value})} type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" placeholder="Piura, Perú" />
                  </div>
                </>
              )}
              {subTab === 'representante' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre Representante *</label>
                    <input value={empresa.nombre_representante} onChange={(e) => setEmpresa({...empresa, nombre_representante: e.target.value})} type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Correo Electrónico *</label>
                    <input value={empresa.correo_representante} onChange={(e) => setEmpresa({...empresa, correo_representante: e.target.value})} type="email" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Teléfono Directo</label>
                    <input value={empresa.telefono_representante} onChange={(e) => setEmpresa({...empresa, telefono_representante: e.target.value})} type="text" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                </>
              )}
              {subTab === 'operaciones' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sector Económico</label>
                    <select value={empresa.sector_economico} onChange={(e) => setEmpresa({...empresa, sector_economico: e.target.value})} className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm">
                      {categorias.map(c => (
                        <option value={c.id} key={c.id}>{c.nombre}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nro de Trabajadores</label>
                    <input value={empresa.nro_trabajadores} onChange={(e) => setEmpresa({...empresa, nro_trabajadores: e.target.value})} type="number" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Años de Experiencia</label>
                    <input value={empresa.anios_experiencia} onChange={(e) => setEmpresa({...empresa, anios_experiencia: e.target.value})} type="number" className="w-full p-3 rounded-lg border border-slate-200 focus:border-sky-500 outline-none text-sm" />
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-10 pt-6 border-t border-slate-50 flex justify-between items-center">
            <p className="text-[9px] text-slate-400 italic">Cada empresa cuenta con un código único de registro.</p>
            {subTab == 'operaciones' && (
              <button onClick={Crear} className="px-10 py-3 bg-[#741121] hover:border-[#C2964D] hover:text-[#C2964D] text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl shadow-[#74112271] transition-all flex items-center gap-2">
                Registrar Empresa <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-[#741121] rounded-xl p-6 border border-amber-100 flex gap-4 items-start">
        <AlertCircle className="text-white shrink-0" size={24} />
        <div className="space-y-1">
          <p className="text-xs font-bold text-white uppercase tracking-tight">Información de Regla de Negocio:</p>
          <p className="text-[11px] text-white leading-relaxed">No se podrá generar el diagnóstico final si la empresa no completa los datos mínimos obligatorios (marcados con *).</p>
        </div>
      </div>
    </div>
  )
}

export default RegistroEmpresa