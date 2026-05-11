import { useState, useEffect } from 'react'
import SupbaseApi from '../shared/hooks/Apis'
import { Plus, Building2, ShieldCheck, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const PanelConfigAdmin = () => {
    const {ListarCategorias_peso, ListarCriterios, ListarAliadosCertificadores, TraerParametrosPasaporte,
           EditarCategorias_peso, CrearCriterios, CrearAliadosCertificadores, EditarParametrosPasaporte,
           Listar_roles, CrearUsuarios, ListarUsuarios
          } = SupbaseApi()
    const [activeSub, setActiveSub] = useState('usuarios')
    const tabs = [
        { id: 'usuarios', label: 'Usuarios y Roles' },
        { id: 'categorias', label: 'Categorías y Pesos' },
        { id: 'criterios', label: 'Criterios Evaluación' },
        { id: 'aliados', label: 'Aliados Certificadores' },
        { id: 'parametros', label: 'Parámetros Pasaporte' },
    ]
    const [nuevoCriterio, setNuevoCriterio] = useState({
      titulo: '',
      categoria_id: '', // Aquí guardaremos el UUID
      peso_porcentaje_relativo: 10,
      descripcion: '',
      requiere_evidencia: false
    })

    const [nuevoAliado, setNuevoAliado] = useState({
      nombre: '',
      alcance: '',
      logo_url: '',
      persona_contacto: ''
    })

    const [nuevoUsuario, setNuevoUsuario] = useState({
      nombre_usuario: '',
      rol_id: '',
      correo_electronico: '',
      estado: '',
      sector: '',
      descripcion: '',
    })

    const [isUserModalOpen, setIsUserModalOpen] = useState(false)
    const [categorias_pesos, setCategorias_pesos] = useState([])
    const [criterios, setCriterios] = useState([])
    const [aliados_cert, setAliados_cert] = useState([])
    const [parametros, setParametros] = useState({})
    const [isCriterionModalOpen, setIsCriterionModalOpen] = useState(false)
    const [isAllyModalOpen, setIsAllyModalOpen] = useState(false)
    const [roles, setRoles] = useState([])
    const [usuarios, setUsuarios] = useState([])

    const TraerDatos = async() => {
      const data = await ListarCategorias_peso()
      setCategorias_pesos(data)
      const data2 = await ListarCriterios()
      setCriterios(data2)
      const data3 = await ListarAliadosCertificadores()
      setAliados_cert(data3)
      const data4 = await TraerParametrosPasaporte()
      setParametros(data4)
      const data5 = await Listar_roles()
      setRoles(data5)
      const data6 = await ListarUsuarios()
      setUsuarios(data6)
    }

    const ActualizarPesos = async() => {
      const inputs = document.querySelectorAll('.category-input')
      // 2. Creamos una promesa por cada update
      const promesas = Array.from(inputs).map(input => {
        const id = input.dataset.id
        const nuevoPeso = parseInt(input.value)
        return EditarCategorias_peso(id, nuevoPeso)
      })

      try {
        await Promise.all(promesas);
        alert("¡Configuración de pesos actualizada!");
      } catch (error) {
        console.error("Error al actualizar pesos:", error);
      }
    }

    const ActualizarParametros = async(e) => {
      e.preventDefault()
      const formData = new FormData(e.currentTarget)
      
      const datosAActualizar = {
        score_minimo_verde: parseInt(formData.get('score_minimo_verde')),
        score_minimo_ambar: parseInt(formData.get('score_minimo_ambar')),
        vigencia: parseInt(formData.get('vigencia')),
        // Los booleanos los tomamos de tu estado 'parametros'
        qr_dinamico: parametros.qr_dinamico,
        firma_digital: parametros.firma_digital,
        marca_agua: parametros.marca_agua,
      }

      await EditarParametrosPasaporte(parametros.id, datosAActualizar)
      await TraerDatos()
      alert("¡Configuración de pasaporte actualizada!")
    }

    const CrearCriteriosModal = async() => {
      await CrearCriterios(nuevoCriterio)
      setNuevoCriterio({ titulo: '', categoria_id: '', peso_porcentaje_relativo: 10, descripcion: '' })
      await TraerDatos()
      setIsCriterionModalOpen(false)
      alert("Criterio Creado Exitosamente")
    }

    const CrearAliadosModal = async() => {
      await CrearAliadosCertificadores(nuevoAliado)
      setNuevoAliado({nombre: '', alcance: '', logo_url: '', persona_contacto: ''})
      await TraerDatos()
      setIsAllyModalOpen(false)
      alert("Aliado Creado Exitosamente")
    }

    const CrearUsuariosModal = async() => {
      await CrearUsuarios(nuevoUsuario, nuevoUsuario.correo_electronico, nuevoUsuario.nombre_usuario)
      setNuevoUsuario({nombre_usuario: '', rol_id: '', correo_electronico: '', estado: '', sector: '', descripcion: ''})
      await TraerDatos()
      setIsUserModalOpen(false)
      alert("Usuario Creado Exitosamente")
    }

    useEffect(()=>{
      TraerDatos()
    },[])

  return (
    <div id="module-admin" className="space-y-8 max-w-7xl mx-auto">
      <div className="bg-white p-2 rounded-xl border border-slate-100 shadow-sm inline-flex gap-1 overflow-x-auto no-scrollbar max-w-full text-left">
        {tabs.map(t => (
          <button 
            key={t.id} 
            onClick={() => setActiveSub(t.id)}
            className={`px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
              activeSub === t.id ? 'bg-[#741121] text-[#C2964D] shadow-lg' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden min-h-125 text-left">
        {activeSub === 'usuarios' && (
          <div className="p-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Gestión de Usuarios</h3>
              <button
                onClick={() => setIsUserModalOpen(true)}
                className="px-5 py-2.5 bg-[#741121] text-white hover:text-[#C2964D] text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2"
              >
                <Plus size={14} /> Crear Usuario
              </button>
            </div>
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">Usuario / Correo</th>
                  <th className="px-6 py-4">Rol</th>
                  <th className="px-6 py-4">Estado</th>
                  <th className="px-6 py-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {usuarios.map((u) => (
                  <tr key={u.id} className="text-xs font-bold text-slate-600">
                    <td className="px-6 py-4">
                      <p>{u.nombre_usuario}</p>
                      <p className="text-[9px] text-slate-400 font-medium">{u.correo_electronico}</p>
                    </td>
                    <td className="px-6 py-4 tracking-tighter uppercase text-[10px]">{u.roles?.nombre_rol}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${u.status === 'Activo' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                        {u.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#C2964D] hover:underline">Editar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeSub === 'categorias' && (
          <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-sm font-black text-slate-700 uppercase tracking-widest border-b border-slate-100 pb-2">Configuración de Pesos</h3>
              {categorias_pesos.map(c => (
                <div key={c.id} className="flex items-center gap-4">
                  <span className="text-xs font-bold text-slate-500 grow">{c.nombre}</span>
                  <input type="number" defaultValue={c.peso_porcentaje} data-id={c.id} className="w-20 p-2 border border-slate-200 rounded text-xs font-black text-center category-input" />
                  <span className="text-[10px] font-bold text-slate-300">%</span>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-4">
              <ShieldCheck size={40} className="text-[#C2964D]" />
              <p className="text-[11px] text-slate-400 font-medium leading-relaxed italic">"Los cambios en los pesos de categoría se registran en la auditoría del sistema y recalcularán automáticamente los scores históricos."</p>
              <button onClick={ActualizarPesos} className="px-10 py-3 bg-[#741121] text-white hover:text-[#C2964D] text-[10px] font-black uppercase tracking-[0.2em] rounded-lg">Guardar Configuración</button>
            </div>
          </div>
        )}

        {activeSub === 'criterios' && (
          <div className="p-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Criterios de Evaluación</h3>
              <button onClick={()=> setIsCriterionModalOpen(true)} className="px-5 py-2.5 bg-[#741121] text-white hover:text-[#C2964D] text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2">
                <Plus size={14} /> Nuevo Criterio
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {criterios.map((crit) => (
                <div key={crit.id} className="p-6 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="px-2 py-0.5 bg-[#741121] text-[#C2964D] text-[8px] font-black uppercase rounded">{crit.categorias_peso?.nombre}</span>
                    <span className="text-[10px] font-black text-slate-400">{crit.categorias_peso?.peso_porcentaje}% Peso</span>
                  </div>
                  <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{crit.titulo}</p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{crit.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSub === 'aliados' && (
          <div className="p-8 space-y-6">
             <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Aliados Certificadores</h3>
              <button onClick={()=> setIsAllyModalOpen(true)} className="px-5 py-2.5 bg-[#741121] text-white hover:text-[#C2964D] text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2">
                <Plus size={14} /> Registrar Aliado
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aliados_cert.map((a) => (
                <div key={a.id} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full mx-auto flex items-center justify-center text-slate-300">
                    <Building2 size={32} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{a.nombre}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-50">
                    <span className="text-[9px] font-black text-[#C2964D] uppercase tracking-widest">Alcance: {a.alcance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSub === 'parametros' && (
          <div className="p-8 space-y-6">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Parámetros de Pasaporte Digital</h3>
            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 space-y-8">
              <form onSubmit={ActualizarParametros}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Condiciones de Emisión</h4>
                      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Score Mínimo para Verde</span>
                        <input type="text" name='score_minimo_verde' defaultValue={parametros.score_minimo_verde} className="w-16 p-2 bg-slate-50 border border-slate-100 rounded text-center font-black text-xs" />
                      </div>
                      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Score Mínimo para Ambar</span>
                        <input type="text" name='score_minimo_ambar' defaultValue={parametros.score_minimo_ambar} className="w-16 p-2 bg-slate-50 border border-slate-100 rounded text-center font-black text-xs" />
                      </div>
                      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Vigencia en meses</span>
                        <input type="text" name='vigencia' defaultValue={parametros.vigencia} className="w-16 p-2 bg-slate-50 border border-slate-100 rounded text-center font-black text-xs" />
                      </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Seguridad de Documento</h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 cursor-pointer">
                        <input type="checkbox" name='qr_dinamico' checked={parametros.qr_dinamico} onChange={(e) => setParametros({...parametros, qr_dinamico: e.target.checked})} className="accent-[#C2964D]" />
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Habilitar Código QR Dinámico</span>
                      </label>
                      <label className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 cursor-pointer">
                        <input type="checkbox" name='firma_digital' checked={parametros.firma_digital} onChange={(e) => setParametros({...parametros, firma_digital: e.target.checked})} className="accent-[#C2964D]" />
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Firma Digital de Consultor</span>
                      </label>
                      <label className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 cursor-pointer">
                        <input type="checkbox" name='marca_agua' checked={parametros.marca_agua} onChange={(e) => setParametros({...parametros, marca_agua: e.target.checked})} className="accent-[#C2964D]" />
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Marca de Agua de Fondo</span>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t border-slate-200 flex justify-center">
                  <button type='submit' className="px-10 py-4 bg-[#741121] text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:text-[#C2964D] transition-all">
                    Actualizar Estructura de Pasaporte
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth relative">
        <AnimatePresence>
            {isUserModalOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-100 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6">
                <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                  <div className="p-8 border-b border-slate-100 flex justify-between items-center shrink-0">
                    <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Crear Nuevo Registro</h3>
                    <button onClick={() => setIsUserModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-black">X</button>
                  </div>
                  
                  <div className="p-8 overflow-y-auto max-h-[65vh] space-y-8 bg-white no-scrollbar">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre de Usuario</label>
                        <input type="text" value={nuevoUsuario.nombre_usuario} onChange={(e) => setNuevoUsuario({...nuevoUsuario, nombre_usuario: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rol del Sistema</label>
                        <select value={nuevoUsuario.rol_id} onChange={(e) => setNuevoUsuario({...nuevoUsuario, rol_id: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm">
                          {roles.map(r => (
                            <option key={r.id} value={r.id}>{r.nombre_rol}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Correo Electrónico</label>
                        <input type="email" value={nuevoUsuario.correo_electronico} onChange={(e) => setNuevoUsuario({...nuevoUsuario, correo_electronico: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estado Inicial</label>
                        <select value={nuevoUsuario.estado} onChange={(e) => setNuevoUsuario({...nuevoUsuario, estado: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm">
                          <option value={'Activo'}>Activo</option>
                          <option value={'Pendiente'}>Pendiente</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sector / Categoría</label>
                        <input type="text" value={nuevoUsuario.sector} onChange={(e) => setNuevoUsuario({...nuevoUsuario, sector: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm" placeholder="Transporte / SST" />
                      </div>
                      <div className="md:col-span-2 space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descripción / Comentarios</label>
                        <textarea value={nuevoUsuario.descripcion} onChange={(e) => setNuevoUsuario({...nuevoUsuario, descripcion: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm h-24"></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-50 flex justify-end gap-4 shrink-0 border-t border-slate-100">
                    <button onClick={() => setIsUserModalOpen(false)} className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-slate-400">Cancelar</button>
                    <button onClick={CrearUsuariosModal} className="px-10 py-3 bg-[#741121] text-white text-[11px] font-black uppercase tracking-widest rounded-xl shadow-xl shadow-[#74112277]">Guardar Registro</button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isCriterionModalOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-100 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6">
                <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                  <div className="p-8 border-b border-slate-100 flex justify-between items-center shrink-0 bg-[#741121] text-white">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight">Nuevo Criterio de Evaluación</h3>
                      <p className="text-[10px] font-bold text-[#C2964D] uppercase tracking-widest mt-1">Configuración de Parámetros MOSOQ</p>
                    </div>
                    <button onClick={() => setIsCriterionModalOpen(false)} className="text-white/40 hover:text-white font-black">X</button>
                  </div>
                  
                  <div className="p-8 space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Título del Criterio</label>
                        <input type="text" value={nuevoCriterio.titulo} onChange={(e) => setNuevoCriterio({...nuevoCriterio, titulo: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm font-bold" placeholder="Ej: Protocolo de Respuesta ante FEN" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Categoría Padre</label>
                          <select value={nuevoCriterio.categoria_id} onChange={(e) => setNuevoCriterio({...nuevoCriterio, categoria_id: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm">
                            {categorias_pesos.map(c => (
                              <option key={c.id} value={c.id}>{c.nombre}</option>
                            ))}
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Peso Relativo (%)</label>
                          <input type="number" value={nuevoCriterio.peso_porcentaje_relativo} onChange={(e) => setNuevoCriterio({...nuevoCriterio, peso_porcentaje_relativo: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm font-black" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Descripción / Guía de Evaluación</label>
                        <textarea value={nuevoCriterio.descripcion} onChange={(e) => setNuevoCriterio({...nuevoCriterio, descripcion: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-sky-500 text-sm h-24 no-scrollbar" placeholder="Describa qué se evalúa y qué evidencias son necesarias..."></textarea>
                      </div>

                      <div className="p-4 bg-[#7411221b] border border-sky-100 rounded-xl flex gap-3">
                        <AlertCircle className="text-[#C2964D] shrink-0" size={18} />
                        <p className="text-[10px] text-[#C2964D] leading-relaxed font-medium transition-all">
                          Este criterio afectará directamente al score de las empresas en la próxima re-evaluación automática.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-50 flex justify-end gap-4 shrink-0 border-t border-slate-100">
                    <button onClick={() => setIsCriterionModalOpen(false)} className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-slate-400">Cancelar</button>
                    <button onClick={CrearCriteriosModal} className="px-10 py-3 bg-[#741121] text-white text-[11px] font-black uppercase tracking-widest rounded-xl shadow-xl shadow-[#7411226f] transition-all">Crear Criterio</button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isAllyModalOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-100 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6">
                <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col font-sans">
                  <div className="p-8 border-b border-slate-100 flex justify-between items-center shrink-0 bg-emerald-600 text-white">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight">Registrar Nuevo Aliado</h3>
                      <p className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest mt-1">Ecosistema de Certificación MOSOQ</p>
                    </div>
                    <button onClick={() => setIsAllyModalOpen(false)} className="text-white/40 hover:text-white font-black">X</button>
                  </div>
                  
                  <div className="p-8 space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre de la Institución / Empresa</label>
                        <input type="text" value={nuevoAliado.nombre} onChange={(e) => setNuevoAliado({...nuevoAliado, nombre: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-emerald-500 text-sm font-bold" placeholder="Ej: Cámara de Comercio de Piura" />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alcance</label>
                        <input type="text" value={nuevoAliado.alcance} onChange={(e) => setNuevoAliado({...nuevoAliado, alcance: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-emerald-500 text-sm font-bold" />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Logo del Aliado (URL)</label>
                        <input type="text" value={nuevoAliado.logo_url} onChange={(e) => setNuevoAliado({...nuevoAliado, logo_url: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-emerald-500 text-sm" placeholder="https://..." />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Persona de Contacto</label>
                        <input type="text" value={nuevoAliado.persona_contacto} onChange={(e) => setNuevoAliado({...nuevoAliado, persona_contacto: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-emerald-500 text-sm" />
                      </div>

                      <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex gap-3">
                        <ShieldCheck className="text-emerald-500 shrink-0" size={18} />
                        <p className="text-[10px] text-emerald-700 leading-relaxed font-medium">
                          Los aliados registrados pueden validar evidencias y emitir sellos de confianza dentro de su competencia técnica asignada.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-50 flex justify-end gap-4 shrink-0 border-t border-slate-100">
                    <button onClick={() => setIsAllyModalOpen(false)} className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-slate-400">Cancelar</button>
                    <button onClick={CrearAliadosModal} className="px-10 py-3 bg-emerald-500 text-white text-[11px] font-black uppercase tracking-widest rounded-xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-600 transition-all">Registrar Aliado</button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
      </div>
    </div>
  )
}

export default PanelConfigAdmin