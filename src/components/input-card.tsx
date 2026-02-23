import { Copy } from "lucide-react";
import { MODES } from "../constants/mode";
import type { ModeType } from "../types/mode-type";

interface InputCardProps {
  input: string;
  setInput: (value: string) => void;
  mode: ModeType;
  setMode: (mode: ModeType) => void;
  handleCopy: (text: string, type: "input" | "output") => void;
  getPlaceholder: (mode: string) => string;
}

export default function InputCard(props: InputCardProps) {
  const { input, setInput, mode, setMode, handleCopy, getPlaceholder } =
    props;

  return (
    <div className="bg-slate-700 rounded-2xl p-5 md:p-6 border border-slate-600">
      <div className="flex items-center justify-between mb-4">
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as ModeType)}
          className="bg-slate-700 text-slate-100 border border-slate-500 rounded p-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
          id="mode-select"
        >
          {MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-300">{input.length} chars</span>
          <button
            onClick={() => handleCopy(input, "input")}
            disabled={!input}
            className="p-2 rounded-lg text-slate-300 hover:text-emerald-400 hover:bg-gray-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="copy"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={getPlaceholder(mode)}
        className="w-full h-48 md:h-64 p-4 rounded-xl bg-gray-800 border border-slate-700 text-slate-100 placeholder-slate-600 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
      />
    </div>
  );
}
