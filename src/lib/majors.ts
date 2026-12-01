// Specific majors a student can type into the "your major" box. Each one sits
// inside a broad field from FIELDS (`field`), which is what most listings name.
// A major narrows that: an electrical engineering student still sees awards for
// "engineering", and stops seeing ones that name only biomedical engineering.

// (No imports: profile.ts reads this file, so it must not read profile.ts back.)

export type Major = {
  v: string; // short code, kept in the address as "mj"
  label: string;
  field: string; // the FIELDS code it belongs to
  // What students type: abbreviations and other names, lower case, letters and digits only.
  aka: string[];
  // A regular expression source tested against a scholarship's name and listed fields.
  match: string;
};

export const MAJORS: Major[] = [
  // Engineering
  { v: "aero", label: "Aerospace engineering", field: "engineering", aka: ["ae", "aero", "aeronautical", "astronautical", "aerospace"], match: "\\b(aerospace|aeronautic|astronautic|aviation)" },
  { v: "bme", label: "Biomedical engineering", field: "engineering", aka: ["bme", "bioe", "bioengineering", "biomed"], match: "\\b(biomedical|bioengineering|biological engineering)" },
  { v: "cheme", label: "Chemical engineering", field: "engineering", aka: ["che", "cheme", "chbe", "cbe"], match: "\\bchemical (and \\w+ )?engineering" },
  { v: "civil", label: "Civil engineering", field: "engineering", aka: ["ce", "cee", "structural", "civ"], match: "\\b(civil|structural|transportation engineering|geotechnical)" },
  { v: "compe", label: "Computer engineering", field: "engineering", aka: ["compe", "cpe", "cmpe", "ece", "ce"], match: "\\b(computer engineering|electrical and computer|electrical & computer|\\bece\\b)" },
  { v: "ee", label: "Electrical engineering", field: "engineering", aka: ["ee", "ece", "eecs", "electronics", "elec"], match: "\\b(electrical|electronic|\\bece\\b|power engineering)" },
  { v: "enve", label: "Environmental engineering", field: "engineering", aka: ["enve", "eve", "evse"], match: "\\benvironmental engineering" },
  { v: "ie", label: "Industrial engineering", field: "engineering", aka: ["ie", "isye", "ise", "imse", "ieor", "systems", "industrial and systems", "operations research"], match: "\\b(industrial|systems engineering|manufacturing engineering|operations research)" },
  { v: "matse", label: "Materials science and engineering", field: "engineering", aka: ["mse", "matse", "materials", "metallurgy"], match: "\\b(materials (science|engineering)|metallurg)" },
  { v: "me", label: "Mechanical engineering", field: "engineering", aka: ["me", "meche", "mech", "mae"], match: "\\bmechanical" },
  { v: "nuke", label: "Nuclear engineering", field: "engineering", aka: ["ne", "nuke", "nuclear"], match: "\\bnuclear" },
  { v: "petro", label: "Petroleum engineering", field: "engineering", aka: ["pe", "pete", "petroleum", "oil and gas"], match: "\\b(petroleum|oil and gas)" },
  { v: "constr", label: "Construction management", field: "engineering", aka: ["cm", "construction", "building science"], match: "\\bconstruction" },
  // Computer science and tech
  { v: "cs", label: "Computer science", field: "tech", aka: ["cs", "cse", "compsci", "comp sci", "eecs", "swe", "software", "software engineering", "coding", "programming"], match: "\\b(computer science|computing|software|computer and information science)" },
  { v: "it", label: "Information technology and systems", field: "tech", aka: ["it", "is", "mis", "cis", "information systems", "info tech", "informatics"], match: "\\b(information (systems|technology)|informatics)" },
  { v: "data", label: "Data science", field: "tech", aka: ["ds", "data", "analytics", "data analytics"], match: "\\b(data science|data analytics|analytics)" },
  { v: "cyber", label: "Cybersecurity", field: "tech", aka: ["cyber", "infosec", "security", "cyber security"], match: "\\b(cyber|information security)" },
  // Business
  { v: "acct", label: "Accounting", field: "business", aka: ["acct", "acc", "cpa", "accountancy"], match: "\\baccount" },
  { v: "fin", label: "Finance", field: "business", aka: ["fin", "banking", "investment"], match: "\\b(financ|banking)" },
  { v: "mktg", label: "Marketing", field: "business", aka: ["mktg", "mkt", "sales"], match: "\\b(marketing|sales)\\b" },
  { v: "mgmt", label: "Management", field: "business", aka: ["mgmt", "business administration", "bba", "business admin", "hr", "human resources"], match: "\\b(management|business administration|human resources)" },
  { v: "econ", label: "Economics", field: "business", aka: ["econ", "eco"], match: "\\beconomics" },
  { v: "hosp", label: "Hospitality and tourism", field: "business", aka: ["hospitality", "hotel", "tourism", "hrm"], match: "\\b(hospitality|hotel|tourism)" },
  { v: "scm", label: "Supply chain and logistics", field: "business", aka: ["scm", "supply chain", "logistics", "operations"], match: "\\b(supply chain|logistics)" },
  { v: "entre", label: "Entrepreneurship", field: "business", aka: ["entrepreneur", "startup"], match: "\\bentrepreneur" },
  // Nursing and health
  { v: "nurs", label: "Nursing", field: "health", aka: ["rn", "bsn", "nurse", "lpn", "msn"], match: "\\bnurs" },
  { v: "premed", label: "Pre-med and medicine", field: "health", aka: ["premed", "pre med", "md", "medicine", "medical school", "doctor"], match: "\\b(pre-?med|medicine|medical (school|student|doctor)|physician)" },
  { v: "pharm", label: "Pharmacy", field: "health", aka: ["pharmd", "pharm", "pharmacology"], match: "\\bpharmac" },
  { v: "dent", label: "Dental", field: "health", aka: ["dentistry", "predental", "dental hygiene", "dds"], match: "\\b(dental|dentist)" },
  { v: "pubh", label: "Public health", field: "health", aka: ["mph", "ph", "epidemiology", "health policy"], match: "\\b(public health|epidemiolog)" },
  { v: "kin", label: "Kinesiology and exercise science", field: "health", aka: ["kin", "kines", "exercise science", "sports medicine", "athletic training"], match: "\\b(kinesiolog|exercise science|athletic training|sports medicine)" },
  { v: "pt", label: "Physical or occupational therapy", field: "health", aka: ["pt", "ot", "dpt", "physical therapy", "occupational therapy"], match: "\\b(physical therap|occupational therap)" },
  // Science and math
  { v: "bio", label: "Biology", field: "science", aka: ["bio", "biochem", "biochemistry", "microbiology", "neuroscience", "life sciences"], match: "\\b(biolog|biochem|microbiolog|neuroscience|life science)" },
  { v: "chem", label: "Chemistry", field: "science", aka: ["chem"], match: "\\bchemistry" },
  { v: "phys", label: "Physics", field: "science", aka: ["phys", "astronomy", "astrophysics"], match: "\\b(physics|astronom|astrophysics)" },
  { v: "math", label: "Mathematics", field: "science", aka: ["math", "maths", "applied math"], match: "\\bmath" },
  { v: "stat", label: "Statistics", field: "science", aka: ["stat", "stats", "biostatistics"], match: "\\b(statistics|biostatistics|actuarial)" },
  { v: "envs", label: "Environmental science", field: "science", aka: ["envs", "enviro", "environmental studies", "sustainability", "ecology"], match: "\\b(environmental (science|studies)|ecolog|sustainab|conservation)" },
  { v: "geo", label: "Geology and earth science", field: "science", aka: ["geo", "geoscience", "earth science"], match: "\\b(geolog|geoscience|earth science)" },
  // Social sciences
  { v: "psych", label: "Psychology", field: "social", aka: ["psych", "psyc", "psy"], match: "\\bpsycholog" },
  { v: "soc", label: "Sociology", field: "social", aka: ["soc", "socio"], match: "\\bsociolog" },
  { v: "polisci", label: "Political science", field: "social", aka: ["polisci", "poli sci", "politics", "government", "ps", "international relations", "ir", "public policy"], match: "\\b(political science|government|public policy|international (relations|affairs))" },
  { v: "sw", label: "Social work", field: "social", aka: ["sw", "msw", "bsw"], match: "\\bsocial work" },
  { v: "cj", label: "Criminal justice", field: "social", aka: ["cj", "crim", "criminology", "law enforcement"], match: "\\b(criminal justice|criminolog|law enforcement)" },
  // Arts, music and design
  { v: "music", label: "Music", field: "arts", aka: ["band", "choir", "orchestra", "vocal", "voice"], match: "\\b(music|band|choir|choral|orchestra|vocal)" },
  { v: "art", label: "Art", field: "arts", aka: ["fine arts", "studio art", "bfa", "painting", "visual arts"], match: "\\b(art|arts|painting|sculpture|ceramics)\\b" },
  { v: "theatre", label: "Theatre and dance", field: "arts", aka: ["theater", "drama", "acting", "dance", "performing arts"], match: "\\b(theatre|theater|drama|dance|acting)" },
  { v: "design", label: "Design", field: "arts", aka: ["graphic design", "ux", "fashion", "interior design", "industrial design"], match: "\\b(design|fashion)" },
  { v: "film", label: "Film", field: "arts", aka: ["cinema", "video", "animation", "filmmaking"], match: "\\b(film|cinema|animation)" },
  { v: "arch", label: "Architecture", field: "arts", aka: ["arch", "architect", "landscape architecture"], match: "\\barchitect" },
  // Humanities
  { v: "eng", label: "English and writing", field: "humanities", aka: ["english", "creative writing", "lit", "literature"], match: "\\b(english|writing|literature)" },
  { v: "hist", label: "History", field: "humanities", aka: ["hist"], match: "\\bhistory" },
  { v: "phil", label: "Philosophy and religion", field: "humanities", aka: ["phil", "religion", "theology", "religious studies"], match: "\\b(philosoph|religio|theolog)" },
  { v: "lang", label: "Languages", field: "humanities", aka: ["spanish", "french", "linguistics", "foreign language", "modern languages"], match: "\\b(language|linguistic|spanish|french|german)" },
  // Agriculture
  { v: "ag", label: "Agriculture", field: "agriculture", aka: ["ag", "agribusiness", "agronomy", "farming", "horticulture"], match: "\\b(agricultur|agribusiness|agronom|horticultur|farm)" },
  { v: "ansci", label: "Animal science and pre-vet", field: "agriculture", aka: ["ansci", "prevet", "pre vet", "vet", "veterinary", "dvm"], match: "\\b(animal science|veterinar|dairy|equine)" },
  { v: "forest", label: "Forestry and wildlife", field: "agriculture", aka: ["forestry", "wildlife", "natural resources", "fisheries"], match: "\\b(forestry|wildlife|natural resources|fisheries)" },
  // Communication
  { v: "journ", label: "Journalism", field: "communication", aka: ["journalism", "news", "reporting"], match: "\\b(journalis|broadcast)" },
  { v: "comm", label: "Communications", field: "communication", aka: ["comm", "comms", "media studies", "public relations", "pr", "advertising"], match: "\\b(communication|media|public relations|advertising)" },
];

export const majorOf = (v: string): Major | null => MAJORS.find((m) => m.v === v) ?? null;

const tidy = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

export type MajorChoice = { field: string; major: string; label: string; broad: boolean };

/**
 * What to offer for what a student has typed: specific majors and the broad
 * fields, best first. "ee" finds electrical engineering by its abbreviation,
 * "isye" industrial, "comp" everything that starts that way.
 */
export function suggestMajors(typed: string, fields: { v: string; label: string }[], limit = 7): MajorChoice[] {
  const q = tidy(typed);
  const broad = fields.filter((f) => f.v !== "other").map((f) => ({ field: f.v, major: "", label: f.label, broad: true }));
  if (!q) return broad;
  const squashed = q.replace(/ /g, "");
  const scored: { rank: number; choice: MajorChoice }[] = [];
  for (const m of MAJORS) {
    const label = tidy(m.label);
    const words = label.split(" ");
    let rank = 0;
    if (m.aka.some((a) => a === q || a.replace(/ /g, "") === squashed)) rank = 1;
    else if (label.startsWith(q)) rank = 2;
    else if (words.some((w) => w.startsWith(q))) rank = 3;
    else if (q.length >= 3 && m.aka.some((a) => a.startsWith(q))) rank = 4;
    else if (q.length >= 4 && (label.includes(q) || m.aka.some((a) => a.includes(q)))) rank = 5;
    if (rank) scored.push({ rank, choice: { field: m.field, major: m.v, label: m.label, broad: false } });
  }
  for (const b of broad) {
    const label = tidy(b.label);
    const rank = label.startsWith(q) ? 2.5 : label.split(" ").some((w) => w.startsWith(q)) ? 3.5 : 0;
    if (rank) scored.push({ rank, choice: b });
  }
  return scored.sort((a, b) => a.rank - b.rank).slice(0, limit).map((s) => s.choice);
}
