import React, { useState } from 'react';
import { Trophy, Check, Sparkles } from 'lucide-react';
import Modal from './Modal';
import { useHub } from '../../context/HubContext';

const PLANS = [
  {
    id: 'Creator',
    name: 'Creator Pod',
    price: '$19',
    desc: 'For solo streamers & indie creators',
    perks: ['5 Social Channels', '100 Scheduled Posts / mo', 'Optimal Posting Heatmap'],
  },
  {
    id: 'Studio Pro (Demo)',
    name: 'Studio Pro',
    price: '$49',
    featured: true,
    desc: 'Built for Ankle Gaming pods & multi-brand teams',
    perks: ['Unlimited Queued Posts', 'All 5 Platforms + GBP Offers', 'Sentiment & CSV Exports', 'Team Approval Workflow'],
  },
  {
    id: 'Publisher Scale',
    name: 'Publisher Enterprise',
    price: '$129',
    desc: 'For global esports leagues & agencies',
    perks: ['25+ Regional Handles', 'Custom Webhook & BI Sync', 'Dedicated SLA & Audit Logs'],
  },
];

export default function UpgradeModal() {
  const { isUpgradeOpen, setIsUpgradeOpen, user, updateUser } = useHub();
  const [selected, setSelected] = useState(user.plan || 'Studio Pro (Demo)');

  return (
    <Modal
      isOpen={isUpgradeOpen}
      onClose={() => setIsUpgradeOpen(false)}
      title="Ankle Social Hub Workspace Plans"
      subtitle="Frontend plan preview — no billing or payment card is processed in demo mode"
      maxWidth="max-w-2xl"
      footer={
        <>
          <button
            type="button"
            onClick={() => setIsUpgradeOpen(false)}
            className="btn-soft px-4 py-2 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              updateUser({ plan: `${selected}` });
              setIsUpgradeOpen(false);
            }}
            className="btn-coral px-5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Activate {selected} (Demo)
          </button>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {PLANS.map((p) => {
          const active = selected.includes(p.name);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(`${p.name} (Demo)`)}
              className={`p-4 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                active
                  ? 'promo-aurora-card border-[#F98748] ring-2 ring-[#F98748]/20'
                  : 'bg-white border-[#EFECE9] hover:border-[#DEDAD4]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#18181B]">{p.name}</span>
                  {p.featured && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFF1E8] text-[#EA6A24]">
                      Popular
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-2xl font-extrabold text-[#18181B]">{p.price}</span>
                  <span className="text-xs text-[#71717A]">/mo</span>
                </div>
                <p className="text-[11.5px] text-[#71717A] mb-3">{p.desc}</p>
                <ul className="space-y-1.5">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-1.5 text-[11.5px] text-[#3F3F46]">
                      <Check className="w-3.5 h-3.5 text-[#22A958] shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EFECE9] flex items-center gap-1.5 text-[11px] font-semibold text-[#F98748]">
                <Trophy className="w-3.5 h-3.5" />
                {active ? 'Selected Plan' : 'Choose Plan'}
              </div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
