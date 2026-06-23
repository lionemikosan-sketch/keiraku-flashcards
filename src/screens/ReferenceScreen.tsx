import { Info } from 'lucide-react';
import { MERIDIANS, MERIDIAN_ORDER } from '@/data/meridians';
import { buildMatrix, MATRIX_COLUMNS, CATEGORY_META, CATEGORY_ACCENT } from '@/data/attributeGroups';
import { MERIDIAN_HEX } from '@/lib/format';
import { Panel } from '@/components/ui/Panel';

const matrix = buildMatrix();

export function ReferenceScreen() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-paper">要穴表</h1>
      <p className="mt-1 text-sm text-paper/45">
        四肢末端（肘・膝から先）の要穴を、経絡 × 要穴で一覧。記憶の地図として使ってください。
      </p>

      <Panel className="mt-6 !p-0 overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 min-w-[116px] whitespace-nowrap bg-ink-850 px-4 py-3 text-left text-[11px] font-semibold tracking-wider text-paper/40">
                  経絡
                </th>
                {MATRIX_COLUMNS.map((cat) => (
                  <th key={cat} className="min-w-[92px] px-3 py-3 text-center">
                    <div
                      className="font-display text-base font-semibold"
                      style={{ color: CATEGORY_ACCENT[cat] }}
                    >
                      {CATEGORY_META[cat].short}
                    </div>
                    <div className="mt-0.5 text-[10px] text-paper/35">{cat}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MERIDIAN_ORDER.map((mid) => {
                const m = MERIDIANS[mid];
                const hex = MERIDIAN_HEX[mid];
                return (
                  <tr key={mid} className="border-t border-white/5">
                    <th
                      className="sticky left-0 z-10 min-w-[116px] whitespace-nowrap bg-ink-850 px-4 py-4 text-left align-middle"
                      style={{ boxShadow: `inset 3px 0 0 ${hex}` }}
                    >
                      <div className="font-display text-base font-semibold text-paper">{m.shortName}</div>
                      <div className="mt-0.5 text-[10px] text-paper/35">{m.limbGroup} · {m.element}</div>
                    </th>
                    {MATRIX_COLUMNS.map((cat) => {
                      const cell = matrix[mid][cat];
                      return (
                        <td key={cat} className="px-2 py-3 text-center align-middle">
                          {cell && cell.length ? (
                            <div className="flex flex-col items-center gap-1.5">
                              {cell.map((a) => (
                                <div key={a.code} className="leading-tight">
                                  <div className="font-display text-[15px] font-semibold text-paper">
                                    {a.pointName}
                                  </div>
                                  <div className="text-[9.5px] text-paper/35">
                                    {a.code}
                                    {a.detail ? ` · ${a.detail}` : ''}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <span className="text-paper/15">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="mt-5 grid gap-4">
        <Panel inset>
          <div className="flex items-start gap-2.5 text-[13px] leading-relaxed text-paper/55">
            <Info size={16} className="mt-0.5 shrink-0 text-paper/40" />
            <p>
              五兪穴の五行は、<span className="text-paper/80">陰経（心包・肝）が井=木</span>から、
              <span className="text-paper/80">陽経（三焦・胆）が井=金</span>から始まります。セル内の小さな表記が五行・奇経・腑です。
            </p>
          </div>
        </Panel>
        <Panel inset>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-paper/55">
            {MERIDIAN_ORDER.map((mid) => (
              <span key={mid} className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: MERIDIAN_HEX[mid] }} />
                {MERIDIANS[mid].fullName}
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
