import React, { useRef } from "react";
import {
  Search,
  Star,
  ChevronDown,
} from "lucide-react";
import TradingPanel from "./TradingPanel";

const data = [
  {
    symbol: "XMRUSD",
    bid: "673.77",
    ask: "677.20",
    spread: "343",
    leverage: "33",
    color: "bg-[#1f2a55]",
  },
  {
    symbol: "BTCUSD",
    bid: "92,117.15",
    ask: "92,145.65",
    spread: "2850",
    leverage: "33",
  },
  {
    symbol: "ETHEUR",
    bid: "2,681.85",
    ask: "2,684.35",
    spread: "250",
    leverage: "33",
  },
];

const TradingInstruments = () => {
  const scrollRef = useRef(null);

  return (
    <div className=" bg-black text-white w-full max-w-lg">

      <div className="bg-[#0F0F0F] p-2 rounded-2xl mb-2">
         {/* TOP BAR */}
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-[#141922] px-2 py-1.5 rounded-lg">
          <Search size={12} className="text-gray-400" />
        </div>

        <input
          placeholder="Search..."
          className="bg-[#141922] px-4 py-1.5 rounded-lg text-xs w-48 outline-none"
        />

        <div className="bg-[#141922] px-4 py-1.5 rounded-lg flex items-center gap-2 w-48">
          <span className="text-xs">All</span>
          <ChevronDown size={12} />
        </div>

        <Star size={12} className="text-gray-400 ml-auto" />
      </div>

      {/* TABLE */}
      <div className="relative">

        {/* HEADER */}
        <div className="flex text-xs text-gray-400 mb-2">
          <div className="w-30 shrink-0 px-3">Instruments</div>

          <div className="flex-1 overflow-hidden">
            <div className="flex min-w-[520px]">
              <div className="w-22 px-3">Bid</div>
              <div className="w-22 px-3">Ask</div>
              <div className="w-22 px-3">Spread</div>
              <div className="w-22 px-3">Leverage</div>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="flex">
          {/* FIXED COLUMN */}
          <div className="w-30 shrink-0 space-y-1">
            {data.map((row, i) => (
              <div
                key={i}
                className={`px-3 py-3 rounded-l-lg ${
                  row.color || "hover:bg-[#141922]"
                }`}
              >
                <div className="font-semibold text-xs">{row.symbol}</div>
              </div>
            ))}
          </div>

          {/* SCROLLABLE ALL ROWS */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-x-auto scrollbar-thin scrollbar-thumb-[#374151] "
          >
            <div className="min-w-[400px] space-y-1">
              {data.map((row, i) => (
                <div
                  key={i}
                  className={`flex py-3 rounded-r-lg ${
                    row.color || "hover:bg-[#141922]"
                  }`}
                >
                  <div className="w-22 px-3 text-green-400 text-xs">{row.bid}</div>
                  <div className="w-22 px-3 text-green-400 text-xs">{row.ask}</div>
                  <div className="w-22 px-3 text-xs">{row.spread}</div>
                  <div className="w-22 px-3 text-xs">{row.leverage}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>

     

      {/* ORDER PANEL */}
      <TradingPanel />
    </div>
  );
};

export default TradingInstruments;
