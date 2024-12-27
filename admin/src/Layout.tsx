// Layout.js
import { Outlet } from 'react-router-dom';
import Login from './pages/giris_yap/Login';
import Nav from './components/Nav';


const Layout = () => {
    const user = window.localStorage.getItem("user")
    return (
        <div>
            {user ?
                <div className='tw-grid tw-grid-cols-[auto_1fr]'>
                    <Nav />
                    <div className='tw-p-10'>
                        <Outlet />
                    </div>
                </div>
                : <Login />}
        </div>
    );
};

export default Layout;