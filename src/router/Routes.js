import {lazy} from 'react'

export const Elements = {
    Login: lazy(()=> import('../pages/Login')),
    DashboardAdmin: lazy(()=> import('../pages/DashboardAdmin')),
    EmpresasRegistradas: lazy(()=> import('../pages/EmpresasRegistradas')),
    PanelConfigAdmin: lazy(()=> import('../pages/PanelConfigAdmin')),
    RegistroEmpresa: lazy(()=> import('../pages/RegistroEmpresa')),
    DiagnosticoEmpresa: lazy(()=> import('../pages/DiagnosticoEmpresa')),
    EvidenciaEmpresa: lazy(()=> import('../pages/EvidenciaEmpresa')),
    ScoreEmpresa: lazy(()=> import('../pages/ScoreEmpresa')),
    Reportes_BrechasEmpresa: lazy(()=> import('../pages/Reportes_BrechasEmpresa')),
    ControlOperativoEmpresa: lazy(()=> import('../pages/ControlOperativoEmpresa')),
    PasaporteDigitalEmpresa: lazy(()=> import('../pages/PasaporteDigitalEmpresa')),

}

export const Paths = {
    Login: '/',
    DashboardAdmin: '/dashboard-admin',
    EmpresasRegistradas: '/empresas-registradas',
    PanelConfigAdmin: '/panel-configuraciones',
    RegistroEmpresa: '/registro-empresa',
    DiagnosticoEmpresa: '/diagnostico-empresa',
    EvidenciaEmpresa: '/evidencia-empresa',
    ScoreEmpresa: '/score-empresa',
    Reportes_BrechasEmpresa: '/reporte-brechas-empresa',
    ControlOperativoEmpresa: '/control-operativo-empresa',
    PasaporteDigitalEmpresa: '/pasaporteDigital-empresa',
}