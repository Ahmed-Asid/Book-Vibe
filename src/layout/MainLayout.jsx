
import { Outlet } from 'react-router';
import Navbar from '../Components/Shared/navbar/Navbar';


const MainLayout = () => {
    return (
        <div className='w-[85%] mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default MainLayout;