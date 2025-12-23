import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    return (
        <div className="flex min-h-screen">
            <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

            <main className="flex-1 flex flex-col transition-all duration-300 ease-in-out">
                <Navbar />
                <div className="p-8 flex-1 overflow-y-auto w-full max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
