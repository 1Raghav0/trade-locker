import {
  Maximize,
  ZoomIn,
  ZoomOut,
  Activity,
  Code2,
  ArrowUpDown,
  LayoutGrid,
  Database,
  HelpCircle,
  Wifi ,
  Settings,
  DollarSign,
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="h-screen w-[60px] bg-black flex flex-col items-center py-3 text-gray-500 font-sans">
      
      {/* 1. BRANDING SECTION */}
      <div className="flex flex-col items-center mb-3">
        <Maximize className="w-6 h-6 text-gray-300 mb-2" />
        <span className="text-[10px] bg-[#9d5cff] text-white px-1.5 py-0.5 rounded-sm font-bold">
          DEMO
        </span>
        <span className="text-[10px] text-gray-700 mt-1">3.72.9-5</span>
      </div>

      {/* 2. ZOOM UTILITIES */}
      <div className="flex flex-col items-center gap-2">
        <div className="w-8 h-8 rounded-md hover:bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer">
            <ZoomIn className="w-4 h-4 cursor-pointer" />
          </div>
          <div className="w-8 h-8 rounded-md hover:bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer">
            <ZoomOut className="w-4 h-4 cursor-pointer" />
          </div>
      </div>

      <div className="w-8 h-[1px] border border-gray-800 my-4" />

      {/* 3. SPACES SECTION */}
      <div className="flex flex-col items-center w-full mb-2">
        <span className="text-[8px] font-bold tracking-widest text-gray-500 mb-3">
          SPACES
        </span>
        <div className="flex flex-col items-center gap-3">
          {/* Active Square Style */}
          <div className="w-8 h-8 rounded-md bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer hover:bg-blue-600/30">
            <Activity className="w-4 h-4 text-blue-500" />
          </div>
          <div className="w-8 h-8 rounded-md hover:bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer">
            <Code2 className="w-4 h-4 cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="w-8 h-[1px] border border-gray-800 my-4" />

      {/* 4. PANELS SECTION */}
      <div className="flex flex-col items-center w-full">
        <span className="text-[8px] font-bold tracking-widest text-gray-500 mb-3">
          PANELS
        </span>
        <div className="flex flex-col items-center gap-3">
          {/* All Panel items are in boxes in the image */}
          <div className="w-8 h-8 rounded-md bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer hover:bg-blue-600/30">
            <ArrowUpDown className="w-4 h-4 text-blue-500" />
          </div>
          <div className="w-8 h-8 rounded-md bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer hover:bg-blue-600/30">
            <LayoutGrid className="w-4 h-4 text-blue-500" />
          </div>
          <div className="w-8 h-8 rounded-md bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer hover:bg-blue-600/30">
            <Database className="w-4 h-4 text-blue-500" />
          </div>
        </div>
      </div>

      {/* 5. BOTTOM UTILITIES */}
      <div className="flex flex-col items-center gap-3 mt-4 mb-2">
        <div className="w-8 h-8 rounded-md hover:bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer">
            <HelpCircle className="w-4 h-4 cursor-pointer" />
          </div>
          <div className="w-8 h-8 rounded-md hover:bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer">
            <Wifi className="w-4 h-4 cursor-pointer text-green-400" />
          </div>
          <div className="w-8 h-8 rounded-md hover:bg-[#161b2c] flex items-center justify-center border border-white/5 cursor-pointer">
            <Settings className="w-4 h-4 cursor-pointer" />
          </div>
        
        {/* Profile/Dollar Action */}
        <div className="w-8 h-8 rounded-full bg-[#4c6ef5] flex items-center justify-center cursor-pointer shadow-lg hover:brightness-110 transition-all">
          <DollarSign className="w-4 h-4 text-white" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;