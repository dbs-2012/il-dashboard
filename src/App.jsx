import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/layout/Layout';
import ECS from './pages/ECS';
import { Sparkles } from 'lucide-react';

// Placeholder Components with pastel theme
const EC2 = () => (
  <div className="p-6 theme-card backdrop-blur-md rounded-2xl border theme-border">
    <h1 className="text-3xl font-bold theme-text-primary mb-3 glow-text">EC2 Instances</h1>
    <p className="theme-text-secondary">Virtual Cloud Servers - Coming Soon</p>
  </div>
);

const EKS = () => (
  <div className="p-6 theme-card backdrop-blur-md rounded-2xl border theme-border">
    <h1 className="text-3xl font-bold theme-text-primary mb-3 glow-text">EKS Clusters</h1>
    <p className="theme-text-secondary">Managed Kubernetes - Coming Soon</p>
  </div>
);

const RDS = () => (
  <div className="p-6 theme-card backdrop-blur-md rounded-2xl border theme-border">
    <h1 className="text-3xl font-bold theme-text-primary mb-3 glow-text">RDS Databases</h1>
    <p className="theme-text-secondary">Managed Relational Databases - Coming Soon</p>
  </div>
);

const EBS = () => (
  <div className="p-6 theme-card backdrop-blur-md rounded-2xl border theme-border">
    <h1 className="text-3xl font-bold theme-text-primary mb-3 glow-text">EBS Volumes</h1>
    <p className="theme-text-secondary">Block Storage - Coming Soon</p>
  </div>
);

const Settings = () => (
  <div className="p-6 theme-card backdrop-blur-md rounded-2xl border theme-border">
    <h1 className="text-3xl font-bold theme-text-primary mb-3">Settings</h1>
    <p className="theme-text-secondary">Configure your preferences</p>
  </div>
);

const Home = () => (
  <div className="space-y-6">
    <div className="p-8 bg-gradient-to-br from-slate-900/90 to-slate-800/50 dark:from-slate-900/90 dark:to-slate-800/50 light:from-white/90 light:to-purple-50/80 backdrop-blur-md rounded-2xl border theme-border shadow-2xl dark:shadow-2xl light:shadow-xl light:shadow-purple-100/50">
      <h1 className="text-4xl font-bold theme-text-primary mb-4 glow-text flex items-center gap-3">
        <Sparkles className="text-aws-orange dark:text-aws-orange light:text-pink-400" size={32} />
        Welcome to AWS Manager
      </h1>
      <p className="theme-text-primary text-lg mb-6">Your centralized dashboard for managing AWS resources</p>
      <div className="flex gap-4 flex-wrap">
        <div className="px-4 py-3 bg-aws-orange/10 dark:bg-aws-orange/10 light:bg-gradient-to-br light:from-pink-100 light:to-rose-50 border border-aws-orange/30 dark:border-aws-orange/30 light:border-pink-200 rounded-xl hover:scale-105 transition-transform duration-200">
          <p className="text-xs theme-text-secondary mb-1">Total Resources</p>
          <p className="text-2xl font-bold text-aws-orange dark:text-aws-orange light:text-pink-500">247</p>
        </div>
        <div className="px-4 py-3 bg-aws-blue/10 dark:bg-aws-blue/10 light:bg-gradient-to-br light:from-purple-100 light:to-indigo-50 border border-aws-blue/30 dark:border-aws-blue/30 light:border-purple-200 rounded-xl hover:scale-105 transition-transform duration-200">
          <p className="text-xs theme-text-secondary mb-1">Active Services</p>
          <p className="text-2xl font-bold text-aws-blue dark:text-aws-blue light:text-purple-500">5</p>
        </div>
        <div className="px-4 py-3 bg-emerald-500/10 dark:bg-emerald-500/10 light:bg-gradient-to-br light:from-teal-100 light:to-cyan-50 border border-emerald-500/30 dark:border-emerald-500/30 light:border-teal-200 rounded-xl hover:scale-105 transition-transform duration-200">
          <p className="text-xs theme-text-secondary mb-1">Health Status</p>
          <p className="text-2xl font-bold text-emerald-400 dark:text-emerald-400 light:text-teal-500">100%</p>
        </div>
      </div>
    </div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="ec2" element={<EC2 />} />
            <Route path="ecs" element={<ECS />} />
            <Route path="eks" element={<EKS />} />
            <Route path="rds" element={<RDS />} />
            <Route path="ebs" element={<EBS />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
