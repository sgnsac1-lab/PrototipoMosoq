import {Route, Routes} from 'react-router-dom'
import {Elements,Paths} from './Routes'
import NavOutlet from './Outlets/NavBarOutlet'

const AppRoutes = () => {
  return (
    <Routes>
        <Route path={Paths.Login} element={<Elements.Login/>}/>

        <Route element={<NavOutlet />} >
          <Route path={Paths.DashboardAdmin} element={<Elements.DashboardAdmin/>}/>
          <Route path={Paths.EmpresasRegistradas} element={<Elements.EmpresasRegistradas/>}/>
          <Route path={Paths.PanelConfigAdmin} element={<Elements.PanelConfigAdmin/>}/>
          <Route path={Paths.RegistroEmpresa} element={<Elements.RegistroEmpresa/>}/>
          <Route path={Paths.DiagnosticoEmpresa} element={<Elements.DiagnosticoEmpresa/>}/>
          <Route path={Paths.EvidenciaEmpresa} element={<Elements.EvidenciaEmpresa/>}/>
          <Route path={Paths.ScoreEmpresa} element={<Elements.ScoreEmpresa/>}/>
          <Route path={Paths.Reportes_BrechasEmpresa} element={<Elements.Reportes_BrechasEmpresa/>}/>
          <Route path={Paths.ControlOperativoEmpresa} element={<Elements.ControlOperativoEmpresa/>}/>
          <Route path={Paths.PasaporteDigitalEmpresa} element={<Elements.PasaporteDigitalEmpresa/>}/>

        </Route>
    </Routes>
  )
}

export default AppRoutes