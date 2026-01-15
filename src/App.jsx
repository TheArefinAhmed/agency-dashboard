import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Wallet, 
  MessageSquare, 
  Settings, 
  Bell, 
  Search, 
  Plus, 
  MoreVertical, 
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  Menu,
  X,
  Filter,
  ArrowUpDown,
  Mail,
  Phone,
  FileText,
  Download,
  PieChart,
  CreditCard,
  DollarSign,
  Send,
  Paperclip,
  Image as ImageIcon,
  Smile,
  Lock,
  LogOut,
  Globe,
  Smartphone
} from 'lucide-react';

// --- Mock Data ---

const STATS = [
  { label: 'Total Revenue', value: '$124,500', change: '+12.5%', trend: 'up', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Active Projects', value: '45', change: '+3', trend: 'up', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Pending Invoices', value: '$12,200', change: '-2.4%', trend: 'down', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-100' },
  { label: 'Team Availability', value: '82%', change: '+5.0%', trend: 'up', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
];

const PROJECTS = [
  { id: 1, name: 'Rebrand Campaign', client: 'Acme Corp', team: ['/api/placeholder/32/32', '/api/placeholder/32/32'], deadline: 'Oct 24, 2024', status: 'In Progress', budget: '$12,000', progress: 65 },
  { id: 2, name: 'Mobile App Design', client: 'TechFlow', team: ['/api/placeholder/32/32'], deadline: 'Nov 01, 2024', status: 'Review', budget: '$24,500', progress: 90 },
  { id: 3, name: 'SEO Audit', client: 'GreenLeaf', team: ['/api/placeholder/32/32', '/api/placeholder/32/32', '/api/placeholder/32/32'], deadline: 'Oct 15, 2024', status: 'Delayed', budget: '$5,000', progress: 40 },
  { id: 4, name: 'Q4 Marketing Strategy', client: 'Stark Ind', team: ['/api/placeholder/32/32'], deadline: 'Dec 10, 2024', status: 'Planning', budget: '$45,000', progress: 10 },
  { id: 5, name: 'Website Migration', client: 'Globex', team: ['/api/placeholder/32/32', '/api/placeholder/32/32'], deadline: 'Oct 30, 2024', status: 'In Progress', budget: '$18,000', progress: 75 },
  { id: 6, name: 'Social Media Assets', client: 'Omega', team: ['/api/placeholder/32/32'], deadline: 'Nov 12, 2024', status: 'Completed', budget: '$8,500', progress: 100 },
  { id: 7, name: 'Email Campaign', client: 'BlueSky', team: ['/api/placeholder/32/32'], deadline: 'Oct 28, 2024', status: 'Review', budget: '$3,200', progress: 85 },
];

const CLIENTS = [
  { id: 1, name: 'Acme Corp', industry: 'Retail', contact: 'John Doe', email: 'john@acme.com', phone: '+1 (555) 123-4567', projects: 3, revenue: '$55,000', status: 'Active' },
  { id: 2, name: 'TechFlow', industry: 'SaaS', contact: 'Sarah Smith', email: 'sarah@techflow.io', phone: '+1 (555) 987-6543', projects: 1, revenue: '$24,500', status: 'Active' },
  { id: 3, name: 'GreenLeaf', industry: 'Energy', contact: 'Mike Jones', email: 'mike@greenleaf.org', phone: '+1 (555) 456-7890', projects: 0, revenue: '$15,000', status: 'Inactive' },
  { id: 4, name: 'Stark Ind', industry: 'Defense', contact: 'Tony S.', email: 'tony@stark.com', phone: '+1 (555) 000-0000', projects: 5, revenue: '$150,000', status: 'Active' },
  { id: 5, name: 'Globex', industry: 'Logistics', contact: 'Hank S.', email: 'hank@globex.com', phone: '+1 (555) 111-2222', projects: 2, revenue: '$18,000', status: 'Active' },
  { id: 6, name: 'Omega', industry: 'Healthcare', contact: 'L. Ryder', email: 'l.ryder@omega.com', phone: '+1 (555) 333-4444', projects: 1, revenue: '$8,500', status: 'Active' },
  { id: 7, name: 'BlueSky', industry: 'Travel', contact: 'Walt W.', email: 'walt@bluesky.com', phone: '+1 (555) 555-6666', projects: 1, revenue: '$3,200', status: 'Onboarding' },
];

const INVOICES = [
  { id: 'INV-2024-001', client: 'Acme Corp', date: 'Oct 24, 2024', amount: '$4,500.00', status: 'Paid', items: 'Rebrand Phase 1' },
  { id: 'INV-2024-002', client: 'TechFlow', date: 'Oct 22, 2024', amount: '$12,250.00', status: 'Pending', items: 'UX/UI Design' },
  { id: 'INV-2024-003', client: 'GreenLeaf', date: 'Oct 15, 2024', amount: '$2,500.00', status: 'Overdue', items: 'SEO Retainer' },
  { id: 'INV-2024-004', client: 'Stark Ind', date: 'Oct 10, 2024', amount: '$45,000.00', status: 'Paid', items: 'Q4 Strategy' },
  { id: 'INV-2024-005', client: 'Globex', date: 'Oct 05, 2024', amount: '$9,000.00', status: 'Paid', items: 'Migration Deposit' },
];

const FINANCE_STATS = [
  { label: 'Total Revenue', value: '$245,000', change: '+18.2%', trend: 'up', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  { label: 'Total Expenses', value: '$98,400', change: '+5.1%', trend: 'down', icon: CreditCard, color: 'text-rose-600', bg: 'bg-rose-100' },
  { label: 'Net Profit', value: '$146,600', change: '+24.5%', trend: 'up', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-100' },
  { label: 'Outstanding', value: '$14,750', change: '-12.4%', trend: 'down', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-100' },
];

const EXPENSES_BREAKDOWN = [
  { category: 'Payroll & Benefits', amount: '$65,000', percentage: 65, color: 'bg-indigo-500' },
  { category: 'Software Subscriptions', amount: '$15,200', percentage: 15, color: 'bg-blue-400' },
  { category: 'Office & Operations', amount: '$10,500', percentage: 12, color: 'bg-amber-400' },
  { category: 'Marketing & Ads', amount: '$7,700', percentage: 8, color: 'bg-emerald-400' },
];

const RECENT_ACTIVITY = [
  { id: 1, user: 'Sarah M.', action: 'uploaded files to', target: 'Acme Rebrand', time: '2h ago', type: 'upload' },
  { id: 2, user: 'Mike T.', action: 'completed task', target: 'Wireframes', time: '4h ago', type: 'complete' },
  { id: 3, user: 'Anna L.', action: 'commented on', target: 'Logo Concepts', time: '5h ago', type: 'comment' },
  { id: 4, user: 'Client', action: 'approved', target: 'Phase 1', time: '1d ago', type: 'approval' },
];

const MESSAGES = [
  {
    id: 1,
    user: 'Sarah Smith',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    online: true,
    lastMessage: 'The new designs look great! When can we review?',
    time: '10:30 AM',
    unread: 2,
    role: 'Client - TechFlow',
    history: [
      { id: 1, sender: 'them', text: 'Hi Alex, how is the project coming along?', time: '10:00 AM' },
      { id: 2, sender: 'me', text: 'Hey Sarah! Making good progress. I will have a draft shortly.', time: '10:15 AM' },
      { id: 3, sender: 'them', text: 'The new designs look great! When can we review?', time: '10:30 AM' }
    ]
  },
  {
    id: 2,
    user: 'John Doe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    online: false,
    lastMessage: 'Invoice #001 has been paid.',
    time: 'Yesterday',
    unread: 0,
    role: 'Client - Acme Corp',
    history: [
      { id: 1, sender: 'me', text: 'Hi John, just sending over the invoice for Phase 1.', time: 'Yesterday 9:00 AM' },
      { id: 2, sender: 'them', text: 'Thanks Alex. Invoice #001 has been paid.', time: 'Yesterday 2:00 PM' }
    ]
  },
  {
    id: 3,
    user: 'Mike Jones',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    online: true,
    lastMessage: 'Can we reschedule our call?',
    time: 'Yesterday',
    unread: 1,
    role: 'Client - GreenLeaf',
    history: [
      { id: 1, sender: 'them', text: 'Can we reschedule our call?', time: 'Yesterday 4:00 PM' }
    ]
  },
  {
    id: 4,
    user: 'Internal Team',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Team',
    online: true,
    lastMessage: 'Don\'t forget the meeting at 3pm',
    time: 'Tue',
    unread: 0,
    role: 'General Channel',
    history: [
      { id: 1, sender: 'them', text: 'Don\'t forget the meeting at 3pm', time: 'Tue' }
    ]
  },
];

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed }) => (
  <button 
    onClick={onClick}
    className={`
      flex items-center w-full p-3 mb-1 rounded-xl transition-all duration-200 group
      ${active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}
    `}
  >
    <Icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : 'mr-3'} ${active ? 'text-white' : 'text-slate-500 group-hover:text-slate-900'}`} />
    {!collapsed && <span className="font-medium text-sm">{label}</span>}
  </button>
);

const StatusBadge = ({ status }) => {
  const styles = {
    // Projects
    'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
    'Review': 'bg-purple-100 text-purple-700 border-purple-200',
    'Delayed': 'bg-red-100 text-red-700 border-red-200',
    'Planning': 'bg-slate-100 text-slate-700 border-slate-200',
    'Completed': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    // Clients
    'Active': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Inactive': 'bg-slate-100 text-slate-600 border-slate-200',
    'Onboarding': 'bg-blue-100 text-blue-700 border-blue-200',
    // Invoices
    'Paid': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Pending': 'bg-amber-100 text-amber-700 border-amber-200',
    'Overdue': 'bg-rose-100 text-rose-700 border-rose-200',
  };
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status] || styles['Planning']}`}>
      {status}
    </span>
  );
};

const ProgressBar = ({ percentage, colorClass }) => (
  <div className="w-full bg-slate-100 rounded-full h-2">
    <div 
      className={`h-2 rounded-full ${colorClass ? colorClass : (
        percentage >= 90 ? 'bg-emerald-500' : 
        percentage >= 50 ? 'bg-indigo-500' : 
        percentage >= 25 ? 'bg-amber-500' : 'bg-slate-400'
      )}`} 
      style={{ width: `${percentage}%` }}
    ></div>
  </div>
);

// --- Simple Line Chart Component (SVG) ---
const SimpleLineChart = () => {
  const data = [30, 45, 35, 60, 55, 80, 75, 95, 90, 110, 100, 125];
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  
  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * 100;
    const y = 100 - ((val - min) / range) * 80 - 10; // Padding
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="relative w-full h-48 overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Grid Lines */}
        <line x1="0" y1="20" x2="100" y2="20" stroke="#f1f5f9" strokeWidth="0.5" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="#f1f5f9" strokeWidth="0.5" />
        <line x1="0" y1="80" x2="100" y2="80" stroke="#f1f5f9" strokeWidth="0.5" />
        
        {/* Area fill */}
        <path 
          d={`M0,100 L0,${100 - ((data[0] - min) / range) * 80 - 10} ${points.split(' ').map(p => 'L' + p).join(' ')} L100,100 Z`} 
          fill="url(#gradient)" 
          opacity="0.2"
        />
        
        {/* Line */}
        <polyline 
          points={points} 
          fill="none" 
          stroke="#4f46e5" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      {/* Tooltip hint */}
      <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs px-2 py-1 rounded shadow-sm opacity-0 hover:opacity-100 transition-opacity cursor-crosshair">
        $125k
      </div>
    </div>
  );
};

// --- View Components ---

const OverviewView = ({ onNavigate }) => (
  <>
    {/* Stats Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((stat, index) => (
        <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-2 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'}`}>
              {stat.change}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
          <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Chart Area */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Revenue Growth</h2>
            <p className="text-sm text-slate-500">Income over the last 12 months</p>
          </div>
          <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg p-2 outline-none">
            <option>This Year</option>
            <option>Last Year</option>
          </select>
        </div>
        <div className="h-48 md:h-64 flex items-end justify-center w-full">
          <SimpleLineChart />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h2>
        <div className="space-y-6 flex-1">
          {RECENT_ACTIVITY.map((activity) => (
            <div key={activity.id} className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 border border-slate-200">
                   {activity.user.charAt(0)}
                 </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900">
                  <span className="font-semibold">{activity.user}</span> {activity.action} <span className="font-medium text-indigo-600">{activity.target}</span>
                </p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <Clock size={12} />
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-2 text-sm text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors">
          View All Activity
        </button>
      </div>
    </div>

    {/* Projects Table Preview */}
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Active Projects</h2>
          <p className="text-sm text-slate-500">Manage your ongoing client work</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100">Filter</button>
          <button className="px-3 py-2 text-sm font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100">Sort</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Project Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Deadline</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Budget</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PROJECTS.slice(0, 5).map((project) => (
              <tr key={project.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                       {project.name.substring(0, 2).toUpperCase()}
                     </div>
                     <span className="font-medium text-slate-900 text-sm">{project.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{project.client}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-6 py-4 w-48">
                  <div className="flex items-center gap-2">
                    <ProgressBar percentage={project.progress} />
                    <span className="text-xs text-slate-500 w-8">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {project.deadline}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">
                  {project.budget}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 flex items-center justify-center">
         <button onClick={() => onNavigate('Projects')} className="text-sm text-indigo-600 font-medium hover:underline">View All Projects</button>
      </div>
    </div>
  </>
);

const ProjectsView = () => (
  <div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
       <div className="flex gap-2 w-full sm:w-auto">
         <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Filter projects..." 
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-full sm:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
         </div>
         <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Filter size={18} />
         </button>
       </div>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:text-slate-700">
                Project Name <ArrowUpDown size={12}/>
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Deadline</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Budget</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PROJECTS.map((project) => (
              <tr key={project.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                       {project.name.substring(0, 2).toUpperCase()}
                     </div>
                     <div>
                       <span className="font-medium text-slate-900 text-sm block">{project.name}</span>
                       <span className="text-xs text-slate-400">{project.team.length} members</span>
                     </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{project.client}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-6 py-4 w-48">
                  <div className="flex items-center gap-2">
                    <ProgressBar percentage={project.progress} />
                    <span className="text-xs text-slate-500 w-8">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {project.deadline}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">
                  {project.budget}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
         <span className="text-sm text-slate-500">Showing all {PROJECTS.length} projects</span>
         <div className="flex gap-2">
           <button className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50 text-sm text-slate-600 disabled:opacity-50" disabled>Previous</button>
           <button className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50 text-sm text-slate-600 disabled:opacity-50" disabled>Next</button>
         </div>
      </div>
    </div>
  </div>
);

const ClientsView = () => (
  <div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
       <div className="flex gap-2 w-full sm:w-auto">
         <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Filter clients..." 
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-full sm:w-64 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
         </div>
         <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Filter size={18} />
         </button>
       </div>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:text-slate-700">
                Client Name <ArrowUpDown size={12}/>
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Industry</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Active Projects</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Total Revenue</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {CLIENTS.map((client) => (
              <tr key={client.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-sm border border-slate-200">
                       {client.name.substring(0, 2).toUpperCase()}
                     </div>
                     <div>
                       <span className="font-medium text-slate-900 text-sm block">{client.name}</span>
                       <span className="text-xs text-slate-400">{client.email}</span>
                     </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm text-slate-900">{client.contact}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Phone size={10} /> {client.phone}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800">
                    {client.industry}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                    client.status === 'Active' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 
                    client.status === 'Inactive' ? 'bg-slate-100 text-slate-600 border-slate-200' : 
                    'bg-blue-100 text-blue-700 border-blue-200'
                  }`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 text-center">
                  {client.projects}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">
                  {client.revenue}
                </td>
                <td className="px-6 py-4 text-right">
                   <button className="text-slate-400 hover:text-indigo-600 p-2 rounded-md hover:bg-slate-100 transition-colors">
                     <Mail size={16} />
                   </button>
                   <button className="text-slate-400 hover:text-slate-600 p-2 rounded-md hover:bg-slate-100 transition-colors ml-1">
                     <MoreVertical size={16} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
         <span className="text-sm text-slate-500">Showing all {CLIENTS.length} clients</span>
         <div className="flex gap-2">
           <button className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50 text-sm text-slate-600 disabled:opacity-50" disabled>Previous</button>
           <button className="px-3 py-1 bg-white border border-slate-200 rounded hover:bg-slate-50 text-sm text-slate-600 disabled:opacity-50" disabled>Next</button>
         </div>
      </div>
    </div>
  </div>
);

const FinancesView = () => (
  <div className="space-y-6 animate-in fade-in duration-300">
    
    {/* Financial Stats */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {FINANCE_STATS.map((stat, index) => (
        <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-2 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'}`}>
              {stat.change}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
          <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cash Flow Chart */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Cash Flow</h2>
            <p className="text-sm text-slate-500">Inflow vs Outflow over time</p>
          </div>
          <div className="flex gap-2">
            <button className="text-xs font-medium px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg">Income</button>
            <button className="text-xs font-medium px-3 py-1.5 text-slate-600 hover:bg-slate-50 rounded-lg">Expenses</button>
          </div>
        </div>
        <div className="h-64 flex items-end justify-center w-full">
          <SimpleLineChart />
        </div>
      </div>

      {/* Expense Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Expenses Breakdown</h2>
        <div className="space-y-5">
          {EXPENSES_BREAKDOWN.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-end mb-1">
                <span className="text-sm font-medium text-slate-700">{item.category}</span>
                <span className="text-sm font-bold text-slate-900">{item.amount}</span>
              </div>
              <div className="flex items-center gap-2">
                <ProgressBar percentage={item.percentage} colorClass={item.color} />
                <span className="text-xs text-slate-400 w-8">{item.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-slate-100">
           <button className="w-full flex items-center justify-center gap-2 text-sm text-slate-600 font-medium hover:text-indigo-600 transition-colors">
              <Download size={16} />
              Download Q3 Report
           </button>
        </div>
      </div>
    </div>

    {/* Invoices Table */}
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Recent Invoices</h2>
          <p className="text-sm text-slate-500">Track payments and outstanding balances</p>
        </div>
        <div className="flex gap-2">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search invoices..." 
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm w-48 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
           </div>
           <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
              <Filter size={18} />
           </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Invoice ID</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Items</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Amount</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {INVOICES.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4">
                   <span className="font-medium text-indigo-600 text-sm">{inv.id}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                     <div className="w-6 h-6 rounded bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-[10px] border border-slate-200">
                       {inv.client.substring(0, 1)}
                     </div>
                     <span className="text-sm text-slate-900">{inv.client}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{inv.date}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{inv.items}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={inv.status} />
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">
                  {inv.amount}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200">
                    <Download size={16} />
                  </button>
                  <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200 ml-1">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const MessagesView = () => {
  const [selectedThread, setSelectedThread] = useState(MESSAGES[0].id);
  const activeThread = MESSAGES.find(m => m.id === selectedThread);

  return (
    <div className="flex flex-col md:flex-row gap-6 h-[calc(100vh-160px)] animate-in fade-in duration-300">
      
      {/* Contact List */}
      <div className="w-full md:w-1/3 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MESSAGES.map((thread) => (
            <button 
              key={thread.id} 
              onClick={() => setSelectedThread(thread.id)}
              className={`w-full text-left p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors border-l-4 ${selectedThread === thread.id ? 'bg-indigo-50 border-indigo-600' : 'border-transparent'}`}
            >
              <div className="relative">
                <img src={thread.avatar} alt={thread.user} className="w-10 h-10 rounded-full bg-slate-200" />
                {thread.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-sm font-semibold ${selectedThread === thread.id ? 'text-indigo-900' : 'text-slate-900'}`}>{thread.user}</span>
                  <span className="text-xs text-slate-400">{thread.time}</span>
                </div>
                <p className="text-xs text-slate-500 truncate">{thread.lastMessage}</p>
              </div>
              {thread.unread > 0 && (
                <span className="min-w-[1.25rem] h-5 flex items-center justify-center bg-indigo-600 text-white text-[10px] font-bold rounded-full px-1.5">
                  {thread.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="w-full md:w-2/3 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
             <img src={activeThread.avatar} alt={activeThread.user} className="w-10 h-10 rounded-full bg-slate-200" />
             <div>
               <h3 className="text-sm font-bold text-slate-900">{activeThread.user}</h3>
               <p className="text-xs text-slate-500 flex items-center gap-1">
                 {activeThread.online ? <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> : null}
                 {activeThread.role}
               </p>
             </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              <Phone size={18} />
            </button>
            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
          <div className="flex justify-center">
             <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">Today</span>
          </div>
          {activeThread.history.map((msg) => (
             <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                   msg.sender === 'me' 
                     ? 'bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-100' 
                     : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                }`}>
                   <p>{msg.text}</p>
                   <p className={`text-[10px] mt-1 text-right ${msg.sender === 'me' ? 'text-indigo-200' : 'text-slate-400'}`}>{msg.time}</p>
                </div>
             </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white border-t border-slate-100">
           <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-300 transition-all">
              <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50">
                 <Paperclip size={18} />
              </button>
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 placeholder:text-slate-400"
              />
              <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50 hidden sm:block">
                 <Smile size={18} />
              </button>
              <button className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-colors">
                 <Send size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('General');

  const tabs = [
    { id: 'General', label: 'General', icon: Users },
    { id: 'Notifications', label: 'Notifications', icon: Bell },
    { id: 'Billing', label: 'Billing', icon: CreditCard },
    { id: 'Security', label: 'Security', icon: Lock },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-in fade-in duration-300">
      {/* Settings Navigation */}
      <div className="w-full lg:w-64 flex-shrink-0 space-y-2">
        <h2 className="text-lg font-bold text-slate-900 mb-4 px-2">Settings</h2>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-2">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                        activeTab === tab.id 
                            ? 'bg-indigo-50 text-indigo-700' 
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                >
                    <tab.icon size={18} />
                    {tab.label}
                </button>
            ))}
        </div>
         <div className="bg-rose-50 rounded-2xl border border-rose-100 p-2 mt-4">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-700 rounded-xl hover:bg-rose-100 transition-colors">
                <LogOut size={18} />
                Sign Out
            </button>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8">
        {activeTab === 'General' && (
            <div className="space-y-6 max-w-2xl">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Profile Information</h3>
                    <p className="text-sm text-slate-500">Update your account's profile information and email address.</p>
                </div>
                
                <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-20 h-20 rounded-full bg-slate-100" />
                    <div>
                        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 text-sm transition-colors shadow-sm">
                            Change Avatar
                        </button>
                        <p className="text-xs text-slate-400 mt-2">JPG, GIF or PNG. 1MB max.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">First Name</label>
                        <input type="text" defaultValue="Alex" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Last Name</label>
                        <input type="text" defaultValue="Designer" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-slate-700">Email Address</label>
                        <input type="email" defaultValue="alex@agency.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                         <label className="text-sm font-medium text-slate-700">Bio</label>
                         <textarea rows="4" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" defaultValue="Senior Product Designer with 5 years of experience..."></textarea>
                    </div>
                </div>
                <div className="pt-4 flex justify-end">
                    <button className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        )}
        
        {activeTab === 'Notifications' && (
             <div className="space-y-6 max-w-2xl">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Notifications</h3>
                    <p className="text-sm text-slate-500">Manage how you receive notifications.</p>
                </div>
                
                <div className="space-y-4">
                    {[
                        { title: 'New Projects', desc: 'Get notified when you are added to a new project.', default: true },
                        { title: 'Direct Messages', desc: 'Receive emails when someone sends you a message.', default: true },
                        { title: 'Project Updates', desc: 'Weekly digest of project status changes.', default: false },
                        { title: 'Mentions', desc: 'Get notified when someone mentions you in a comment.', default: true },
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-start justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                            <div>
                                <h4 className="text-sm font-medium text-slate-900">{item.title}</h4>
                                <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                            </div>
                            <div className="relative inline-block w-11 h-6 transition-all duration-200 ease-in-out rounded-full cursor-pointer bg-indigo-600">
                                <span className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${item.default ? 'translate-x-5' : 'translate-x-0'}`}></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {activeTab === 'Billing' && (
             <div className="space-y-6 max-w-2xl">
                 <div>
                    <h3 className="text-lg font-bold text-slate-900">Billing & Plans</h3>
                    <p className="text-sm text-slate-500">Manage your subscription and payment methods.</p>
                </div>

                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-lg font-bold text-indigo-900">Pro Plan</h4>
                            <span className="bg-indigo-200 text-indigo-800 text-xs font-bold px-2 py-0.5 rounded">Active</span>
                        </div>
                        <p className="text-sm text-indigo-700">$29/month per user</p>
                    </div>
                    <button className="px-4 py-2 bg-white text-indigo-700 border border-indigo-200 font-medium rounded-lg text-sm hover:bg-indigo-50 transition-colors">
                        Change Plan
                    </button>
                </div>

                <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-3">Payment Method</h4>
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                                <CreditCard size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-900">Visa ending in 4242</p>
                                <p className="text-xs text-slate-500">Expires 12/24</p>
                            </div>
                        </div>
                        <button className="text-sm text-indigo-600 font-medium hover:underline">Edit</button>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'Security' && (
             <div className="space-y-6 max-w-2xl">
                 <div>
                    <h3 className="text-lg font-bold text-slate-900">Security</h3>
                    <p className="text-sm text-slate-500">Ensure your account is secure.</p>
                </div>

                <div className="space-y-4">
                     <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Current Password</label>
                            <input type="password" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">New Password</label>
                            <input type="password" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none" />
                        </div>
                     </div>
                     <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 text-sm transition-colors shadow-sm">
                        Update Password
                    </button>
                </div>
                
                <div className="pt-6 border-t border-slate-100">
                     <h4 className="text-sm font-bold text-slate-900 mb-3">Two-Factor Authentication</h4>
                     <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-slate-50/50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                                <Smartphone size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-900">Text Message (SMS)</p>
                                <p className="text-xs text-slate-500">Not configured</p>
                            </div>
                        </div>
                         <button className="text-sm text-indigo-600 font-medium hover:underline">Setup</button>
                     </div>
                </div>
             </div>
        )}

      </div>
    </div>
  );
};

const PlaceholderView = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-96 text-center animate-in fade-in duration-500">
    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
       <Briefcase size={32} className="text-slate-300" />
    </div>
    <h2 className="text-xl font-bold text-slate-900 mb-2">{title}</h2>
    <p className="text-slate-500 max-w-sm">
      This module is currently under development. Check back later for updates or switch to the Overview tab.
    </p>
    <button className="mt-6 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors">
      Return to Dashboard
    </button>
  </div>
);

export default function AgencyDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper to render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return <OverviewView onNavigate={setActiveTab} />;
      case 'Projects':
        return <ProjectsView />;
      case 'Clients':
        return <ClientsView />;
      case 'Finances':
        return <FinancesView />;
      case 'Messages':
        return <MessagesView />;
      case 'Settings':
        return <SettingsView />;
      default:
        return <OverviewView onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <aside 
        className={`hidden md:flex flex-col bg-white border-r border-slate-200 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-2 ${sidebarCollapsed ? 'justify-center w-full' : ''}`}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg cursor-pointer" onClick={() => setActiveTab('Overview')}>
              A
            </div>
            {!sidebarCollapsed && <span className="font-bold text-xl tracking-tight cursor-pointer" onClick={() => setActiveTab('Overview')}>AgencyOS</span>}
          </div>
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-1 rounded-md hover:bg-slate-100 text-slate-400 hidden lg:block">
            {sidebarCollapsed ? <ChevronRight size={16}/> : <Menu size={16}/>}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem icon={LayoutDashboard} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Briefcase} label="Projects" active={activeTab === 'Projects'} onClick={() => setActiveTab('Projects')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Users} label="Clients" active={activeTab === 'Clients'} onClick={() => setActiveTab('Clients')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Wallet} label="Finances" active={activeTab === 'Finances'} onClick={() => setActiveTab('Finances')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={MessageSquare} label="Messages" active={activeTab === 'Messages'} onClick={() => setActiveTab('Messages')} collapsed={sidebarCollapsed} />
        </nav>

        <div className="p-4 border-t border-slate-200">
           <SidebarItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} collapsed={sidebarCollapsed} />
           {!sidebarCollapsed && (
             <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
               <div className="flex items-center gap-3">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-8 h-8 rounded-full bg-slate-200" />
                 <div className="flex-1 min-w-0">
                   <p className="text-sm font-medium text-slate-900 truncate">Alex Designer</p>
                   <p className="text-xs text-slate-500 truncate">alex@agency.com</p>
                 </div>
               </div>
             </div>
           )}
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}
      
      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-white z-50 transform transition-transform duration-300 md:hidden ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between">
          <span className="font-bold text-xl">AgencyOS</span>
          <button onClick={() => setMobileMenuOpen(false)}><X size={24}/></button>
        </div>
        <nav className="px-4 space-y-2">
          {['Overview', 'Projects', 'Clients', 'Finances', 'Messages', 'Settings'].map((item) => (
             <button 
               key={item}
               onClick={() => { setActiveTab(item); setMobileMenuOpen(false); }}
               className={`w-full text-left p-3 rounded-xl ${activeTab === item ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}
             >
               {item}
             </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg" onClick={() => setMobileMenuOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex flex-col">
              <h1 className="text-xl font-bold text-slate-900">{activeTab === 'Overview' ? 'Dashboard' : activeTab}</h1>
              <p className="text-xs text-slate-500">
                {activeTab === 'Overview' ? "Welcome back, here's what's happening today." : `Manage your ${activeTab.toLowerCase()} details here.`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-9 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-lg text-sm w-64 transition-all"
              />
            </div>
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            {activeTab === 'Projects' && (
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shadow-indigo-200">
                <Plus size={16} />
                <span className="hidden sm:inline">New Project</span>
              </button>
            )}
            {activeTab === 'Clients' && (
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shadow-indigo-200">
                <Plus size={16} />
                <span className="hidden sm:inline">New Client</span>
              </button>
            )}
            {activeTab === 'Finances' && (
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shadow-indigo-200">
                <Plus size={16} />
                <span className="hidden sm:inline">New Invoice</span>
              </button>
            )}
            {activeTab === 'Messages' && (
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm shadow-indigo-200">
                <Plus size={16} />
                <span className="hidden sm:inline">New Message</span>
              </button>
            )}
            {activeTab === 'Overview' && (
              <button className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                <Plus size={16} />
                <span className="hidden sm:inline">Add Widget</span>
              </button>
            )}
          </div>
        </header>

        {/* Dashboard Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
             {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}