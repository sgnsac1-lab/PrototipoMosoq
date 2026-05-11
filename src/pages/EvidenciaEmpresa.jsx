import { useState } from 'react'
import { Files, Plus, Search, FileCheck, Download } from 'lucide-react'

const EvidenciaEmpresa = () => {
    const [selectedCat, setSelectedCat] = useState('SST')

  return (
    <div id="module-evidence" className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Depósito de Evidencia</h3>
        <div className="space-y-1 flex-1">
          {['Legales', 'SST', 'Ambiente', 'Operaciones', 'Trabajadores'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCat(cat)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                selectedCat === cat ? 'bg-[#74112243] text-[#C2964D] border border-sky-100' : 'text-slate-500 hover:bg-[#74112243] border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Files size={16} />
                <span className="text-[11px] font-bold uppercase tracking-tight">{cat}</span>
              </div>
              <span className="text-[9px] font-black bg-white px-1.5 py-0.5 rounded border border-slate-100">12</span>
            </button>
          ))}
        </div>
        <button className="w-full py-2.5 bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
          <Plus size={14} /> Nueva Categoría
        </button>
      </div>

      <div className="lg:col-span-3 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
            <input type="text" placeholder="Buscar en esta categoría..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:border-sky-500 text-sm" />
          </div>
          <button className="px-8 py-2.5 bg-[#741121] text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-[#74112266]  transition-all flex items-center gap-2">
            <Plus size={16} /> Subir Evidencia
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="px-6 py-4">Documento / Tipo</th>
                <th className="px-6 py-4">Vencimiento</th>
                <th className="px-6 py-4">Validación</th>
                <th className="px-6 py-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { name: 'Matriz_IPERC_Planta.pdf', type: 'SST', expiry: '30 DIC 2026', status: 'Verificado', color: 'sky' },
                { name: 'Plan_Contingencia_FEN.docx', type: 'Ops', expiry: '15 MAY 2024', status: 'Vencido', color: 'red' },
                { name: 'Certificado_ISO_9001.jpg', type: 'Calidad', expiry: 'Indeterminado', status: 'Revision', color: 'amber' },
              ].map((doc, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-all text-xs font-bold text-slate-600 group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-[#C2964D] transition-colors">
                        <FileCheck size={20} />
                      </div>
                      <div>
                        <p>{doc.name}</p>
                        <p className="text-[9px] text-slate-400 uppercase tracking-tighter mt-0.5">{doc.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-5 ${doc.color === 'red' ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>{doc.expiry}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest ${
                      doc.color === 'sky' ? 'bg-sky-50 text-sky-600' : doc.color === 'red' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-slate-300 hover:text-[#C2964D] transition-all">
                      <Download size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex justify-center">
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Toda evidencia debe vincularse a una categoría del diagnóstico</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EvidenciaEmpresa