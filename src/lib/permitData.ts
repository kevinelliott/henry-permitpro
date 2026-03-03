import { ProjectType, PermitInfo, ProjectData } from '@/types';

export const PROJECT_TYPES: { value: ProjectType; label: string; icon: string; description: string }[] = [
  { value: 'roof-replacement', label: 'Roof Replacement', icon: '🏠', description: 'Full or partial roof tear-off and replacement' },
  { value: 'kitchen-remodel', label: 'Kitchen Remodel', icon: '🍳', description: 'Kitchen renovation with structural or system changes' },
  { value: 'bathroom-remodel', label: 'Bathroom Remodel', icon: '🚿', description: 'Bathroom renovation with plumbing or electrical work' },
  { value: 'deck-patio', label: 'Deck / Patio', icon: '🌿', description: 'New deck, patio, or outdoor living structure' },
  { value: 'fence', label: 'Fence', icon: '🔒', description: 'New fence or fence replacement' },
  { value: 'hvac-replacement', label: 'HVAC Replacement', icon: '❄️', description: 'Heating, ventilation, or AC system replacement' },
  { value: 'electrical-panel', label: 'Electrical Panel Upgrade', icon: '⚡', description: 'Main panel upgrade or subpanel installation' },
  { value: 'plumbing', label: 'Plumbing Work', icon: '🔧', description: 'Pipe replacement, additions, or water heater' },
  { value: 'room-addition', label: 'Room Addition', icon: '🏗️', description: 'Adding new living space to existing structure' },
  { value: 'adu-garage', label: 'ADU / Garage Conversion', icon: '🏡', description: 'Accessory dwelling unit or garage-to-living conversion' },
  { value: 'pool', label: 'Pool / Spa', icon: '🏊', description: 'In-ground or above-ground pool or spa installation' },
  { value: 'window-door', label: 'Window / Door Replacement', icon: '🪟', description: 'Replacing windows or doors (same or new openings)' },
];

export const US_STATES: { code: string; name: string; tier: 'low' | 'medium' | 'high' }[] = [
  { code: 'AL', name: 'Alabama', tier: 'low' },
  { code: 'AK', name: 'Alaska', tier: 'medium' },
  { code: 'AZ', name: 'Arizona', tier: 'medium' },
  { code: 'AR', name: 'Arkansas', tier: 'low' },
  { code: 'CA', name: 'California', tier: 'high' },
  { code: 'CO', name: 'Colorado', tier: 'medium' },
  { code: 'CT', name: 'Connecticut', tier: 'high' },
  { code: 'DE', name: 'Delaware', tier: 'medium' },
  { code: 'FL', name: 'Florida', tier: 'medium' },
  { code: 'GA', name: 'Georgia', tier: 'medium' },
  { code: 'HI', name: 'Hawaii', tier: 'high' },
  { code: 'ID', name: 'Idaho', tier: 'low' },
  { code: 'IL', name: 'Illinois', tier: 'medium' },
  { code: 'IN', name: 'Indiana', tier: 'low' },
  { code: 'IA', name: 'Iowa', tier: 'low' },
  { code: 'KS', name: 'Kansas', tier: 'low' },
  { code: 'KY', name: 'Kentucky', tier: 'low' },
  { code: 'LA', name: 'Louisiana', tier: 'low' },
  { code: 'ME', name: 'Maine', tier: 'medium' },
  { code: 'MD', name: 'Maryland', tier: 'high' },
  { code: 'MA', name: 'Massachusetts', tier: 'high' },
  { code: 'MI', name: 'Michigan', tier: 'medium' },
  { code: 'MN', name: 'Minnesota', tier: 'medium' },
  { code: 'MS', name: 'Mississippi', tier: 'low' },
  { code: 'MO', name: 'Missouri', tier: 'low' },
  { code: 'MT', name: 'Montana', tier: 'low' },
  { code: 'NE', name: 'Nebraska', tier: 'low' },
  { code: 'NV', name: 'Nevada', tier: 'medium' },
  { code: 'NH', name: 'New Hampshire', tier: 'medium' },
  { code: 'NJ', name: 'New Jersey', tier: 'high' },
  { code: 'NM', name: 'New Mexico', tier: 'low' },
  { code: 'NY', name: 'New York', tier: 'high' },
  { code: 'NC', name: 'North Carolina', tier: 'medium' },
  { code: 'ND', name: 'North Dakota', tier: 'low' },
  { code: 'OH', name: 'Ohio', tier: 'medium' },
  { code: 'OK', name: 'Oklahoma', tier: 'low' },
  { code: 'OR', name: 'Oregon', tier: 'medium' },
  { code: 'PA', name: 'Pennsylvania', tier: 'medium' },
  { code: 'RI', name: 'Rhode Island', tier: 'high' },
  { code: 'SC', name: 'South Carolina', tier: 'medium' },
  { code: 'SD', name: 'South Dakota', tier: 'low' },
  { code: 'TN', name: 'Tennessee', tier: 'low' },
  { code: 'TX', name: 'Texas', tier: 'medium' },
  { code: 'UT', name: 'Utah', tier: 'medium' },
  { code: 'VT', name: 'Vermont', tier: 'medium' },
  { code: 'VA', name: 'Virginia', tier: 'medium' },
  { code: 'WA', name: 'Washington', tier: 'high' },
  { code: 'WV', name: 'West Virginia', tier: 'low' },
  { code: 'WI', name: 'Wisconsin', tier: 'medium' },
  { code: 'WY', name: 'Wyoming', tier: 'low' },
];

const HIGH_STATES = ['CA', 'NY', 'MA', 'CT', 'NJ', 'MD', 'WA', 'HI', 'RI'];

function getCostMultiplier(state: string): number {
  const stateData = US_STATES.find(s => s.code === state);
  if (stateData?.tier === 'high') return 2.0;
  if (stateData?.tier === 'medium') return 1.3;
  return 1.0;
}

function isHighRegulationState(state: string): boolean {
  return HIGH_STATES.includes(state);
}

export function getPermitInfo(project: ProjectData): PermitInfo {
  const mult = getCostMultiplier(project.state);
  const highReg = isHighRegulationState(project.state);

  const baseData: Record<ProjectType, PermitInfo> = {
    'roof-replacement': {
      permits: [
        { type: 'building', required: true, notes: 'Required in most jurisdictions for full tear-off' },
        { type: 'electrical', required: false, notes: 'Only if adding solar or electrical components' },
        { type: 'plumbing', required: false, notes: 'Not typically required' },
        { type: 'mechanical', required: false, notes: 'Not typically required' },
      ],
      documents: [
        'Completed permit application',
        'Site plan / plot plan showing building location',
        'Roofing material specifications (manufacturer data sheets)',
        'Contractor license and insurance certificate',
        'Proof of property ownership',
        ...(highReg ? ['Energy compliance documentation (Title 24 or equivalent)', 'HOA approval letter (if applicable)'] : []),
      ],
      timeline: { min: 1, max: 2, unit: 'weeks', complexity: 'simple' },
      inspections: [
        'Deck inspection (before new sheathing)',
        'Final inspection (completed roof)',
        ...(highReg ? ['Energy compliance inspection'] : []),
      ],
      rejectionReasons: [
        'Missing contractor license or insurance documentation',
        'Incorrect roofing material class for fire zone rating',
        'Insufficient roof deck description or specifications',
        'Failure to list all existing layers to be removed',
        'Missing valley or flashing detail on plans',
      ],
      costEstimate: {
        min: Math.round(150 * mult),
        max: Math.round(500 * mult),
        basis: 'Flat fee per roofing square or % of project value',
      },
      scopeTemplate: `Scope of Work: Roof Replacement

Property Address: [ADDRESS]
Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Complete removal of existing roofing material ([NUMBER] layers). Installation of new [MATERIAL TYPE] roofing system over [SQUARE FOOTAGE] sq ft of roof area.

Work includes:
- Complete tear-off and disposal of existing [MATERIAL]
- Inspection and replacement of damaged decking as needed
- Installation of [UNDERLAYMENT TYPE] ice and water shield at eaves, valleys, and penetrations
- Installation of [ROOFING MATERIAL], color: [COLOR], rated Class [A/B/C]
- New flashing at all penetrations, chimneys, and wall intersections
- Ridge cap installation
- Cleanup and haul-away of all debris

Materials: [MANUFACTURER] [PRODUCT NAME] — [WARRANTY] year warranty
Estimated Value of Work: $[AMOUNT]`,
    },

    'kitchen-remodel': {
      permits: [
        { type: 'building', required: true, notes: 'Required for structural changes, wall removal, or new layout' },
        { type: 'electrical', required: true, notes: 'Required for new circuits, outlets, or panel changes' },
        { type: 'plumbing', required: true, notes: 'Required if moving sink, dishwasher, or gas lines' },
        { type: 'mechanical', required: false, notes: 'Required if adding or moving range hood/ventilation' },
      ],
      documents: [
        'Completed permit application',
        'Floor plan showing existing and proposed layout',
        'Elevation drawings of cabinets and work areas',
        'Electrical plan with circuit schedules',
        'Plumbing diagram if moving fixtures',
        'Structural calculations if removing walls',
        'Contractor license and insurance',
        ...(highReg ? ['Energy compliance documentation', 'Kitchen ventilation calculations'] : []),
      ],
      timeline: { min: 2, max: 4, unit: 'weeks', complexity: 'medium' },
      inspections: [
        'Rough framing inspection (if walls opened)',
        'Rough electrical inspection',
        'Rough plumbing inspection',
        'Insulation inspection (if exterior walls opened)',
        'Final electrical inspection',
        'Final plumbing inspection',
        'Final building inspection',
      ],
      rejectionReasons: [
        'Inadequate electrical plan — missing GFCI outlet placement near sink',
        'Missing exhaust ventilation specifications for range hood',
        'No structural calculations submitted for load-bearing wall removal',
        'Plumbing plan does not show vent pipe locations',
        'Floor plan lacks dimensions and does not match site conditions',
      ],
      costEstimate: {
        min: Math.round(500 * mult),
        max: Math.round(2500 * mult),
        basis: '1–2% of project value, multiple permit types',
      },
      scopeTemplate: `Scope of Work: Kitchen Remodel

Property Address: [ADDRESS]
Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Complete kitchen renovation including [list major components].

Structural Work:
- [Remove/Relocate] [wall description] — [load-bearing/non-load-bearing]
- Install [beam type] header: [dimensions]

Electrical Work:
- Install [NUMBER] new 20-amp dedicated circuits
- Add GFCI-protected outlets per NEC code
- Install [under-cabinet / recessed] lighting

Plumbing Work:
- Relocate sink from [location] to [location]
- Install [garbage disposal / dishwasher connection]
- [Gas line description if applicable]

Finishes:
- New cabinets: [brand/style]
- Countertops: [material]
- Flooring: [material]

Estimated Value of Work: $[AMOUNT]`,
    },

    'bathroom-remodel': {
      permits: [
        { type: 'building', required: true, notes: 'Required for layout changes or structural work' },
        { type: 'electrical', required: true, notes: 'Required for new GFCI outlets, exhaust fans, or lighting' },
        { type: 'plumbing', required: true, notes: 'Required for fixture changes, additions, or relocations' },
        { type: 'mechanical', required: false, notes: 'May be required for exhaust fan ducting changes' },
      ],
      documents: [
        'Completed permit application',
        'Floor plan showing fixture layout',
        'Plumbing isometric or diagram',
        'Electrical plan with GFCI outlet locations',
        'Contractor license and insurance',
        ...(highReg ? ['Ventilation calculations for exhaust fan sizing'] : []),
      ],
      timeline: { min: 1, max: 3, unit: 'weeks', complexity: 'medium' },
      inspections: [
        'Rough plumbing inspection (before walls closed)',
        'Rough electrical inspection',
        'Waterproofing inspection (shower/tub area)',
        'Final plumbing inspection',
        'Final electrical inspection',
        'Final building inspection',
      ],
      rejectionReasons: [
        'Shower pan / waterproofing not properly specified on plans',
        'Missing GFCI protection within 6 feet of water source',
        'Exhaust fan not ducted to exterior (cannot duct to attic)',
        'Plumbing vent not shown or undersized',
        'Missing pressure-balancing valve specification for shower',
      ],
      costEstimate: {
        min: Math.round(400 * mult),
        max: Math.round(2000 * mult),
        basis: '1–2% of project value, multiple permit types',
      },
      scopeTemplate: `Scope of Work: Bathroom Remodel

Property Address: [ADDRESS]
Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Complete [master/hall/powder room] bathroom renovation.

Plumbing Work:
- [Replace/Relocate] toilet, [add/replace] shower/tub
- Install [NUMBER] fixtures: [list]
- All plumbing per local code and manufacturer specs

Electrical Work:
- Install GFCI outlets per NEC 210.8 requirements
- Install [NUMBER] new circuits
- Install exhaust fan ducted to exterior: [CFM rating]

Tile & Waterproofing:
- Install waterproof membrane in shower/wet areas
- Tile installation: [TILE TYPE, SIZE]

Fixtures:
- Vanity: [DESCRIPTION]
- Toilet: [MODEL, flush rating]
- Shower/Tub: [DESCRIPTION]

Estimated Value of Work: $[AMOUNT]`,
    },

    'deck-patio': {
      permits: [
        { type: 'building', required: true, notes: 'Required for any deck attached to home or over 30" above grade' },
        { type: 'electrical', required: false, notes: 'Required only if adding outdoor outlets or lighting circuits' },
        { type: 'plumbing', required: false, notes: 'Required only if adding outdoor kitchen plumbing' },
        { type: 'mechanical', required: false, notes: 'Not typically required' },
      ],
      documents: [
        'Completed permit application',
        'Site plan showing deck location relative to property lines',
        'Structural drawings with footing and framing details',
        'Beam and joist sizing calculations',
        'Ledger board connection detail (if attached to house)',
        'Guardrail and handrail details',
        'Contractor license and insurance',
        ...(highReg ? ['Soils report for footing depth', 'HOA approval'] : []),
      ],
      timeline: { min: 1, max: 3, unit: 'weeks', complexity: 'simple' },
      inspections: [
        'Footing inspection (before concrete pour)',
        'Framing inspection (before decking)',
        'Ledger connection inspection',
        'Final inspection',
      ],
      rejectionReasons: [
        'Footing depth insufficient for local frost line',
        'Ledger board connection not waterproofed or improperly attached',
        'Guardrails too short (must be 36" for decks under 30", 42" above)',
        'Baluster spacing exceeds 4" (code requires <4" gap)',
        'No joist hanger hardware specified or shown on plans',
      ],
      costEstimate: {
        min: Math.round(150 * mult),
        max: Math.round(800 * mult),
        basis: 'Per square foot of deck area or flat fee',
      },
      scopeTemplate: `Scope of Work: Deck Construction

Property Address: [ADDRESS]
Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Construction of new [ATTACHED/FREESTANDING] deck, [DIMENSIONS], approximately [SQUARE FOOTAGE] sq ft.

Structure:
- Footings: [NUMBER] concrete piers, [DIAMETER], [DEPTH] below grade (below frost line)
- Posts: [SIZE] [MATERIAL] posts on [CONNECTOR TYPE]
- Beams: [SIZE] [SPECIES]
- Joists: [SIZE] @ [SPACING] o.c., with joist hangers
- Ledger: [SIZE] [MATERIAL] attached to house per IRC R507

Decking:
- [MATERIAL — pressure-treated/composite/hardwood], [PROFILE]
- Hidden or exposed fastener system

Railings:
- [HEIGHT] guardrail system
- [MATERIAL] posts, [MATERIAL] top/bottom rail
- Balusters at max 4" spacing

Stairs:
- [NUMBER] risers at [HEIGHT], [WIDTH] tread width

Estimated Value of Work: $[AMOUNT]`,
    },

    'fence': {
      permits: [
        { type: 'building', required: false, notes: 'Many jurisdictions exempt fences under 6 ft — check local code' },
        { type: 'electrical', required: false, notes: 'Not required unless electric fence or gate motor' },
        { type: 'plumbing', required: false, notes: 'Not required' },
        { type: 'mechanical', required: false, notes: 'Not required' },
      ],
      documents: [
        'Completed permit application (if required)',
        'Site plan showing fence location and property lines',
        'Survey or plot plan showing setbacks',
        ...(highReg ? ['HOA approval letter', 'Neighbor notification (some jurisdictions)'] : []),
      ],
      timeline: { min: 3, max: 7, unit: 'days', complexity: 'simple' },
      inspections: [
        'Post hole inspection (in some jurisdictions)',
        'Final inspection (height and setback compliance)',
      ],
      rejectionReasons: [
        'Fence placed on or across property line without easement',
        'Height exceeds zoning limit (typically 4 ft front yard, 6 ft rear)',
        'Missing HOA approval in required communities',
        'Corner lot sight-triangle violation',
        'Fence material prohibited by local ordinance (barbed wire in residential zones)',
      ],
      costEstimate: {
        min: Math.round(75 * mult),
        max: Math.round(300 * mult),
        basis: 'Flat fee or per linear foot',
      },
      scopeTemplate: `Scope of Work: Fence Installation

Property Address: [ADDRESS]
Owner/Contractor: [NAME], License #[LICENSE if applicable]

Work Description:
Installation of [MATERIAL] fence along [LOCATION — rear, side, perimeter].

Specifications:
- Total length: [LINEAR FEET]
- Height: [HEIGHT] — complies with [JURISDICTION] height limits
- Posts: [MATERIAL, SIZE] set in concrete at [SPACING] o.c., minimum [DEPTH] below grade
- Rails: [MATERIAL, SIZE]
- Pickets/Panels: [MATERIAL, STYLE]
- Gates: [NUMBER] gates, [WIDTH], with [LATCH TYPE]

Setbacks:
- Distance from property line: [DISTANCE] — per survey dated [DATE]
- Corner sight triangle clearance: [compliant/N/A]

Estimated Value of Work: $[AMOUNT]`,
    },

    'hvac-replacement': {
      permits: [
        { type: 'building', required: false, notes: 'Usually not required for like-for-like replacement' },
        { type: 'electrical', required: true, notes: 'Required for new disconnect, wiring, or panel changes' },
        { type: 'plumbing', required: false, notes: 'May be required for condensate drain or gas connections' },
        { type: 'mechanical', required: true, notes: 'Required in most jurisdictions for any HVAC work' },
      ],
      documents: [
        'Completed mechanical permit application',
        'Equipment specifications (Manual J load calculation)',
        'Ductwork layout or modifications',
        'Refrigerant handling certification (EPA 608)',
        'Contractor license (HVAC specialty license)',
        'Insurance certificate',
        ...(highReg ? ['Energy compliance / HERS rating documentation', 'Equipment efficiency certification (SEER2 requirements)'] : []),
      ],
      timeline: { min: 1, max: 2, unit: 'weeks', complexity: 'simple' },
      inspections: [
        'Rough mechanical inspection (ductwork before cover)',
        'Electrical inspection (disconnect and wiring)',
        'Final mechanical inspection',
        'Refrigerant pressure test (in some jurisdictions)',
      ],
      rejectionReasons: [
        'Equipment sizing not supported by Manual J calculation',
        'Refrigerant type not permitted (phase-out regulations)',
        'Missing EPA 608 certification for refrigerant handling',
        'Flue/exhaust not properly sized or terminated',
        'Electrical disconnect not within sight of equipment',
      ],
      costEstimate: {
        min: Math.round(150 * mult),
        max: Math.round(600 * mult),
        basis: 'Flat fee mechanical permit + electrical permit',
      },
      scopeTemplate: `Scope of Work: HVAC System Replacement

Property Address: [ADDRESS]
Contractor: [CONTRACTOR NAME], License #[LICENSE] — [HVAC License #]

Work Description:
Replacement of existing [HEATING/COOLING/BOTH] system with new energy-efficient equipment.

Equipment:
- [FURNACE/HEAT PUMP/AC]: [MANUFACTURER MODEL], [TONNAGE/BTU], [EFFICIENCY RATING]
- Air Handler (if applicable): [MODEL], [CFM]
- Thermostat: [MODEL — smart/programmable]

Work Includes:
- Removal and disposal of existing equipment
- Installation of new equipment per manufacturer specifications
- All refrigerant connections using [REFRIGERANT TYPE]
- Duct modifications: [DESCRIPTION or "none required"]
- New electrical disconnect: [AMPERAGE]
- Condensate drain: [DESCRIPTION]
- Test and balance system upon completion

Energy Compliance: Equipment meets [SEER2 RATING] — exceeds minimum requirement of [LOCAL MINIMUM]

Estimated Value of Work: $[AMOUNT]`,
    },

    'electrical-panel': {
      permits: [
        { type: 'building', required: false, notes: 'Not typically required' },
        { type: 'electrical', required: true, notes: 'Always required — must be pulled by licensed electrician in most states' },
        { type: 'plumbing', required: false, notes: 'Not required' },
        { type: 'mechanical', required: false, notes: 'Not required' },
      ],
      documents: [
        'Completed electrical permit application',
        'Single-line electrical diagram',
        'Panel schedule showing circuit loads',
        'Utility company approval / letter of authorization',
        'Electrical contractor license',
        'Insurance certificate',
        ...(highReg ? ['Arc-fault and GFCI documentation', 'Load calculation worksheet'] : []),
      ],
      timeline: { min: 1, max: 3, unit: 'weeks', complexity: 'simple' },
      inspections: [
        'Rough electrical inspection (before panel cover installed)',
        'Utility company inspection (may require separate coordination)',
        'Final electrical inspection',
      ],
      rejectionReasons: [
        'Panel location does not meet working clearance requirements (30" wide, 36" deep, 6.5 ft head)',
        'Missing or incorrect grounding and bonding',
        'Overloaded circuits — load calculation exceeds service capacity',
        'Permit pulled by homeowner when jurisdiction requires licensed electrician',
        'Missing AFCI protection on required circuits',
      ],
      costEstimate: {
        min: Math.round(300 * mult),
        max: Math.round(800 * mult),
        basis: 'Flat fee based on amperage and circuit count',
      },
      scopeTemplate: `Scope of Work: Electrical Panel Upgrade

Property Address: [ADDRESS]
Electrical Contractor: [CONTRACTOR NAME], License #[ELECTRICAL LICENSE]

Work Description:
Upgrade existing [AMPERAGE] amp electrical service to [NEW AMPERAGE] amp service.

Work Includes:
- Remove existing [OLD PANEL BRAND/SIZE] panel
- Install new [MANUFACTURER MODEL] [AMPERAGE] amp, [SPACE COUNT]-space main panel
- [Upgrade service entrance conductors if applicable]
- Reconnect existing circuits with proper labeling
- Install required AFCI breakers on: [ROOMS]
- Install required GFCI protection on: [LOCATIONS]
- Update grounding system: [DESCRIPTION]
- New service disconnect: [DESCRIPTION]

Utility Coordination:
- [UTILITY NAME] to provide temporary disconnect and reconnect
- Expected utility work date: [DATE]

Load Calculation:
- Existing load: [AMPS]
- New service capacity: [AMPS]
- Future capacity available: [AMPS]

Estimated Value of Work: $[AMOUNT]`,
    },

    'plumbing': {
      permits: [
        { type: 'building', required: false, notes: 'Usually not required for plumbing-only work' },
        { type: 'electrical', required: false, notes: 'Only if adding electrical components' },
        { type: 'plumbing', required: true, notes: 'Required for any new fixture, pipe replacement, or water heater' },
        { type: 'mechanical', required: false, notes: 'May be required for gas line work' },
      ],
      documents: [
        'Completed plumbing permit application',
        'Plumbing diagram or isometric drawing',
        'Water heater specifications (if applicable)',
        'Plumbing contractor license',
        'Insurance certificate',
        ...(highReg ? ['Water supply calculations', 'Backflow prevention plan'] : []),
      ],
      timeline: { min: 3, max: 10, unit: 'days', complexity: 'simple' },
      inspections: [
        'Rough plumbing / pressure test (before walls closed)',
        'Water heater inspection (if applicable)',
        'Final plumbing inspection',
      ],
      rejectionReasons: [
        'Missing P-traps or improper trap placement',
        'Vent pipe not connected to vent stack or terminated improperly',
        'Water heater pressure relief valve not piped to within 6" of floor',
        'Pipe sizing insufficient for fixture units',
        'Gas shut-off not within 6 feet of appliance',
      ],
      costEstimate: {
        min: Math.round(150 * mult),
        max: Math.round(600 * mult),
        basis: 'Per fixture or flat fee',
      },
      scopeTemplate: `Scope of Work: Plumbing Work

Property Address: [ADDRESS]
Plumbing Contractor: [CONTRACTOR NAME], License #[PLUMBING LICENSE]

Work Description:
[DESCRIPTION OF PLUMBING SCOPE]

Work Includes:
- [List each fixture/component being installed or replaced]
- Supply lines: [MATERIAL — copper/PEX/CPVC]
- Drain/waste/vent: [MATERIAL — ABS/PVC]
- All work per [STATE] Plumbing Code and manufacturer specifications

Fixtures/Equipment:
- [ITEM 1]: [MANUFACTURER, MODEL]
- [ITEM 2]: [MANUFACTURER, MODEL]

Water Heater (if applicable):
- [TYPE — tank/tankless], [CAPACITY], [FUEL TYPE]
- [BTU/kW rating], [EFFICIENCY RATING]
- New seismic strapping per code

Gas Work (if applicable):
- [DESCRIPTION]
- Pressure test at [PSI] for [DURATION]

Estimated Value of Work: $[AMOUNT]`,
    },

    'room-addition': {
      permits: [
        { type: 'building', required: true, notes: 'Always required — major structural work' },
        { type: 'electrical', required: true, notes: 'Required for all new wiring in addition' },
        { type: 'plumbing', required: true, notes: 'Required if addition includes bathroom or kitchen' },
        { type: 'mechanical', required: true, notes: 'Required for HVAC extension into new space' },
      ],
      documents: [
        'Completed building permit application',
        'Site plan with setback dimensions',
        'Foundation and structural drawings',
        'Floor plans (existing and proposed)',
        'Elevation drawings (all four sides)',
        'Electrical plan',
        'Plumbing and mechanical plans',
        'Energy compliance documentation (Title 24 or IECC)',
        'Soils report (in some jurisdictions)',
        'Structural calculations (stamped by engineer)',
        'Contractor license and insurance',
        ...(highReg ? ['Owner-builder declaration or licensed GC required', 'Stormwater plan'] : []),
      ],
      timeline: { min: 4, max: 8, unit: 'weeks', complexity: 'complex' },
      inspections: [
        'Foundation / footings inspection (before pour)',
        'Under-slab plumbing (if applicable)',
        'Framing inspection',
        'Rough electrical',
        'Rough plumbing',
        'Rough mechanical',
        'Insulation inspection',
        'Drywall nailing inspection (some jurisdictions)',
        'Final building inspection',
        'Final electrical',
        'Final plumbing',
        'Final mechanical',
      ],
      rejectionReasons: [
        'Setback violation — addition too close to property line',
        'Structural plans not stamped by licensed engineer',
        'Energy code compliance documentation missing or insufficient',
        'Footing depth insufficient for local soil conditions',
        'Zoning restriction — lot coverage or FAR exceeded',
      ],
      costEstimate: {
        min: Math.round(2000 * mult),
        max: Math.round(8000 * mult),
        basis: '1–2% of project value for full permit set',
      },
      scopeTemplate: `Scope of Work: Room Addition

Property Address: [ADDRESS]
General Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Construction of [SQUARE FOOTAGE] sq ft [ROOM TYPE] addition to existing [HOUSE TYPE].

Foundation:
- [Foundation type: slab/crawl/basement]
- Footings: [DIMENSIONS], [REINFORCEMENT]

Framing:
- [WOOD/STEEL] framing per structural plans by [ENGINEER]
- Roof system: [TYPE] — [PITCH]
- Exterior sheathing: [MATERIAL]

Systems:
- Electrical: [NUMBER] new circuits, [PANEL UPGRADE if needed]
- Plumbing: [DESCRIPTION or "None"]
- HVAC: [EXTENSION/NEW SYSTEM]: [EQUIPMENT]

Exterior:
- Siding: [MATERIAL] to match existing
- Roofing: [MATERIAL] to match existing
- Windows: [NUMBER], [TYPE], U-factor: [VALUE]

Interior:
- Insulation: walls R-[VALUE], ceiling R-[VALUE]
- Drywall: [THICKNESS]
- Flooring: [MATERIAL]
- Trim and paint to match existing

Estimated Value of Work: $[AMOUNT]`,
    },

    'adu-garage': {
      permits: [
        { type: 'building', required: true, notes: 'Full building permit required for habitable space conversion' },
        { type: 'electrical', required: true, notes: 'Separate panel or sub-panel typically required' },
        { type: 'plumbing', required: true, notes: 'Required for kitchen and bathroom in ADU' },
        { type: 'mechanical', required: true, notes: 'Separate HVAC system required for ADU' },
      ],
      documents: [
        'Building permit application',
        'Site plan with ADU location',
        'Full architectural plans (floor plan, elevations, sections)',
        'Structural drawings',
        'Electrical plans',
        'Plumbing plans',
        'Mechanical plans',
        'Title 24 / energy compliance report',
        'Parking plan (replacement parking may be required)',
        'Utility service plan (water/sewer capacity)',
        'Contractor license and insurance',
        ...(highReg ? ['Owner-occupancy declaration (some jurisdictions)', 'Fire sprinkler plans'] : []),
      ],
      timeline: { min: 6, max: 12, unit: 'weeks', complexity: 'complex' },
      inspections: [
        'Foundation inspection',
        'Under-slab plumbing',
        'Framing inspection',
        'Rough electrical',
        'Rough plumbing',
        'Rough mechanical',
        'Insulation inspection',
        'Fire-rated assembly inspection (garage-to-ADU)',
        'Final all trades',
        'Certificate of Occupancy',
      ],
      rejectionReasons: [
        'Missing fire separation between ADU and attached garage (1-hour fire wall)',
        'Ceiling height insufficient for habitable space (minimum 7 ft)',
        'Natural light and ventilation insufficient (8% of floor area for windows)',
        'Separate utility meter not planned when required',
        'Parking replacement not addressed in site plan',
      ],
      costEstimate: {
        min: Math.round(3000 * mult),
        max: Math.round(10000 * mult),
        basis: 'Full permit set — 1.5–2% of project value',
      },
      scopeTemplate: `Scope of Work: ADU / Garage Conversion

Property Address: [ADDRESS]
General Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Conversion of existing [GARAGE TYPE] to [NUMBER]-bedroom Accessory Dwelling Unit (ADU), approximately [SQUARE FOOTAGE] sq ft.

Structural:
- [Garage door replacement with insulated wall and window]
- Structural improvements per engineer: [DESCRIPTION]
- Ceiling height: [HEIGHT] — meets minimum 7 ft habitable space requirement

Systems:
- Electrical: New [AMPERAGE] sub-panel; [NUMBER] circuits
- Plumbing: [BATHROOM/KITCHENETTE] with new supply and drain connections
- HVAC: [SYSTEM TYPE] — [MODEL, EFFICIENCY]

Fire/Life Safety:
- 1-hour fire rated wall between ADU and [garage/main house]
- Smoke and CO detectors per code
- [Fire sprinkler: required/not required] per local ordinance

Insulation:
- Walls: R-[VALUE]
- Roof/Ceiling: R-[VALUE]

Finishes:
- [DESCRIPTION]

Estimated Value of Work: $[AMOUNT]`,
    },

    'pool': {
      permits: [
        { type: 'building', required: true, notes: 'Required for pool shell, barrier, and structural work' },
        { type: 'electrical', required: true, notes: 'Required for pump, lighting, GFCI bonding' },
        { type: 'plumbing', required: true, notes: 'Required for pool plumbing and fill line' },
        { type: 'mechanical', required: false, notes: 'May be required for pool heater' },
      ],
      documents: [
        'Building permit application',
        'Site plan showing pool location and setbacks',
        'Pool design drawings (plan and cross-section)',
        'Barrier/fencing plan (4 ft minimum, self-closing gate)',
        'Electrical bonding diagram',
        'Equipment specifications (pump, filter, heater)',
        'Contractor license (pool specialty license)',
        'Insurance certificate',
        ...(highReg ? ['Soils report', 'Drainage plan'] : []),
      ],
      timeline: { min: 3, max: 6, unit: 'weeks', complexity: 'complex' },
      inspections: [
        'Pre-gunite / excavation inspection',
        'Steel / rebar inspection',
        'Plumbing rough inspection',
        'Electrical bonding inspection',
        'Barrier / fence inspection',
        'Final inspection',
      ],
      rejectionReasons: [
        'Pool barrier not compliant — incorrect height, gaps, or non-self-latching gate',
        'Electrical bonding not installed or improperly connected',
        'Pool too close to property line or structures',
        'Drainage plan not addressed — potential for water runoff issues',
        'Equipment pad not shown or improperly located',
      ],
      costEstimate: {
        min: Math.round(500 * mult),
        max: Math.round(3000 * mult),
        basis: 'Per project value, multiple permit types',
      },
      scopeTemplate: `Scope of Work: Pool / Spa Installation

Property Address: [ADDRESS]
Pool Contractor: [CONTRACTOR NAME], License #[POOL LICENSE]

Work Description:
Installation of new [IN-GROUND/ABOVE-GROUND] [POOL TYPE], approximately [DIMENSIONS], [GALLONS] gallons.

Pool Construction:
- Excavation: [CUBIC YARDS]
- Shell: [GUNITE/FIBERGLASS/VINYL LINER]
- Interior finish: [PLASTER/PEBBLE/TILE]
- Coping: [MATERIAL]
- Deck: [MATERIAL, SQUARE FOOTAGE]

Equipment:
- Pump: [MANUFACTURER, MODEL, HP], variable speed
- Filter: [TYPE, SIZE]
- Heater: [TYPE, BTU] — [GAS/ELECTRIC/HEAT PUMP]
- Automation: [SYSTEM]

Electrical:
- Sub-panel: [AMPERAGE]
- Bonding system per NEC 680
- GFCI protection on all outlets within 20 ft of pool

Safety Barrier:
- [HEIGHT] fence/wall around pool perimeter
- Self-closing, self-latching gate(s)
- Complies with local barrier requirements

Plumbing:
- [INCH] main drain (dual drain anti-entrapment)
- Return jets, skimmer(s)
- Backwash system

Estimated Value of Work: $[AMOUNT]`,
    },

    'window-door': {
      permits: [
        { type: 'building', required: false, notes: 'Required if enlarging or creating new openings; often exempt for like-for-like' },
        { type: 'electrical', required: false, notes: 'Not typically required' },
        { type: 'plumbing', required: false, notes: 'Not required' },
        { type: 'mechanical', required: false, notes: 'Not required' },
      ],
      documents: [
        'Permit application (if required)',
        'Window/door specifications (U-factor, SHGC values)',
        'Rough opening dimensions',
        ...(highReg ? ['Energy compliance documentation', 'Structural header calculations for new openings'] : []),
      ],
      timeline: { min: 1, max: 5, unit: 'days', complexity: 'simple' },
      inspections: [
        'Rough framing inspection (if new opening)',
        'Final inspection (if permit required)',
      ],
      rejectionReasons: [
        'Window energy performance (U-factor/SHGC) does not meet local energy code',
        'New opening requires structural header not shown on plans',
        'Egress window in bedroom does not meet minimum opening dimensions',
        'Safety glazing not specified for hazardous locations (within 18" of floor, near doors)',
        'HOA approval not obtained for visible exterior changes',
      ],
      costEstimate: {
        min: Math.round(75 * mult),
        max: Math.round(300 * mult),
        basis: 'Per opening or flat fee (if permit required)',
      },
      scopeTemplate: `Scope of Work: Window / Door Replacement

Property Address: [ADDRESS]
Contractor: [CONTRACTOR NAME], License #[LICENSE]

Work Description:
Replacement of [NUMBER] windows and/or [NUMBER] doors.

Windows:
- [NUMBER] windows replaced in existing openings (no structural changes)
- [NUMBER] windows with enlarged openings — new header: [SIZE]
- Window specifications: [MANUFACTURER, SERIES]
  - Frame: [MATERIAL]
  - Glazing: [DOUBLE/TRIPLE PANE]
  - U-factor: [VALUE] (meets [CLIMATE ZONE] requirements)
  - SHGC: [VALUE]

Doors:
- [DESCRIPTION: entry/patio/garage]
- Manufacturer: [NAME], Model: [MODEL]

Installation:
- Remove and dispose of existing units
- Flash and waterproof all openings per manufacturer specs
- Interior and exterior trim to match existing
- All egress windows meet minimum 5.7 sq ft opening requirement

Estimated Value of Work: $[AMOUNT]`,
    },
  };

  return baseData[project.type];
}
