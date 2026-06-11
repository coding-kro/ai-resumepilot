import { ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import { useState } from "react";

const QuestionCard = ({ q }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-4 px-5 text-left hover:bg-white/2 transition-colors"
      >
        <div className="flex gap-3 items-start">
          <span className="text-xs font-bold text-indigo-400 mt-0.5">
            Q{q.id}
          </span>
          <div>
            <p className="text-sm text-white/80 leading-relaxed">
              {q.question}
            </p>
            <span className="text-[10px] text-white/25 uppercase tracking-widest mt-1 block">
              {q.category}
            </span>
          </div>
        </div>
        {open ? (
          <ChevronUp size={14} className="text-white/30 shrink-0 mt-1" />
        ) : (
          <ChevronDown size={14} className="text-white/30 shrink-0 mt-1" />
        )}
        {open && (
          <div className="px-5 pb-4 flex items-start gap-2 border-t border-white/6 pt-3">
            <Lightbulb size={13} className="text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-white/45 leading-relaxed">{q.hint}</p>
          </div>
        )}
      </button>
    </div>
  );
};

export default QuestionCard;
