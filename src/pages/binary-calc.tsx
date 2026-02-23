import { useEffect, useState } from "react";
import type { ModeType } from "../types/mode-type";
import HeaderPage from "./components/header";
import InputCard from "../components/input-card";
import { GetPlaceholderMethod } from "../functions/get-placeholder-method";
import { Convert } from "../functions/convert";
import { ArrowRightLeft, Eraser } from "lucide-react";
import ToastMessage from "../components/toast-message";

export default function BinaryCalcPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [fromMode, setFromMode] = useState<ModeType>("text");
  const [toMode, setToMode] = useState<ModeType>("binary");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const result = Convert(input, fromMode, toMode);
    setOutput(result);
  }, [input, fromMode, toMode]);

  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  const handleSwitchMode = () => {
    setFromMode(toMode);
    setToMode(fromMode);
    setInput(output);
    setOutput(input);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };
  return (
    <div className="h-screen bg-gray-800 text-slate-100">
      {showToast && <ToastMessage message="Copied to clipboard" />}

      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 flex-1 h-full content-center-safe">
        <HeaderPage />
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-6 items-start">
          <InputCard
            input={input}
            setInput={setInput}
            mode={fromMode}
            setMode={setFromMode}
            handleCopy={handleCopy}
            getPlaceholder={(mode) => {
              return GetPlaceholderMethod(mode);
            }}
          />

          <div className="flex lg:flex-col items-center justify-center gap-3 py-4 h-full">
            <button
              onClick={handleSwitchMode}
              className="w-14 h-14 flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-600 text-slate-100 transition-all shadow-lg shadow-emerald-500/25"
            >
              <ArrowRightLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleClear}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-red-400 transition-all"
              title="Limpiar"
            >
              <Eraser className="w-5 h-5" />
            </button>
          </div>

          <InputCard
            input={output}
            setInput={setOutput}
            mode={toMode}
            setMode={setToMode}
            handleCopy={handleCopy}
            getPlaceholder={(mode) => {
              return GetPlaceholderMethod(mode);
            }}
          />
        </div>
      </div>
    </div>
  );
}
