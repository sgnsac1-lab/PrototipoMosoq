import {supabase} from '../../lib/supabase/supabase'

const supabaseApis = () => {

    const ListarCategorias_peso = async() => {
        try {
            const response = await supabase.from('categorias_peso').select('*')
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const Listar_roles = async() => {
        try {
            const response = await supabase.from('roles').select('*')
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const EditarCategorias_peso = async(id, nuevoPeso) => {
        try {
            const response = await supabase.from('categorias_peso').update({ peso_porcentaje: nuevoPeso }).eq('id', id).select()
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const ListarCriterios = async() => {
        try {
            const response = await supabase.from('criterios').select(`*,categorias_peso (
                nombre,
                peso_porcentaje
                )`)
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const CrearCriterios = async(nuevoObjeto) => {
        try {
            const response = await supabase.from('criterios').insert([nuevoObjeto]).select()
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const ListarAliadosCertificadores = async() => {
        try {
            const response = await supabase.from('aliados_certificadores').select(`*`)
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const CrearAliadosCertificadores = async(nuevoObjeto) => {
        try {
            const response = await supabase.from('aliados_certificadores').insert([nuevoObjeto]).select()
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const TraerParametrosPasaporte = async() => {
        try {
            const response = await supabase.from('parametros_pasaporte').select(`*`).limit(1).single()
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const EditarParametrosPasaporte = async(id, objeto) => {
        try {
            const response = await supabase.from('parametros_pasaporte').update(objeto).eq('id', id).select()
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const CrearUsuarios = async(objeto) => {
        try {
            const response = await supabase.from('usuarios').insert([objeto]).select()
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const ListarUsuarios = async() => {
        try {
            const response = await supabase.from('usuarios').select(`*,roles (
                nombre_rol
                )`)
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const loginUsuario = async (email, password) => {
        try {
            // 1. Intentar el login en Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
            });

            if (authError) throw authError; // Si la clave está mal o el usuario no existe

            // 2. Si el login fue exitoso, buscamos su perfil en nuestra tabla 'usuarios'
            const { data: perfil, error: dbError } = await supabase
            .from('usuarios')
            .select('*, roles(nombre_rol)') // Traemos el rol de una vez
            .eq('correo_electronico', email)
            .single()

            if (dbError) throw dbError

            // 3. Guardar la info importante en LocalStorage para usarla en el resto de la app
            const sessionData = {
            id: perfil.id,
            nombre: perfil.nombre_usuario,
            rol: perfil.roles.nombre_rol,
            sector: perfil.sector,
            email: perfil.correo_electronico
            };

            localStorage.setItem('mosoq_user', JSON.stringify(sessionData))

            return { success: true, user: sessionData }

        } catch (error) {
            console.error("Error en el login:", error.message)
            return { success: false, message: error.message }
        }
    }

    const Listar_empresas = async() => {
        try {
            const response = await supabase.from('empresas').select(`*,sector_economico (
                nombre
                )`)
            return response.data
        } catch (error) {
            throw error.response
        }
    }

    const Crear_empresa = async(objeto) => {
        try {
            const response = await supabase.from('empresas').insert([objeto]).select()
            return response.data
        } catch (error) {
            throw error.response
        }
    }


    return{
        ListarCategorias_peso, EditarCategorias_peso , ListarCriterios, ListarAliadosCertificadores, TraerParametrosPasaporte,
        CrearCriterios, CrearAliadosCertificadores, EditarParametrosPasaporte, CrearUsuarios, Listar_roles, ListarUsuarios,
        loginUsuario, Listar_empresas, Crear_empresa

    }
    
}

export default supabaseApis