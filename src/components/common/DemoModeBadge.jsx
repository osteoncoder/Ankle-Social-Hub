import React, { useState } from 'react';
import { Sparkles, RefreshCw, Database, Layers } from 'lucide-react';
import { useHub } from '../../context/HubContext';

export default function DemoModeBadge() {
  const { dataViewMode, setDataViewMode, triggerSkeletonRefresh, resetDemoWorkspace } = useHub();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
          dataViewMode === 'demo'
            ? 'bg-[#FFF3EB] text-[#C2410C] border-[#FDD8C1] hover:bg-[#FFE9DA]'
            : 'bg-[#EAF7FF] text-[#0369A1] border-[#BFE6FF] hover:bg-[#DCF0FF]'
        }`}
        title="Inspect Demo vs Clean Account State"
      >
        <span
          className={`w-2 h-2 rounded-full ${
            dataViewMode === 'demo' ? 'bg-[#F98748] animate-pulseSoft' : 'bg-[#38B6FF]'
          }`}
        />
        <span className="hidden sm:inline">
          {dataViewMode === 'demo' ? 'Demo Data' : 'Clean State'}
        </span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-[#ECE8E4] shadow-floatTip p-4 z-40 animate-fadeUp">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-[#FFF2EA] text-[#F98748] flex items-center justify-center">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#18181B]">Frontend Demo Environment</p>
                <p className="text-[11px] text-[#71717A]">No live OAuth or external API publishing</p>
              </div>
            </div>
            <p className="text-[11.5px] text-[#52525B] leading-relaxed mb-3">
              Metrics, connected accounts, and publishing actions use clearly-labelled{' '}
              <strong className="text-[#18181B]">Ankle Gaming demo data</strong> stored locally in your browser.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-2.5">
              <button
                type="button"
                onClick={() => {
                  setDataViewMode('demo');
                  triggerSkeletonRefresh(450);
                  setOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-all ${
                  dataViewMode === 'demo'
                    ? 'bg-[#FFF4EC] border-[#F98748] text-[#9A3412]'
                    : 'bg-[#FAF9F7] border-[#ECE9E5] text-[#52525B] hover:bg-zinc-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 mb-1 text-[#F98748]" />
                Demo Dataset
              </button>
              <button
                type="button"
                onClick={() => {
                  setDataViewMode('sandbox_empty');
                  triggerSkeletonRefresh(450);
                  setOpen(false);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-all ${
                  dataViewMode === 'sandbox_empty'
                    ? 'bg-[#EAF7FF] border-[#38B6FF] text-[#075985]'
                    : 'bg-[#FAF9F7] border-[#ECE9E5] text-[#52525B] hover:bg-zinc-100'
                }`}
              >
                <Layers className="w-3.5 h-3.5 mb-1 text-[#38B6FF]" />
                Empty Account
              </button>
            </div>
            <div className="flex items-center justify-between pt-2.5 border-t border-[#F2EFEA]">
              <button
                type="button"
                onClick={() => {
                  triggerSkeletonRefresh(750);
                  setOpen(false);
                }}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#52525B] hover:text-[#18181B]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Preview Skeletons
              </button>
              <button
                type="button"
                onClick={() => {
                  resetDemoWorkspace();
                  setOpen(false);
                }}
                className="text-[11.5px] font-semibold text-[#F98748] hover:text-[#EA6A24]"
              >
                Reset Demo Data
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
