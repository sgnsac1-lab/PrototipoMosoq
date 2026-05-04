import {Outlet} from 'react-router-dom'
import Layout from '../../shared/layout/PageLayout'

const NavBarOutlet = () => {
  return (
    <Layout>
        <Outlet/>
    </Layout>
  )
}

export default NavBarOutlet