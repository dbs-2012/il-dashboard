import { Box, Activity, Cpu, Layers, TrendingUp, Sparkles } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, darkGradient, darkIconColor, lightIconColor, lightGradient }) => (
    <div className="relative group">
        {/* Hover glow effect - DARK MODE ONLY */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl dark:block hidden"
            style={{ background: darkGradient }}></div>

        <div className="relative theme-card backdrop-blur-md p-6 rounded-2xl border theme-border hover:border-slate-600 dark:hover:border-slate-600 light:hover:border-purple-300 transition-all duration-200 glow-box group-hover:shadow-xl dark:group-hover:shadow-2xl light:group-hover:shadow-2xl light:group-hover:shadow-purple-200/50">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium theme-text-secondary mb-2">{title}</p>
                    <h3 className="text-3xl font-bold theme-text-primary mb-1">{value}</h3>
                    <p className="text-xs theme-text-secondary flex items-center gap-1">
                        <TrendingUp size={12} className="text-emerald-400 dark:text-emerald-400 light:text-teal-500" />
                        {subtext}
                    </p>
                </div>
                <div className={`p-3 rounded-2xl ${darkIconColor} dark:${darkIconColor} light:${lightIconColor} shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                    <Icon size={24} className="text-white" />
                </div>
            </div>
        </div>
    </div>
);

const ECS = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold theme-text-primary mb-2 glow-text flex items-center gap-3">
                        <Sparkles className="text-pink-400 dark:text-aws-orange light:text-pink-400" size={28} />
                        ECS Clusters
                    </h1>
                    <p className="theme-text-secondary">Manage your container orchestration services</p>
                </div>
                <button className="px-6 py-2.5 bg-gradient-to-r from-aws-orange to-orange-600 dark:from-aws-orange dark:to-orange-600 light:from-pink-400 light:via-purple-400 light:to-blue-400 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-aws-orange/30 dark:hover:shadow-aws-orange/30 light:hover:shadow-purple-300/50 transition-all duration-200 hover:scale-105">
                    Create Cluster
                </button>
            </div>

            {/* KPI Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Active Clusters"
                    value="3"
                    subtext="All systems operational"
                    icon={Layers}
                    darkIconColor="bg-gradient-to-br from-aws-orange to-orange-600"
                    lightIconColor="bg-gradient-to-br from-pink-400 to-rose-400"
                    darkGradient="linear-gradient(135deg, #FF9900 0%, #FF6B00 100%)"
                    lightGradient="linear-gradient(135deg, #F472B6 0%, #FB7185 100%)"
                />
                <StatCard
                    title="Running Tasks"
                    value="124"
                    subtext="+12 from yesterday"
                    icon={Box}
                    darkIconColor="bg-gradient-to-br from-aws-blue to-blue-600"
                    lightIconColor="bg-gradient-to-br from-purple-400 to-indigo-400"
                    darkGradient="linear-gradient(135deg, #527FFF 0%, #2563EB 100%)"
                    lightGradient="linear-gradient(135deg, #C084FC 0%, #818CF8 100%)"
                />
                <StatCard
                    title="CPU Utilization"
                    value="45%"
                    subtext="Average across clusters"
                    icon={Cpu}
                    darkIconColor="bg-gradient-to-br from-emerald-500 to-teal-600"
                    lightIconColor="bg-gradient-to-br from-teal-400 to-cyan-400"
                    darkGradient="linear-gradient(135deg, #10B981 0%, #0D9488 100%)"
                    lightGradient="linear-gradient(135deg, #2DD4BF 0%, #22D3EE 100%)"
                />
                <StatCard
                    title="Pending Tasks"
                    value="2"
                    subtext="Waiting for resources"
                    icon={Activity}
                    darkIconColor="bg-gradient-to-br from-amber-500 to-orange-500"
                    lightIconColor="bg-gradient-to-br from-amber-400 to-yellow-400"
                    darkGradient="linear-gradient(135deg, #F59E0B 0%, #F97316 100%)"
                    lightGradient="linear-gradient(135deg, #FBBF24 0%, #FDE047 100%)"
                />
            </div>

            {/* Cluster List */}
            <div className="theme-card backdrop-blur-md rounded-2xl border theme-border overflow-hidden dark:shadow-2xl light:shadow-xl light:shadow-purple-100/50">
                <div className="px-6 py-4 border-b theme-border flex justify-between items-center bg-slate-900/70 dark:bg-slate-900/70 light:bg-white/60">
                    <h3 className="font-semibold theme-text-primary text-lg">Production Clusters</h3>
                    <button className="text-sm text-aws-blue dark:text-aws-blue light:text-purple-500 hover:text-blue-400 dark:hover:text-blue-400 light:hover:text-pink-500 font-medium transition-colors flex items-center gap-2">
                        View All
                        <TrendingUp size={14} />
                    </button>
                </div>
                <div className="p-6 light-section-bg">
                    <div className="grid grid-cols-1 gap-4">
                        {['production-api-v1', 'worker-queue-primary', 'internal-tools'].map((cluster, idx) => {
                            const colors = [
                                { icon: 'light:from-pink-100 light:to-rose-50', border: 'light:border-pink-200', text: 'light:text-pink-500' },
                                { icon: 'light:from-purple-100 light:to-indigo-50', border: 'light:border-purple-200', text: 'light:text-purple-500' },
                                { icon: 'light:from-blue-100 light:to-cyan-50', border: 'light:border-blue-200', text: 'light:text-blue-500' }
                            ];
                            const color = colors[idx];

                            return (
                                <div
                                    key={idx}
                                    className="relative group cursor-pointer"
                                >
                                    {/* Hover background effect - DARK MODE ONLY */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-aws-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl dark:block hidden"></div>

                                    <div className="relative flex items-center justify-between p-5 bg-slate-800/30 dark:bg-slate-800/30 light:bg-white rounded-xl border theme-border group-hover:border-aws-blue/50 dark:group-hover:border-aws-blue/50 light:group-hover:border-purple-300 transition-all duration-200 light:hover:shadow-lg light:hover:shadow-purple-100/50">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 dark:from-blue-500/20 ${color.icon} to-aws-blue/20 dark:to-aws-blue/20 border border-aws-blue/30 dark:border-aws-blue/30 ${color.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                                                <Box size={22} className={`text-aws-blue dark:text-aws-blue ${color.text}`} />
                                            </div>
                                            <div>
                                                <h4 className={`font-semibold theme-text-primary group-hover:text-aws-blue dark:group-hover:text-aws-blue light:group-hover:${color.text} transition-colors mb-1`}>
                                                    {cluster}
                                                </h4>
                                                <p className="text-xs theme-text-secondary flex items-center gap-2">
                                                    <span className="px-2 py-0.5 bg-slate-700/50 dark:bg-slate-700/50 light:bg-purple-100 rounded-md text-xs">us-east-1</span>
                                                    <span>•</span>
                                                    <span>Fargate</span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-center">
                                                <p className="text-xs theme-text-secondary mb-1">Services</p>
                                                <p className="text-lg font-bold theme-text-primary">8</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-xs theme-text-secondary mb-1">Tasks</p>
                                                <p className="text-lg font-bold theme-text-primary">{24 + idx * 8}</p>
                                            </div>
                                            <div className="text-center">
                                                <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/10 dark:bg-emerald-500/10 light:bg-teal-100 text-emerald-400 dark:text-emerald-400 light:text-teal-600 border border-emerald-500/20 dark:border-emerald-500/20 light:border-teal-200">
                                                    Active
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ECS;
