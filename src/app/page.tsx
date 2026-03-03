"use client";

import { useState } from "react";

const PROJECT_TYPES = [
  "Deck or Patio",
  "Fence",
  "Garage (new or addition)",
  "Home Addition",
  "Kitchen Remodel",
  "Bathroom Remodel",
  "Basement Finish",
  "Roof Replacement",
  "Window/Door Replacement",
  "HVAC Installation",
  "Electrical Panel Upgrade",
  "Plumbing Work",
  "Solar Panel Installation",
  "Shed / Accessory Structure",
  "Swimming Pool",
  "Driveway",
  "New Construction",
];

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

interface PermitResult {
  permitRequired: boolean;
  confidence: "high" | "medium" | "low";
  summary: string;
  checklist: string[];
  scopeTemplate: string;
  requiredDocs: string[];
  tips: string[];
  disclaimer: string;
}

function generatePermitResult(project: string, state: string, description: string): PermitResult {
  const alwaysPermit = [
    "Garage (new or addition)", "Home Addition", "New Construction",
    "Swimming Pool", "Solar Panel Installation", "Electrical Panel Upgrade",
    "HVAC Installation", "Basement Finish",
  ];
  const usuallyPermit = [
    "Deck or Patio", "Kitchen Remodel", "Bathroom Remodel",
    "Plumbing Work", "Roof Replacement",
  ];

  let permitRequired = false;
  let confidence: "high" | "medium" | "low" = "medium";

  if (alwaysPermit.includes(project)) {
    permitRequired = true;
    confidence = "high";
  } else if (usuallyPermit.includes(project)) {
    permitRequired = true;
    confidence = "medium";
  } else {
    permitRequired = description.toLowerCase().includes("large") ||
                     description.toLowerCase().includes("new") ||
                     description.toLowerCase().includes("tall");
    confidence = "low";
  }

  const checklistMap: Record<string, string[]> = {
    "Deck or Patio": [
      "Confirm deck is attached to house (attached decks almost always need permits)",
      "Check square footage threshold — over 200 sq ft typically triggers a permit",
      "Verify setback requirements from property lines",
      "Confirm footing depth for frost line in your area",
      "Check HOA requirements (separate from city permit)",
      "Submit site plan showing deck location relative to property lines",
      "Submit structural drawings (beam spans, post sizes, ledger attachment)",
      "Schedule inspections: footing, framing, final",
    ],
    "Fence": [
      "Check height limits (front yard typically 4 ft, back yard 6 ft)",
      "Verify setback from property line (often 0-2 ft required)",
      "Confirm property line locations — survey may be required",
      "Check HOA rules on material and color",
      "Corner lot visibility triangle requirements",
      "Call 811 before digging — utility locate required",
    ],
    "Kitchen Remodel": [
      "Cosmetic work (paint, cabinets, counters) usually requires no permit",
      "Moving walls or removing load-bearing walls requires structural permit",
      "New circuits or moving outlets requires electrical permit",
      "Moving plumbing fixtures requires plumbing permit",
      "Submit floor plan showing existing and proposed layout",
      "Inspections: rough electrical, rough plumbing, framing if walls moved, final",
    ],
    "Bathroom Remodel": [
      "Like-for-like fixture replacement: usually no permit",
      "Moving fixtures or adding new ones: permit required",
      "Adding ventilation fan with new circuit: electrical permit",
      "GFCI protection required near water sources",
      "Submit plan showing fixture locations if moving any",
    ],
    "Home Addition": [
      "Full building permit required — no exceptions",
      "Engineered structural drawings required",
      "Site plan showing setbacks from all property lines",
      "Foundation, mechanical, electrical, and plumbing plans",
      "Energy compliance forms (IECC or state equivalent)",
      "Neighbor notification may be required in your city",
      "Multiple inspections: foundation, framing, insulation, rough MEP, final",
    ],
    "Solar Panel Installation": [
      "Building permit required — always",
      "Electrical permit required",
      "Utility interconnection application",
      "HOA approval if applicable",
      "Site plan showing panel layout and roof orientation",
      "Single-line electrical diagram",
      "Structural certification that roof can bear load",
      "Inspections: electrical rough, final building, utility inspection",
    ],
    "Electrical Panel Upgrade": [
      "Electrical permit required",
      "Licensed electrician required in most jurisdictions",
      "Coordinate utility disconnect and reconnect",
      "Load calculation documentation required",
      "Inspection by city electrical inspector",
      "AFCI/GFCI requirements may apply to new circuits",
    ],
    "Basement Finish": [
      "Building permit typically required",
      "Egress window required for bedrooms — minimum IRC opening size",
      "Smoke and CO detectors required",
      "Electrical permit if adding circuits",
      "Insulation must meet current energy code",
      "Ceiling height minimum typically 7 ft",
      "Inspections: framing, insulation, electrical rough, plumbing rough, final",
    ],
  };

  const defaultChecklist = [
    `Contact your local building department to confirm permit requirements for ${project} in ${state}`,
    "Ask about application fees and typical review timelines",
    "Verify contractor licensing requirements",
    "Understand what inspections will be required",
    "Keep all permit documents for future home sale disclosure",
  ];

  const checklist = checklistMap[project] || defaultChecklist;

  const scopeTemplates: Record<string, string> = {
    "Deck or Patio": `Scope of Work: Construction of a new [attached/detached] wood/composite deck at the rear/side of the residence. Deck dimensions: approximately [X] ft x [Y] ft ([Z] sq ft). Construction to include pressure-treated framing, [X]" concrete footings at [depth] below grade, [decking material] decking, [railing type] guardrails per IRC Section R507. Project located at [setback] feet from rear property line and [setback] feet from side property line.`,
    "Home Addition": `Scope of Work: Construction of a [X] sq ft [room type] addition to the [direction]-facing side of the existing single-family residence. Addition will be [single/two]-story, [slab/crawl/basement] foundation. Work includes new foundation, framing, roofing to match existing, exterior siding and finishes, interior finishes, electrical, plumbing, and HVAC extension as shown on attached drawings.`,
    "Kitchen Remodel": `Scope of Work: Interior remodel of existing kitchen at [address]. Work includes [removal/relocation] of [wall description], installation of new cabinetry and countertops, [relocation/addition] of [electrical outlets/circuits], [relocation/addition] of plumbing fixtures including [sink/dishwasher], and installation of new appliances. No change to exterior of structure. Existing square footage remains unchanged.`,
    "Solar Panel Installation": `Scope of Work: Installation of a [X] kW photovoltaic solar array on the [direction]-facing roof slope. System consists of [N] solar panels ([make/model]), [N] inverters ([make/model]), and associated electrical components. Array will be roof-mounted on [racking system]. Electrical work includes installation of new [X]-amp disconnect, connection to existing [200]-amp main panel, and utility interconnection per [utility name] requirements.`,
  };

  const scopeTemplate = scopeTemplates[project] ||
    `Scope of Work: [${project}] at [property address]. Work includes [describe specific tasks]. All work to comply with applicable building codes for ${state}. [Describe materials, dimensions, and specifications]. Work area: [location on property]. Estimated project duration: [X] weeks.`;

  const docsMap: Record<string, string[]> = {
    "Deck or Patio": ["Completed permit application", "Site plan / plot map", "Structural drawings (framing plan, footing details)", "Contractor license and insurance certificate", "HOA approval letter (if applicable)"],
    "Home Addition": ["Completed permit application", "Site plan showing all setbacks", "Architectural drawings (floor plan, elevations, sections)", "Structural engineering plans and calculations", "Energy compliance documentation", "Contractor license, bond, and insurance"],
    "Solar Panel Installation": ["Completed permit application", "Site plan with panel layout", "Single-line electrical diagram", "Structural certification letter", "Manufacturer spec sheets (panels, inverters)", "Utility interconnection application"],
    "Electrical Panel Upgrade": ["Completed permit application", "Load calculation worksheet", "Single-line electrical diagram", "Contractor electrical license", "Utility coordination form"],
  };

  const defaultDocs = [
    "Completed building permit application",
    "Site plan / property map",
    "Project drawings or plans",
    "Contractor license and insurance certificate",
    "Property owner authorization (if owner is not applicant)",
    "HOA approval letter (if applicable)",
  ];

  const requiredDocs = docsMap[project] || defaultDocs;

  const tips = [
    `In ${state}, permit fees are typically based on project valuation — budget 0.5-2% of project cost`,
    "Unpermitted work can surface during home sale and require retroactive permitting or demolition",
    "Always get the permit in your name (not contractor's) — you own the record",
    "Take photos throughout construction for documentation",
    "Some jurisdictions offer over-the-counter same-day permits for simple projects",
  ];

  const summaries: Record<string, string> = {
    "Deck or Patio": `In ${state}, decks attached to the home almost always require a building permit. Detached patios under 200 sq ft may be exempt depending on your city. Expect footing, framing, and final inspections.`,
    "Fence": `Fence permit requirements in ${state} vary significantly by city. Height, location, and material all matter. Call your local building department — many have a 5-minute answer for this.`,
    "Home Addition": `Any home addition in ${state} requires a full building permit. You will need architectural and structural drawings, and multiple inspections throughout construction.`,
    "Solar Panel Installation": `Solar installations require both a building and electrical permit in virtually every jurisdiction in ${state}. Your installer typically handles this, but confirm permits are in your name.`,
    "Kitchen Remodel": `Cosmetic kitchen work in ${state} usually requires no permit. The moment you move walls, change electrical, or relocate plumbing, permits are required. Confirm scope before assuming.`,
  };

  const summary = summaries[project] ||
    (permitRequired
      ? `Based on typical ${state} requirements, ${project} projects generally require a building permit. Local rules vary — confirm with your city or county building department.`
      : `${project} may not require a permit in ${state}, but rules vary significantly by jurisdiction. Verify with your local building department before starting.`);

  return {
    permitRequired,
    confidence,
    summary,
    checklist,
    scopeTemplate,
    requiredDocs,
    tips,
    disclaimer: `This information is a general guide based on typical ${state} building codes and is not legal advice. Requirements vary significantly by city and county. Always verify with your local building department before starting work.`,
  };
}

export default function Home() {
  const [project, setProject] = useState("");
  const [state, setState] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<PermitResult | null>(null);
  const [activeTab, setActiveTab] = useState<"checklist" | "scope" | "docs" | "tips">("checklist");
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!project || !state) return;
    const r = generatePermitResult(project, state, description);
    setResult(r);
    setActiveTab("checklist");
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setProject("");
    setState("");
    setDescription("");
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-5 flex items-center gap-3">
          <span className="text-2xl">🏗️</span>
          <div>
            <h1 className="text-xl font-bold text-slate-900">PermitPro</h1>
            <p className="text-sm text-slate-500">Know what permits you need before you start</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {!result ? (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-1">What are you building?</h2>
              <p className="text-sm text-slate-500 mb-5">Get a permit checklist, scope of work template, and required documents for your project.</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Project type</label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select a project type...</option>
                    {PROJECT_TYPES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select your state...</option>
                    {US_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Brief description <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. 400 sq ft attached deck, pressure treated lumber, 6 ft privacy fence along rear property line..."
                    rows={3}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={!project || !state}
                  className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Generate Permit Checklist
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: "📋", title: "Permit checklist", desc: "Step-by-step requirements for your project and state" },
                { icon: "📝", title: "Scope template", desc: "Fill-in-the-blank scope of work for your application" },
                { icon: "📁", title: "Required docs", desc: "Documents you will need to submit" },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl border border-slate-200 p-4 text-center">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="text-sm font-semibold text-slate-800 mb-1">{item.title}</div>
                  <div className="text-xs text-slate-500">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className={`rounded-2xl p-5 ${result.permitRequired ? "bg-amber-50 border border-amber-200" : "bg-green-50 border border-green-200"}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl">{result.permitRequired ? "⚠️" : "✅"}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-semibold text-slate-900">
                      {result.permitRequired ? "Permit likely required" : "Permit may not be required"}
                    </h2>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      result.confidence === "high" ? "bg-slate-800 text-white" :
                      result.confidence === "medium" ? "bg-amber-100 text-amber-800" :
                      "bg-slate-100 text-slate-600"
                    }`}>
                      {result.confidence === "high" ? "High confidence" : result.confidence === "medium" ? "Verify locally" : "Varies by city"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700">{result.summary}</p>
                  <div className="mt-2 text-xs text-slate-500">{project} · {state}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex border-b border-slate-200">
                {(["checklist", "scope", "docs", "tips"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-3 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {tab === "checklist" && "📋 Checklist"}
                    {tab === "scope" && "📝 Scope"}
                    {tab === "docs" && "📁 Documents"}
                    {tab === "tips" && "💡 Tips"}
                  </button>
                ))}
              </div>

              <div className="p-5">
                {activeTab === "checklist" && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900">Checklist for {project}</h3>
                    <ul className="space-y-2">
                      {result.checklist.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border border-slate-300 bg-white inline-block" />
                          <span className="text-sm text-slate-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "scope" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-slate-900">Scope of work template</h3>
                      <button
                        onClick={() => copyText(result.scopeTemplate)}
                        className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {copied ? "Copied!" : "Copy text"}
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">Fill in the bracketed fields with your project specifics.</p>
                    <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap font-mono">
                      {result.scopeTemplate}
                    </div>
                  </div>
                )}

                {activeTab === "docs" && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900">Required documents</h3>
                    <ul className="space-y-2">
                      {result.requiredDocs.map((doc, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <span className="text-base">📄</span>
                          <span className="text-sm text-slate-700">{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "tips" && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900">Tips for {state}</h3>
                    <ul className="space-y-2.5">
                      {result.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-0.5 text-amber-500 text-sm">→</span>
                          <span className="text-sm text-slate-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-slate-100 border border-slate-200 p-4">
              <p className="text-xs text-slate-500">{result.disclaimer}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={reset}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                New project
              </button>
              <a
                href={`https://www.google.com/search?q=building+permit+${encodeURIComponent(project)}+${encodeURIComponent(state)}+requirements`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-center text-white hover:bg-blue-700 transition-colors"
              >
                Search local rules →
              </a>
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-3xl mx-auto px-4 pb-8 pt-4 text-center text-xs text-slate-400">
        PermitPro — General guidance only. Always verify with your local building department.
      </footer>
    </div>
  );
}
