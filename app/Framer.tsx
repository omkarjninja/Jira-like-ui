"use client";
import React, { useState } from 'react';
import { 
  Clapperboard, 
  Film, 
  MoreHorizontal, 
  Search, 
  Bell, 
  Plus, 
  Play, 
  MessageSquare, 
  LayoutGrid,
  List,
  Users,
  Settings,
  Music,
  MonitorPlay,
  Calendar,
  Link as LinkIcon,
  UserPlus,
  FileText,
  Activity,
  CheckSquare,
  Phone,
  Mail,
  Folder,
  FileVideo,
  FileAudio,
  Image as ImageIcon,
  Download,
  LucideIcon,
  Clock
} from 'lucide-react';

// --- Interfaces & Types ---

interface DailyUpdate {
  date: string;
  text: string;
}

interface Task {
  id: string;
  title: string;
  client: string;
  type: string;
  duration: string;
  priority: 'high' | 'medium' | 'low';
  assignee: string;
  assignedBy: string;
  deadline: string;
  sourceLink: string;
  progress: number;
  tags: string[];
  thumbnail: string;
  comments: number;
  dailyUpdates: DailyUpdate[];
}

interface Column {
  id: string;
  title: string;
  color: string;
  items: Task[];
}

interface BoardData {
  [key: string]: Column;
}

interface Shot {
  id: number;
  scene: string;
  type: 'Wide' | 'Med' | 'CU' | 'Tracking' | string;
  subject: string;
  lens: string;
  status: 'done' | 'setup' | 'todo';
  notes: string;
}

interface CrewMember {
  id: number;
  name: string;
  role: string;
  status: 'onset' | 'break' | 'off';
  phone: string;
  email: string;
  avatar: string;
}

interface MediaAsset {
  id: number;
  name: string;
  type: 'video' | 'audio' | 'image' | 'doc';
  size: string;
  date: string;
  duration: string;
}

type ViewType = 'board' | 'shots' | 'crew' | 'media';
type TaskTabType = 'updates' | 'comments';

// --- Mock Data ---

const INITIAL_BOARD_DATA: BoardData = {
  'pre-prod': {
    id: 'pre-prod',
    title: 'Pre-Production',
    color: 'border-t-pink-500',
    items: [
      {
        id: 'v1',
        title: 'Nike "Air" Campaign',
        client: 'Nike',
        type: 'Commercial',
        duration: '0:60',
        priority: 'high',
        assignee: 'Sarah J.',
        assignedBy: 'Mike Director',
        deadline: 'Nov 15, 2023',
        sourceLink: 'https://dropbox.com/raw/nike',
        progress: 25,
        tags: ['Scripting', 'Casting'],
        thumbnail: 'https://images.unsplash.com/photo-1515524738708-327f6b0033a7?auto=format&fit=crop&w=600&q=80',
        comments: 12,
        dailyUpdates: [
            { date: 'Nov 01', text: 'Script approved by client. Casting calls started.' },
            { date: 'Oct 28', text: 'Initial moodboard sent to Art Dept.' }
        ]
      },
      {
        id: 'v2',
        title: 'TechTalk: AI Explained',
        client: 'TechDaily',
        type: 'YouTube',
        duration: '12:30',
        priority: 'medium',
        assignee: 'Mike R.',
        assignedBy: 'Sarah J.',
        deadline: 'Nov 20, 2023',
        sourceLink: 'https://drive.google.com/folders/ai-talk',
        progress: 10,
        tags: ['Research'],
        thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
        comments: 3,
        dailyUpdates: []
      }
    ]
  },
  'editing': {
    id: 'editing',
    title: 'Editing / Assembly',
    color: 'border-t-blue-500',
    items: [
      {
        id: 'v3',
        title: 'Travel Vlog: Japan',
        client: 'Wanderlust',
        type: 'Vlog',
        duration: '15:00',
        priority: 'medium',
        assignee: 'Alex D.',
        assignedBy: 'Mike Director',
        deadline: 'Nov 10, 2023',
        sourceLink: 'https://server/japan-footage',
        progress: 45,
        tags: ['4K', 'Rough Cut'],
        thumbnail: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
        comments: 8,
        dailyUpdates: [
            { date: 'Nov 05', text: 'Imported all B-Roll. Syncing audio now.' },
            { date: 'Nov 04', text: 'Proxies generated for smooth playback.' }
        ]
      }
    ]
  },
  'vfx-color': {
    id: 'vfx-color',
    title: 'VFX & Grading',
    color: 'border-t-purple-500',
    items: [
      {
        id: 'v4',
        title: 'Music Video - "Neon"',
        client: 'Sony Music',
        type: 'Music Video',
        duration: '3:45',
        priority: 'high',
        assignee: 'Priya K.',
        assignedBy: 'Alex D.',
        deadline: 'Oct 31, 2023',
        sourceLink: 'https://frame.io/neon',
        progress: 80,
        tags: ['Grading', 'Particles'],
        thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80',
        comments: 24,
        dailyUpdates: [
            { date: 'Today', text: 'Final beauty pass on lead singer closeups.' },
            { date: 'Yesterday', text: 'Particle effects rendered and composited.' }
        ]
      },
      {
        id: 'v5',
        title: 'Corp. Sizzle Reel',
        client: 'Acme Corp',
        type: 'Internal',
        duration: '2:00',
        priority: 'low',
        assignee: 'Sarah J.',
        assignedBy: 'Mike Director',
        deadline: 'Dec 01, 2023',
        sourceLink: 'https://acme.com/assets',
        progress: 60,
        tags: ['Titles', 'Audio'],
        thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80',
        comments: 1,
        dailyUpdates: []
      }
    ]
  },
  'review': {
    id: 'review',
    title: 'Client Review',
    color: 'border-t-orange-500',
    items: [
      {
        id: 'v6',
        title: 'Wedding Highlights',
        client: 'Smiths',
        type: 'Event',
        duration: '5:00',
        priority: 'high',
        assignee: 'Mike R.',
        assignedBy: 'Sarah J.',
        deadline: 'Nov 02, 2023',
        sourceLink: 'https://weddings.com/smith',
        progress: 90,
        tags: ['V2', 'Changes'],
        thumbnail: 'https://images.unsplash.com/photo-1511285560982-1351cdeb9821?auto=format&fit=crop&w=600&q=80',
        comments: 15,
        dailyUpdates: [
            { date: 'Nov 01', text: 'Sent V2 to client. Waiting for feedback.' }
        ]
      }
    ]
  },
  'done': {
    id: 'done',
    title: 'Final Export',
    color: 'border-t-emerald-500',
    items: [
      {
        id: 'v7',
        title: 'Product Launch Teaser',
        client: 'Logitech',
        type: 'Social',
        duration: '0:15',
        priority: 'low',
        assignee: 'Alex D.',
        assignedBy: 'Mike Director',
        deadline: 'Oct 15, 2023',
        sourceLink: 'https://logi.com/assets',
        progress: 100,
        tags: ['Delivered'],
        thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
        comments: 0,
        dailyUpdates: []
      }
    ]
  }
};

const SHOT_LIST_DATA: Shot[] = [
  { id: 1, scene: '1A', type: 'Wide', subject: 'Hero enters coffee shop', lens: '24mm', status: 'done', notes: 'Great lighting' },
  { id: 2, scene: '1B', type: 'Med', subject: 'Hero orders drink', lens: '50mm', status: 'done', notes: 'Took 4 takes' },
  { id: 3, scene: '1C', type: 'CU', subject: 'Barista pours coffee', lens: '85mm', status: 'todo', notes: 'Need macro lens' },
  { id: 4, scene: '2A', type: 'Wide', subject: 'Street exterior', lens: '35mm', status: 'setup', notes: 'Waiting for sun' },
  { id: 5, scene: '2B', type: 'Tracking', subject: 'Hero walking down street', lens: '35mm', status: 'todo', notes: 'Gimbal required' },
];

const CREW_DATA: CrewMember[] = [
  { id: 1, name: 'Sarah Jenkins', role: 'Director', status: 'onset', phone: '555-0101', email: 'sarah@studio.com', avatar: 'SJ' },
  { id: 2, name: 'Mike Ross', role: 'DoP', status: 'onset', phone: '555-0102', email: 'mike@studio.com', avatar: 'MR' },
  { id: 3, name: 'Alex Chen', role: 'Sound Mixer', status: 'off', phone: '555-0103', email: 'alex@studio.com', avatar: 'AC' },
  { id: 4, name: 'Jessica Lee', role: 'Makeup Artist', status: 'onset', phone: '555-0104', email: 'jess@studio.com', avatar: 'JL' },
  { id: 5, name: 'David Kim', role: 'Gaffer', status: 'break', phone: '555-0105', email: 'david@studio.com', avatar: 'DK' },
];

const MEDIA_DATA: MediaAsset[] = [
  { id: 1, name: 'A001_C001_1023.mov', type: 'video', size: '2.4 GB', date: 'Oct 23, 2023', duration: '00:02:14' },
  { id: 2, name: 'A001_C002_1023.mov', type: 'video', size: '1.8 GB', date: 'Oct 23, 2023', duration: '00:01:30' },
  { id: 3, name: 'Audio_RoomTone.wav', type: 'audio', size: '45 MB', date: 'Oct 23, 2023', duration: '00:05:00' },
  { id: 4, name: 'Script_v4_Final.pdf', type: 'doc', size: '1.2 MB', date: 'Oct 20, 2023', duration: '-' },
  { id: 5, name: 'B002_Drone_Shot.mp4', type: 'video', size: '4.1 GB', date: 'Oct 24, 2023', duration: '00:04:12' },
  { id: 6, name: 'Ref_Image_01.jpg', type: 'image', size: '5 MB', date: 'Oct 19, 2023', duration: '-' },
];

// --- Components ---

const FrameFlow: React.FC = () => {
  const [columns, setColumns] = useState<BoardData>(INITIAL_BOARD_DATA);
  const [activeView, setActiveView] = useState<ViewType>('board');
  const [draggedItem, setDraggedItem] = useState<Task | null>(null);
  const [draggedSource, setDraggedSource] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTaskTab, setActiveTaskTab] = useState<TaskTabType>('updates');

  // --- Drag & Drop Logic ---
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, item: Task, sourceColId: string) => {
    setDraggedItem(item);
    setDraggedSource(sourceColId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetColId: string) => {
    e.preventDefault();
    if (!draggedItem || draggedSource === targetColId || !draggedSource) return;

    const sourceCol = columns[draggedSource];
    const newSourceItems = sourceCol.items.filter(i => i.id !== draggedItem.id);
    const targetCol = columns[targetColId];
    const newTargetItems = [...targetCol.items, draggedItem];

    setColumns({
      ...columns,
      [draggedSource]: { ...sourceCol, items: newSourceItems },
      [targetColId]: { ...targetCol, items: newTargetItems }
    });

    setDraggedItem(null);
    setDraggedSource(null);
  };

  const getFilteredItems = (items: Task[]) => {
    if (!searchQuery) return items;
    return items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.client.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // --- Render Views ---

  const renderBoardView = () => (
    <div className="flex-1 overflow-x-auto overflow-y-hidden p-6">
      <div className="flex gap-6 h-full min-w-max">
        {Object.values(columns).map((col) => (
          <div 
            key={col.id} 
            className="w-80 flex flex-col h-full rounded-xl bg-[#161925] border border-slate-800/50"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className={`p-4 border-b border-slate-800 flex justify-between items-center border-t-2 ${col.color}`}>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-slate-100">{col.title}</h2>
                <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">{col.items.length}</span>
              </div>
              <button className="text-slate-500 hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
              {getFilteredItems(col.items).map((item) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item, col.id)}
                  onClick={() => { setSelectedTask(item); setActiveTaskTab('updates'); }}
                  className="bg-[#1e2235] hover:bg-[#23273a] border border-slate-700 rounded-lg cursor-pointer group transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/5 relative overflow-hidden"
                >
                  <div className="h-32 w-full relative bg-black">
                      <img src={item.thumbnail} alt="thumb" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30 backdrop-blur-[1px]">
                        <Play className="w-10 h-10 fill-white text-white drop-shadow-lg" />
                      </div>
                      <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-sm font-mono">{item.duration}</span>
                  </div>
                  <div className="p-3">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">{item.client}</span>
                        {item.priority === 'high' && <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>}
                    </div>
                    <h3 className="text-sm font-medium text-white mb-3 leading-tight">{item.title}</h3>
                    <div className="mb-3">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1"><span>Progress</span><span>{item.progress}%</span></div>
                        <div className="w-full bg-slate-800 rounded-full h-1">
                          <div className="bg-purple-500 h-1 rounded-full transition-all duration-500" style={{ width: `${item.progress}%` }}></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between text-slate-500 border-t border-slate-700 pt-2 mt-1">
                      <div className="flex items-center gap-1 text-xs">
                        <div className="w-5 h-5 rounded-full bg-slate-600 flex items-center justify-center text-[9px] text-white font-bold">{item.assignee.split(' ')[0][0]}</div>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                          <div className="flex items-center gap-1 hover:text-slate-300"><MessageSquare className="w-3 h-3" /> {item.comments}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 text-sm text-slate-500 hover:text-purple-400 border border-dashed border-slate-700 hover:border-purple-500/50 rounded-lg flex items-center justify-center gap-2 transition-colors">
                <Plus className="w-4 h-4" /> New Asset
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderShotListView = () => (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h2 className="text-2xl font-bold text-white mb-2">Daily Shot List</h2>
           <p className="text-slate-400">Scene 1 - Int. Coffee Shop - Day</p>
        </div>
        <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1e2235] border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors">
                <Download className="w-4 h-4" /> Export PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors">
                <Plus className="w-4 h-4" /> Add Shot
            </button>
        </div>
      </div>

      <div className="bg-[#161925] rounded-xl border border-slate-800 overflow-hidden">
         <table className="w-full text-left text-sm text-slate-400">
           <thead className="bg-[#1e2235] text-slate-200 font-semibold uppercase tracking-wider text-xs">
             <tr>
               <th className="p-4 w-12">Status</th>
               <th className="p-4">Scene</th>
               <th className="p-4">Shot Type</th>
               <th className="p-4">Subject / Action</th>
               <th className="p-4">Lens</th>
               <th className="p-4">Notes</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-800">
             {SHOT_LIST_DATA.map(shot => (
               <tr key={shot.id} className="hover:bg-[#1e2235]/50 transition-colors group">
                 <td className="p-4">
                   {shot.status === 'done' && <CheckSquare className="w-5 h-5 text-green-500" />}
                   {shot.status === 'setup' && <Activity className="w-5 h-5 text-yellow-500" />}
                   {shot.status === 'todo' && <div className="w-5 h-5 border-2 border-slate-600 rounded" />}
                 </td>
                 <td className="p-4 font-mono text-white font-bold">{shot.scene}</td>
                 <td className="p-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${
                        shot.type === 'Wide' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                        shot.type === 'CU' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                        'bg-slate-700 text-slate-300 border-slate-600'
                    }`}>{shot.type}</span>
                 </td>
                 <td className="p-4 text-slate-200 font-medium">{shot.subject}</td>
                 <td className="p-4 font-mono text-xs">{shot.lens}</td>
                 <td className="p-4 italic text-slate-500 group-hover:text-slate-400">{shot.notes}</td>
               </tr>
             ))}
           </tbody>
         </table>
      </div>
    </div>
  );

  const renderCrewView = () => (
    <div className="p-8 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">Cast & Crew</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium transition-colors">
           <UserPlus className="w-4 h-4" /> Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
         {CREW_DATA.map(person => (
            <div key={person.id} className="bg-[#161925] border border-slate-800 rounded-xl p-6 flex flex-col gap-4 hover:border-slate-600 transition-all group relative overflow-hidden">
               <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-lg font-bold text-white shadow-inner">
                     {person.avatar}
                  </div>
                  <div className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                     person.status === 'onset' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                     person.status === 'break' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                     'bg-slate-800 text-slate-500 border-slate-700'
                  }`}>
                     {person.status === 'onset' ? 'On Set' : person.status === 'break' ? 'On Break' : 'Off'}
                  </div>
               </div>
               <div>
                  <h3 className="text-white font-bold text-lg">{person.name}</h3>
                  <p className="text-purple-400 text-sm font-medium">{person.role}</p>
               </div>
               <div className="flex gap-2 mt-auto pt-4 border-t border-slate-800">
                  <button className="flex-1 py-2 rounded bg-[#1e2235] hover:bg-slate-700 text-slate-300 transition-colors flex items-center justify-center gap-2 text-xs font-bold">
                     <Phone className="w-3 h-3" /> Call
                  </button>
                  <button className="flex-1 py-2 rounded bg-[#1e2235] hover:bg-slate-700 text-slate-300 transition-colors flex items-center justify-center gap-2 text-xs font-bold">
                     <Mail className="w-3 h-3" /> Email
                  </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );

  const renderMediaView = () => (
     <div className="p-8 h-full overflow-y-auto flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Media Assets</h2>
            <div className="flex gap-2">
               <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Filter assets..." 
                    className="bg-[#1e2235] border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-purple-500 outline-none w-64" 
                  />
               </div>
               <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-bold">Upload</button>
            </div>
        </div>

        {/* Folders */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
           {['Raw Footage', 'Proxies', 'Audio Stems', 'Documents'].map(folder => (
              <div key={folder} className="bg-[#1e2235] p-4 rounded-lg border border-slate-700 hover:border-purple-500/50 cursor-pointer flex items-center gap-3 transition-all">
                 <Folder className="w-8 h-8 text-yellow-500 fill-yellow-500/20" />
                 <span className="font-medium text-slate-200">{folder}</span>
              </div>
           ))}
        </div>

        <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-4">Recent Uploads</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
           {MEDIA_DATA.map(file => (
              <div key={file.id} className="bg-[#161925] border border-slate-800 rounded-lg p-4 hover:bg-[#1e2235] transition-colors group cursor-pointer">
                 <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-[#0f111a] border border-slate-800 group-hover:border-purple-500/30 transition-colors">
                       {file.type === 'video' && <FileVideo className="w-6 h-6 text-blue-400" />}
                       {file.type === 'audio' && <FileAudio className="w-6 h-6 text-pink-400" />}
                       {file.type === 'image' && <ImageIcon className="w-6 h-6 text-green-400" />}
                       {file.type === 'doc' && <FileText className="w-6 h-6 text-slate-400" />}
                    </div>
                    <button className="text-slate-600 hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
                 </div>
                 <div className="mb-2">
                    <h4 className="text-slate-200 font-medium text-sm truncate" title={file.name}>{file.name}</h4>
                    <p className="text-slate-500 text-xs mt-1">{file.size} • {file.date}</p>
                 </div>
                 {file.duration !== '-' && (
                    <div className="mt-3 pt-3 border-t border-slate-800 flex items-center gap-1 text-xs text-slate-500 font-mono">
                       <Clock className="w-3 h-3" /> {file.duration}
                    </div>
                 )}
              </div>
           ))}
        </div>
     </div>
  );

  return (
    <div className="flex h-screen bg-[#0f111a] text-slate-300 font-sans overflow-hidden selection:bg-purple-500 selection:text-white">
      
      {/* --- Sidebar --- */}
      <aside className="w-64 bg-[#161925] border-r border-slate-800 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-2 text-purple-400 mb-6">
          <Film className="w-8 h-8" />
          <span className="text-xl font-bold text-white tracking-tight">FrameFlow</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarItem 
            icon={LayoutGrid} 
            label="Production Board" 
            active={activeView === 'board'} 
            onClick={() => setActiveView('board')} 
          />
          <SidebarItem 
            icon={List} 
            label="Shot Lists" 
            active={activeView === 'shots'} 
            onClick={() => setActiveView('shots')} 
          />
          <SidebarItem 
            icon={Users} 
            label="Crew & Talent" 
            active={activeView === 'crew'} 
            onClick={() => setActiveView('crew')} 
          />
          <SidebarItem 
            icon={MonitorPlay} 
            label="Media Assets" 
            active={activeView === 'media'} 
            onClick={() => setActiveView('media')} 
          />
          <div className="pt-6 pb-2 text-xs font-bold text-slate-500 uppercase tracking-wider px-2">Workspaces</div>
          <SidebarItem icon={Clapperboard} label="Commercials" />
          <SidebarItem icon={Play} label="Social Content" />
          <SidebarItem icon={Music} label="Music Videos" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <SidebarItem icon={Settings} label="Studio Settings" />
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-[#0f111a]/95 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-4 w-1/2">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search projects, raw footage, clients..." 
                className="w-full bg-[#1e2235] border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-purple-500 text-white transition-colors placeholder-slate-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-800 rounded-full relative transition-colors">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-xs">
              JD
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        {activeView === 'board' && renderBoardView()}
        {activeView === 'shots' && renderShotListView()}
        {activeView === 'crew' && renderCrewView()}
        {activeView === 'media' && renderMediaView()}

      </main>

      {/* --- Detail Modal (Board View Only) --- */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedTask(null)}>
          <div className="bg-[#161925] w-full max-w-6xl h-[90vh] rounded-2xl border border-slate-700 shadow-2xl flex overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Video Preview */}
            <div className="w-7/12 bg-black flex flex-col relative border-r border-slate-800">
              <div className="flex-1 relative group bg-[#0a0a0a]">
                 <img src={selectedTask.thumbnail} className="w-full h-full object-contain opacity-60" alt="" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="w-24 h-24 text-white/90 fill-white cursor-pointer hover:scale-110 transition-transform drop-shadow-2xl" />
                 </div>
                 <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent flex items-end px-8 pb-6">
                    <div className="w-full space-y-3">
                      <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden cursor-pointer hover:h-2 transition-all">
                        <div className="h-full w-1/3 bg-purple-500 relative">
                           <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                      </div>
                      <div className="flex justify-between text-xs text-slate-300 font-mono tracking-wider">
                        <span>00:04:12:10</span>
                        <span>{selectedTask.duration}:00</span>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
            {/* Metadata */}
            <div className="w-5/12 flex flex-col bg-[#161925]">
              <div className="p-6 border-b border-slate-800">
                 <div className="flex justify-between items-start mb-3">
                    <div className="flex gap-2">
                        <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[10px] rounded border border-purple-500/20 uppercase font-bold tracking-wider">{selectedTask.type}</span>
                        {selectedTask.priority === 'high' && <span className="px-2 py-0.5 bg-red-500/10 text-red-400 text-[10px] rounded border border-red-500/20 uppercase font-bold tracking-wider">High Priority</span>}
                    </div>
                    <button className="text-slate-400 hover:text-white p-1" onClick={() => setSelectedTask(null)}>✕</button>
                 </div>
                 <h2 className="text-2xl font-bold text-white mb-1 leading-tight">{selectedTask.title}</h2>
                 <p className="text-slate-400 text-sm flex items-center gap-2"><span className="text-slate-500">Client:</span> {selectedTask.client}</p>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-800">
                 <div className="p-4 border-r border-slate-800">
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-2">Assignment</div>
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-lg">{selectedTask.assignee.split(' ')[0][0]}</div>
                            <div>
                                <div className="text-xs text-white font-medium">{selectedTask.assignee}</div>
                                <div className="text-[10px] text-slate-500">Editor</div>
                            </div>
                        </div>
                        <div className="text-slate-600">→</div>
                        <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[9px] text-slate-300">{selectedTask.assignedBy.split(' ')[0][0]}</div>
                    </div>
                 </div>
                 <div className="p-4">
                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-2">Deadlines & Links</div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-slate-300"><Calendar className="w-3 h-3 text-purple-400" /><span>{selectedTask.deadline}</span></div>
                        <a href={selectedTask.sourceLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 truncate"><LinkIcon className="w-3 h-3" /><span className="truncate">Source Assets</span></a>
                    </div>
                 </div>
              </div>
              <div className="px-6 py-4 border-b border-slate-800 bg-[#1a1d2b]">
                <div className="flex justify-between items-end mb-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Work Completed</label>
                    <span className="text-sm font-bold text-purple-400">{selectedTask.progress}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={selectedTask.progress} 
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500" 
                  onChange={() => {}} 
                />
              </div>
              <div className="flex border-b border-slate-800">
                 <button onClick={() => setActiveTaskTab('updates')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${activeTaskTab === 'updates' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-slate-500 hover:text-slate-300'}`}>Daily Logs</button>
                 <button onClick={() => setActiveTaskTab('comments')} className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors ${activeTaskTab === 'comments' ? 'border-purple-500 text-purple-400 bg-purple-500/5' : 'border-transparent text-slate-500 hover:text-slate-300'}`}>Frame Notes</button>
              </div>
              <div className="flex-1 overflow-y-auto bg-[#161925] p-0">
                 {activeTaskTab === 'updates' && (
                     <div className="p-6 space-y-6">
                        <div className="relative border-l-2 border-slate-800 ml-3 space-y-8">
                            {selectedTask.dailyUpdates.length > 0 ? selectedTask.dailyUpdates.map((update, idx) => (
                                <div key={idx} className="relative pl-6">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#161925] border-2 border-purple-500"></div>
                                    <div className="text-xs font-bold text-purple-400 mb-1">{update.date}</div>
                                    <p className="text-sm text-slate-300 leading-relaxed">{update.text}</p>
                                </div>
                            )) : <div className="pl-6 text-sm text-slate-500 italic">No updates yet.</div>}
                            <div className="relative pl-6 pt-2">
                                <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#161925] border-2 border-slate-600"></div>
                                <div className="flex gap-2">
                                    <input type="text" placeholder="Log progress..." className="flex-1 bg-[#1e2235] border border-slate-700 rounded px-3 py-2 text-sm text-white focus:border-purple-500 outline-none" />
                                    <button className="bg-slate-700 hover:bg-slate-600 text-white px-3 rounded text-xs font-bold">Add</button>
                                </div>
                            </div>
                        </div>
                     </div>
                 )}
                 {activeTaskTab === 'comments' && (
                     <div className="p-6 space-y-4">
                         <div className="space-y-3">
                            <div className="flex gap-3 p-3 rounded bg-[#1e2235] border border-slate-800">
                                <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0">MK</div>
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-bold text-slate-300">Mike K.</span>
                                        <span className="text-[10px] text-purple-400 font-mono bg-purple-500/10 px-1.5 rounded">01:15:12</span>
                                    </div>
                                    <p className="text-xs text-slate-400">Too much contrast here.</p>
                                </div>
                            </div>
                         </div>
                     </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${active ? 'bg-purple-500/10 text-purple-400' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
  >
    <Icon className="w-4 h-4" />
    {label}
  </button>
);

export default FrameFlow;