import { motion } from 'framer-motion';
import { Server, Box, Cloud, Database, HardDrive, ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const sidebarVariants = {
    expanded: { width: "16rem" },
    collapsed: { width: "5rem" }
};

const logoVariants = {
    expanded: { opacity: 1, display: "block" },
    collapsed: { opacity: 0, transitionEnd: { display: "none" } }
};

const navItems = [
    { icon: Server, label: 'EC2', path: '/ec2' },
    { icon: Box, label: 'ECS', path: '/ecs' },
    { icon: Cloud, label: 'EKS', path: '/eks' },
    { icon: Database, label: 'RDS', path: '/rds' },
    { icon: HardDrive, label: 'EBS', path: '/ebs' },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
    const location = useLocation();

    return (
        <motion.aside
            initial="expanded"
            animate={isCollapsed ? "collapsed" : "expanded"}
            variants={sidebarVariants}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass theme-border border-r flex flex-col h-screen sticky top-0 z-10 overflow-hidden"
        >
            {/* Header / Logo */}
            <div className="h-16 flex items-center justify-between px-5 theme-border border-b">
                <motion.div
                    variants={logoVariants}
                    transition={{ duration: 0.2 }}
                    className="font-bold text-xl theme-accent whitespace-nowrap flex items-center gap-2"
                >
                    <Cloud className="text-aws-blue dark:text-aws-blue light:text-purple-400" size={24} />
                    <span className="glow-text">AWS</span>
                </motion.div>

                <button
                    onClick={toggleSidebar}
                    className="theme-text-secondary hover:theme-accent transition-all flex items-center justify-center p-1.5 rounded-lg hover:bg-slate-800/50 dark:hover:bg-slate-800/50 light:hover:bg-purple-100/60"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-5 overflow-y-auto">
                <ul className="space-y-2 px-3">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;

                        return (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={`
                    flex items-center px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden
                    ${isActive
                                            ? "bg-gradient-to-r from-aws-orange/20 dark:from-aws-orange/20 light:from-purple-100 light:to-pink-50 theme-accent glow-box font-medium"
                                            : "theme-text-secondary hover:bg-slate-800/50 dark:hover:bg-slate-800/50 light:hover:bg-gradient-to-r light:hover:from-purple-50 light:hover:to-pink-50 hover:text-white dark:hover:text-white light:hover:text-pink-500"
                                        }
                  `}
                                >
                                    {/* Active indicator */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeIndicator"
                                            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-aws-orange dark:from-aws-orange light:from-pink-400 via-aws-orange dark:via-aws-orange light:via-purple-400 to-transparent rounded-r-full"
                                        />
                                    )}

                                    <item.icon size={22} className={`min-w-[22px] ${isActive ? 'theme-accent' : 'text-slate-400 dark:text-slate-400 light:text-slate-600 group-hover:text-aws-blue dark:group-hover:text-aws-blue light:group-hover:text-purple-500'} transition-colors`} />

                                    <motion.span
                                        variants={{
                                            expanded: { opacity: 1, marginLeft: "12px", display: "block" },
                                            collapsed: { opacity: 0, width: 0, display: "none" }
                                        }}
                                        transition={{ duration: 0.2 }}
                                        className="whitespace-nowrap tracking-wide"
                                    >
                                        {item.label}
                                    </motion.span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer */}
            <div className="p-5 theme-border border-t bg-slate-900/30 dark:bg-slate-900/30 light:bg-gradient-to-br light:from-purple-50/50 light:to-pink-50/50">
                <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aws-orange to-aws-blue dark:from-aws-orange dark:to-aws-blue light:from-pink-400 light:via-purple-400 light:to-blue-400 flex items-center justify-center font-bold text-sm text-white shadow-lg">
                        JD
                    </div>
                    <motion.div
                        variants={{
                            expanded: { opacity: 1, marginLeft: "12px", display: "block" },
                            collapsed: { opacity: 0, width: 0, display: "none" }
                        }}
                    >
                        <div className="text-sm font-semibold theme-text-primary">John Doe</div>
                        <div className="text-xs theme-text-secondary">DevOps Engineer</div>
                    </motion.div>
                </div>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
