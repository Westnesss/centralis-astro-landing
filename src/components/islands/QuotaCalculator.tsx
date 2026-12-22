import { useMemo, useState } from "react";

interface PlanEstimate {
  name: string;
  limitGb: number;
  description: string;
}

const PLANS: PlanEstimate[] = [
  {
    name: "Student Free",
    limitGb: 5,
    description: "Ideal for individual coursework and small study groups.",
  },
  {
    name: "Project Team",
    limitGb: 25,
    description: "Balanced quota for multi-semester engineering teams and RAG indexing.",
  },
  {
    name: "Department Lab",
    limitGb: 100,
    description: "High-capacity workspace for full faculty cohorts and shared archives.",
  },
];

// Interactive React island (mounted with client:visible in index.astro)
export default function QuotaCalculator() {
  const [students, setStudents] = useState<number>(20);
  const [pdfsPerStudent, setPdfsPerStudent] = useState<number>(12);
  const [avgSizeMb, setAvgSizeMb] = useState<number>(6);
  const [enableEmbeddings, setEnableEmbeddings] = useState<boolean>(true);

  const estimate = useMemo(() => {
    const rawMb = students * pdfsPerStudent * avgSizeMb;
    // Vector embeddings and chunk metadata add ~25% storage overhead
    const vectorMb = enableEmbeddings ? rawMb * 0.25 : 0;
    const totalGb = (rawMb + vectorMb) / 1024;

    const recommended =
      PLANS.find((plan) => totalGb <= plan.limitGb) ?? PLANS[PLANS.length - 1];
    const utilization = Math.min(100, Math.round((totalGb / recommended.limitGb) * 100));

    return {
      totalDocs: students * pdfsPerStudent,
      rawGb: rawMb / 1024,
      vectorGb: vectorMb / 1024,
      totalGb,
      recommended,
      utilization,
      exceedsMax: totalGb > PLANS[PLANS.length - 1].limitGb,
    };
  }, [students, pdfsPerStudent, avgSizeMb, enableEmbeddings]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-xl sm:p-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Interactive React Island
          </span>
          <h3 className="mt-1 text-2xl font-bold text-slate-100">
            Workspace Quota Simulator
          </h3>
        </div>
        <span className="inline-flex w-fit rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
          Hydrated with client:visible
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Controls */}
        <div className="space-y-5">
          <div>
            <label htmlFor="students-range" className="mb-1 flex justify-between text-sm font-medium text-slate-300">
              <span>Active members</span>
              <span className="text-indigo-400">{students}</span>
            </label>
            <input
              id="students-range"
              type="range"
              min={1}
              max={150}
              value={students}
              onChange={(e) => setStudents(Number(e.target.value))}
              className="w-full cursor-pointer accent-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="pdfs-range" className="mb-1 flex justify-between text-sm font-medium text-slate-300">
              <span>Documents per member</span>
              <span className="text-indigo-400">{pdfsPerStudent}</span>
            </label>
            <input
              id="pdfs-range"
              type="range"
              min={1}
              max={60}
              value={pdfsPerStudent}
              onChange={(e) => setPdfsPerStudent(Number(e.target.value))}
              className="w-full cursor-pointer accent-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="size-range" className="mb-1 flex justify-between text-sm font-medium text-slate-300">
              <span>Average file size (MB)</span>
              <span className="text-indigo-400">{avgSizeMb} MB</span>
            </label>
            <input
              id="size-range"
              type="range"
              min={1}
              max={40}
              value={avgSizeMb}
              onChange={(e) => setAvgSizeMb(Number(e.target.value))}
              className="w-full cursor-pointer accent-indigo-500"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={enableEmbeddings}
              onChange={(e) => setEnableEmbeddings(e.target.checked)}
              className="h-4 w-4 accent-indigo-500"
            />
            <span>Include ChromaDB vector index overhead (+25%)</span>
          </label>
        </div>

        {/* Summary Output */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Estimated Storage Needed
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-slate-100">
              {estimate.totalGb.toFixed(2)} <span className="text-xl font-medium text-indigo-400">GB</span>
            </p>

            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${estimate.utilization}%` }}
                aria-label="Quota utilization"
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {estimate.utilization}% of the{" "}
              <span className="font-semibold text-slate-200">
                {estimate.recommended.name} ({estimate.recommended.limitGb} GB)
              </span>{" "}
              tier.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-sm">
              <div>
                <dt className="text-slate-400">Total documents</dt>
                <dd className="mt-0.5 font-semibold text-slate-100">{estimate.totalDocs}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Vector index</dt>
                <dd className="mt-0.5 font-semibold text-slate-100">
                  {estimate.vectorGb.toFixed(2)} GB
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-4">
            <p className="text-sm font-semibold text-indigo-300">
              Recommended Tier: {estimate.recommended.name}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {estimate.exceedsMax
                ? "Your estimate exceeds 100 GB. Consider enabling archival policies or contacting your faculty admin."
                : estimate.recommended.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
