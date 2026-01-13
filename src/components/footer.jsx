import { Grid, ChevronDown, Info } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#101013] text-gray-400 rounded-2xl p-4">

      {/* ===== Top Bar ===== */}
      <div className="flex items-center justify-between mb-4">

        {/* Left Tabs */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-white font-semibold">
            Positions
            <span className="bg-[#1a1c22] px-2 py-[2px] rounded text-xs">0</span>
          </div>

          <div className="flex items-center gap-2">
            Pending
            <span className="bg-[#1a1c22] px-2 py-[2px] rounded text-xs">0</span>
          </div>

          <div className="text-gray-500 cursor-pointer hover:text-gray-300">
            Closed Positions
          </div>
        </div>

        {/* Right Metrics */}
        <div className="flex items-center gap-10 text-xs">
          {[
            { label: "BALANCE", value: "$0.00" },
            { label: "PROFIT & LOSS", value: "$0.00" },
            { label: "EQUITY", value: "$0.00" },
            { label: "MARGIN USED", value: "$0.00" },
            { label: "MARGIN AVAILABLE", value: "$0.00" },
          ].map((item, i) => (
            <div key={i} className="text-right">
              <p className="uppercase text-gray-500">{item.label}</p>
              <p className="text-white text-sm">{item.value}</p>
            </div>
          ))}

          <div className="text-right">
            <div className="flex items-center gap-1 justify-end">
              <span className="uppercase text-gray-500">MARGIN LEVEL</span>
              <Info className="w-3 h-3" />
            </div>
            <p className="text-white text-sm">0.00%</p>
          </div>

          {/* Close All */}
          <button className="flex items-center gap-2 bg-[#111217] border border-[#1e2027] px-3 py-1.5 rounded-md text-xs text-gray-300 hover:bg-[#1a1c22]">
            Close All
            <ChevronDown className="w-3 h-3" />
          </button>

          <Grid className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white" />
        </div>
      </div>

      {/* ===== Table Header ===== */}
      <div className="grid grid-cols-[1.2fr_0.6fr_0.6fr_1fr_1fr_1fr_0.8fr_0.8fr_1fr_0.6fr_0.6fr_1fr_1fr_0.8fr] gap-4 text-xs text-gray-500 border-b border-[#1a1c22] pb-3">
        {[
          "Instrument",
          "Side",
          "Size",
          "Entry / Market",
          "Stop Loss",
          "Take Profit",
          "Margin",
          "Exposure",
          "Created At (EET)",
          "Fee",
          "Swaps",
          "Profit & Loss",
          "Position ID",
          "Actions",
        ].map((head, i) => (
          <div key={i}>{head}</div>
        ))}
      </div>

      {/* ===== Empty State ===== */}
      <div className="flex items-center justify-center h-40 text-sm text-gray-500">
        No open positions
      </div>
    </footer>
  );
};

export default Footer;
