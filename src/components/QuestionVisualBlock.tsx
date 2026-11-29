import React from 'react';
import { ArrowRight } from 'lucide-react';
import { QuestionVisual } from '../types';

interface QuestionVisualBlockProps {
  visual?: QuestionVisual;
}

export const QuestionVisualBlock: React.FC<QuestionVisualBlockProps> = ({ visual }) => {
  if (!visual) return null;

  if (visual.type === 'table') {
    return (
      <div className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-2.5">
        <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
          {visual.title}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border-collapse border-2 border-[#3a3126] bg-white">
            <thead>
              <tr className="bg-[#ece6d8]">
                {visual.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="border border-[#3a3126] px-3 py-2 text-left font-bold text-[#1f1a14]"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#faf8f3]' : 'bg-white'}>
                  {row.map((cell, cIdx) => {
                    const isHighlighted =
                      visual.highlightCell &&
                      visual.highlightCell.row === rIdx &&
                      visual.highlightCell.col === cIdx;
                    return (
                      <td
                        key={cIdx}
                        className={`border border-[#cfc6b4] px-3 py-2 font-mono-tabular ${
                          isHighlighted
                            ? 'bg-[#fef3c7] border-[#b45309] font-bold text-[#78350f]'
                            : 'text-[#1f1a14]'
                        }`}
                      >
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (visual.type === 'color-mix') {
    return (
      <div className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-3">
        <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
          {visual.title}
        </p>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 bg-white border-2 border-[#3a3126] px-3 py-2">
            <span
              className="w-6 h-6 border-2 border-[#3a3126] shrink-0"
              style={{ backgroundColor: visual.leftHex }}
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-bold text-[#1f1a14]">
              {visual.leftLabel}
            </span>
          </div>

          <span className="font-pixel text-base text-[#1f1a14]">+</span>

          <div className="flex items-center gap-2 bg-white border-2 border-[#3a3126] px-3 py-2">
            <span
              className="w-6 h-6 border-2 border-[#3a3126] shrink-0"
              style={{ backgroundColor: visual.rightHex }}
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-bold text-[#1f1a14]">
              {visual.rightLabel}
            </span>
          </div>

          <span className="font-pixel text-base text-[#1f1a14]">=</span>

          <div className="flex items-center gap-2 bg-[#fef3c7] border-2 border-[#b45309] px-3 py-2">
            <span
              className="w-6 h-6 border-2 border-[#3a3126] shrink-0 flex items-center justify-center font-bold text-xs text-[#1f1a14]"
              style={{ backgroundColor: visual.resultHex || '#ffffff' }}
            >
              {!visual.resultHex ? '?' : ''}
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#78350f]">
              {visual.resultLabel}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (visual.type === 'flow') {
    return (
      <div className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-3">
        <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
          {visual.title}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {visual.steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div
                className={`px-3 py-2 border-2 text-xs sm:text-sm font-semibold ${
                  step.isUnknown
                    ? 'bg-[#fef3c7] border-[#b45309] text-[#78350f] font-bold'
                    : 'bg-white border-[#3a3126] text-[#1f1a14]'
                }`}
              >
                <span className="font-mono-tabular mr-1.5 text-[#5b5245]">{idx + 1}.</span>
                <span>{step.label}</span>
              </div>
              {idx < visual.steps.length - 1 && (
                <ArrowRight className="w-4 h-4 text-[#5b5245] shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'lines') {
    return (
      <div className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-2.5">
        <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
          {visual.title}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="bg-white border-2 border-[#cfc6b4] p-2.5 text-center space-y-1.5">
            <svg viewBox="0 0 100 32" className="w-full h-8" aria-label="Contoh Garis Lurus">
              <line x1="10" y1="16" x2="90" y2="16" stroke="#1f1a14" strokeWidth="4" />
            </svg>
            <p className="text-xs font-semibold text-[#1f1a14]">Garis Lurus</p>
          </div>
          <div className="bg-white border-2 border-[#cfc6b4] p-2.5 text-center space-y-1.5">
            <svg viewBox="0 0 100 32" className="w-full h-8" aria-label="Contoh Garis Lengkung">
              <path
                d="M 10 24 Q 50 2 90 24"
                fill="none"
                stroke="#15803d"
                strokeWidth="4"
              />
            </svg>
            <p className="text-xs font-semibold text-[#1f1a14]">Garis Lengkung</p>
          </div>
          <div className="bg-white border-2 border-[#cfc6b4] p-2.5 text-center space-y-1.5">
            <svg viewBox="0 0 100 32" className="w-full h-8" aria-label="Contoh Garis Zig-Zag">
              <polyline
                points="10,24 26,8 42,24 58,8 74,24 90,8"
                fill="none"
                stroke="#b45309"
                strokeWidth="4"
              />
            </svg>
            <p className="text-xs font-semibold text-[#1f1a14]">Garis Zig-Zag</p>
          </div>
          <div className="bg-white border-2 border-[#cfc6b4] p-2.5 text-center space-y-1.5">
            <svg viewBox="0 0 100 32" className="w-full h-8" aria-label="Contoh Garis Putus-putus">
              <line
                x1="10"
                y1="16"
                x2="90"
                y2="16"
                stroke="#1d4ed8"
                strokeWidth="4"
                strokeDasharray="8 6"
              />
            </svg>
            <p className="text-xs font-semibold text-[#1f1a14]">Putus-putus</p>
          </div>
        </div>
      </div>
    );
  }

  if (visual.type === 'shapes') {
    return (
      <div className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-2.5">
        <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
          {visual.title}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white border-2 border-[#cfc6b4] p-3 space-y-2">
            <p className="text-xs font-bold text-[#15803d]">Bentuk Geometris (Teratur)</p>
            <div className="flex items-center justify-around">
              <svg viewBox="0 0 40 40" className="w-10 h-10" aria-label="Persegi">
                <rect x="6" y="6" width="28" height="28" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
              </svg>
              <svg viewBox="0 0 40 40" className="w-10 h-10" aria-label="Segitiga">
                <polygon points="20,6 34,34 6,34" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
              </svg>
              <svg viewBox="0 0 40 40" className="w-10 h-10" aria-label="Lingkaran">
                <circle cx="20" cy="20" r="14" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
              </svg>
            </div>
            <p className="text-[11px] text-[#5b5245]">Persegi · Segitiga · Lingkaran</p>
          </div>
          <div className="bg-white border-2 border-[#cfc6b4] p-3 space-y-2">
            <p className="text-xs font-bold text-[#b45309]">Bentuk Organik (Alami/Bebas)</p>
            <div className="flex items-center justify-around">
              <svg viewBox="0 0 40 40" className="w-10 h-10" aria-label="Daun">
                <path
                  d="M20 5 C31 11, 33 26, 20 35 C7 26, 9 11, 20 5 Z"
                  fill="#dcfce7"
                  stroke="#15803d"
                  strokeWidth="2.5"
                />
                <line x1="20" y1="8" x2="20" y2="33" stroke="#15803d" strokeWidth="2" />
              </svg>
              <svg viewBox="0 0 48 40" className="w-12 h-10" aria-label="Awan">
                <path
                  d="M12 30 H37 C41 30 43 26 42 22 C41 19 38 18 35 18 C34 12 28 9 22 11 C17 12 15 16 14 19 C10 19 7 22 7 25 C7 28 9 30 12 30 Z"
                  fill="#f4f1ea"
                  stroke="#5b5245"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
            <p className="text-[11px] text-[#5b5245]">Daun · Awan · Lekukan Alam</p>
          </div>
        </div>
      </div>
    );
  }

  if (visual.type === 'floorplan') {
    return (
      <div className="bg-[#faf8f3] border-2 border-[#3a3126] p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-[#1f1a14] uppercase tracking-wide">
            {visual.title}
          </p>
          {visual.compassNote && (
            <p className="text-[11px] font-mono-tabular font-semibold text-[#15803d]">
              {visual.compassNote}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#ece6d8] p-2.5 border-2 border-[#3a3126]">
          {visual.rooms.map((room, idx) => (
            <div
              key={idx}
              className={`p-3 border-2 text-center text-xs font-bold ${
                room.highlight
                  ? 'bg-[#fef3c7] border-[#b45309] text-[#78350f]'
                  : 'bg-white border-[#3a3126] text-[#1f1a14]'
              }`}
            >
              {room.label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
