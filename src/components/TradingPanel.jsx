import { 
  ArrowRightLeft, 
  ChevronUp, 
  AlertTriangle, 
  Minus, 
  Plus 
} from "lucide-react";

const TradingPanel = () => {
  return (
    <div className="bg-[#0f1115] text-white p-4 rounded-xl w-full max-w-lg font-sans border border-white/5">
      {/* Top Header / Tabs */}
      <div className="flex items-center gap-2 mb-2">
        {/* Symbol Icon Placeholder */}
        <div className="flex items-center gap-2 mr-2">
          <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold">M</div>
          <span className="text-gray-400 font-bold text-sm tracking-tight">XMRU</span>
        </div>

        <button className="flex items-center gap-2 bg-transparent border border-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-white/5 transition-colors">
          MARKET <ArrowRightLeft size={14} />
        </button>

        <button className="bg-[#1a1d23] px-4 py-2 rounded-lg text-xs font-bold text-gray-300">RISK</button>
        <button className="bg-[#1a1d23] px-4 py-2 rounded-lg text-xs font-bold text-gray-300">SL</button>
        <button className="bg-[#1a1d23] px-4 py-2 rounded-lg text-xs font-bold text-gray-300">TP</button>

        <button className="ml-auto bg-[#1a1d23] p-2 rounded-lg">
          <ChevronUp size={16} className="text-gray-300" />
        </button>
      </div>

      <div className="w-full h-px bg-gray-800/50 mb-2" />

      {/* Margin Info Section */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="bg-red-500/10 p-1.5 rounded-full border border-red-500/20">
          <AlertTriangle size={14} className="text-red-400" />
        </div>
        
        <div className="text-xs">
          <span className="text-gray-500 font-medium">Init. Margin: </span>
          <span className="text-white font-bold">~$2.02</span>
          <span className="text-gray-500 ml-1">(∞)</span>
        </div>

        <div className="bg-red-500/10 p-1.5 rounded-full border border-red-500/20">
          <AlertTriangle size={14} className="text-red-400" />
        </div>
      </div>

      {/* Input Area */}
      <div className="grid grid-cols-[1fr_2fr_1fr] gap-2 items-center">
        {/* Sell Button */}
        <button className="bg-[#16181e] flex flex-col items-center justify-center py-3 rounded-xl border border-transparent hover:border-gray-700">
          <span className="text-gray-400 text-xs font-semibold">670.09</span>
          <span className="text-[10px] text-gray-600 font-bold tracking-widest">SELL</span>
        </button>

        {/* Amount Selector */}
        <div className="flex items-center justify-between bg-[#0b0c10] border border-gray-800 rounded-xl px-4 py-3 h-full">
          <button className="text-gray-500 hover:text-white"><Minus size={18} /></button>
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold">0.01</span>
            <span className="text-[10px] text-gray-600 font-bold tracking-widest">lots</span>
          </div>
          <button className="text-gray-500 hover:text-white"><Plus size={18} /></button>
        </div>

        {/* Buy Button */}
        <button className="bg-[#16181e] flex flex-col items-center justify-center py-3 rounded-xl border border-transparent hover:border-gray-700">
          <span className="text-gray-400 text-xs font-semibold">673.63</span>
          <span className="text-[10px] text-gray-600 font-bold tracking-widest">BUY</span>
        </button>
      </div>
    </div>
  );
};

export default TradingPanel;