import { Bell, Search, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="h-16 glass theme-border border-b flex items-center justify-between px-8 sticky top-0 z-10">
            {/* Search / Title Area */}
            <div className="flex items-center gap-6">
                <h2 className="text-xl font-semibold theme-text-primary tracking-wide">Overview</h2>
                <div className="relative flex items-center group">
                    <Search size={18} className="absolute left-3 theme-text-secondary group-focus-within:text-aws-blue dark:group-focus-within:text-aws-blue light:group-focus-within:text-pink-400 transition-colors z-10" />
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className="pl-10 pr-4 py-2.5 rounded-xl border theme-border bg-slate-900/50 dark:bg-slate-900/50 light:bg-purple-50/80 focus:bg-slate-900 dark:focus:bg-slate-900 light:focus:bg-white focus:border-aws-blue dark:focus:border-aws-blue light:focus:border-purple-300 focus:ring-2 focus:ring-aws-blue/30 dark:focus:ring-aws-blue/30 light:focus:ring-purple-200 outline-none w-72 text-sm theme-text-primary placeholder-slate-500 dark:placeholder-slate-500 light:placeholder-slate-400 transition-all"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-5">
                {/* Theme Toggle */}
                <motion.button
                    onClick={toggleTheme}
                    className="relative p-2.5 rounded-xl hover:bg-slate-800/50 dark:hover:bg-slate-800/50 light:hover:bg-purple-100/60 transition-all group overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <motion.div
                        initial={false}
                        animate={{ rotate: theme === 'dark' ? 0 : 180, opacity: theme === 'dark' ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <Moon size={20} className="text-aws-blue" />
                    </motion.div>
                    <motion.div
                        initial={false}
                        animate={{ rotate: theme === 'light' ? 0 : -180, opacity: theme === 'light' ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center justify-center"
                    >
                        <Sun size={20} className="text-amber-400" />
                    </motion.div>
                </motion.button>

                {/* Notification Bell */}
                <button className="relative p-2.5 rounded-xl hover:bg-slate-800/50 dark:hover:bg-slate-800/50 light:hover:bg-purple-100/60 transition-all group">
                    <Bell size={20} className="theme-text-secondary group-hover:text-aws-orange dark:group-hover:text-aws-orange light:group-hover:text-pink-400 transition-colors" />
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-gradient-to-br from-red-500 to-orange-500 dark:from-red-500 dark:to-orange-500 light:from-pink-400 light:to-rose-400 border-2 border-slate-900 dark:border-slate-900 light:border-white shadow-lg animate-pulse"></span>
                </button>

                {/* User Avatar */}
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-aws-orange to-aws-blue dark:from-aws-orange dark:to-aws-blue light:from-pink-400 light:via-purple-400 light:to-blue-400 flex items-center justify-center font-bold text-xs text-white shadow-lg cursor-pointer hover:scale-110 transition-transform">
                    JD
                </div>
            </div>
        </header>
    );
};

export default Navbar;
