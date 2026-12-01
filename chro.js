// ---------- CHRO view (static sample data) ----------
// Assumptions: Northwind has 2,000 employees. IT and Product Engineering (about 400) are not invited,
// since most of today's weekly AI users are already there. 1,600 invited, 81% approve a summary.

const EMPLOYEES = 2000;
const EXCLUDED = 400;
const MIN_GROUP = 5;

const FUNCTIONS = [
	{ name: "Customer Service", n: 349, invited: 420,
		tasks: ["First drafts of replies", "Finding order history quickly"],
		concerns: ["Tone and quality of AI replies", "Job security"],
		questions: ["What training will we get?"] },
	{ name: "Operations", n: 284, invited: 360,
		tasks: ["Shift and stock reports", "Summarising incident logs"],
		concerns: ["AI errors in safety-critical work", "Time to learn new tools"],
		questions: ["Who signs off on AI-assisted reports?"] },
	{ name: "Sales", n: 228, invited: 300,
		tasks: ["Meeting notes and follow-up emails", "Preparing customer briefs"],
		concerns: ["Customer data in AI tools"],
		questions: ["Which tools and data are approved?"] },
	{ name: "Finance", n: 160, invited: 190,
		tasks: ["First checks of invoices and reconciliations", "Pulling figures from several systems"],
		concerns: ["Job security", "Accountability for AI errors"],
		questions: ["Which tools and data are approved?", "What happens to roles like ours?"] },
	{ name: "Marketing", n: 109, invited: 130,
		tasks: ["First drafts of campaign copy", "Summarising market research"],
		concerns: ["Brand voice and quality"],
		questions: ["What training will we get?"] },
	{ name: "HR", n: 77, invited: 90,
		tasks: ["Drafting job ads and policies"],
		concerns: ["Personal data in AI tools"],
		questions: ["Which tools and data are approved?"] },
	{ name: "Procurement", n: 58, invited: 70,
		tasks: ["Comparing supplier offers"],
		concerns: ["Job security"],
		questions: ["What happens to roles like ours?"] },
	{ name: "Legal", n: 27, invited: 34,
		tasks: ["First review of standard contracts"],
		concerns: ["Confidentiality", "Accuracy of AI output"],
		questions: ["Which tools and data are approved?"] },
	{ name: "Internal Audit", n: 4, invited: 6 }
];

const fmt = n => n.toLocaleString("en-US");
const pct = (a, b) => Math.round(100 * a / b) + "%";

function buildChro() {
	const invited = FUNCTIONS.reduce((s, f) => s + f.invited, 0);
	const approved = FUNCTIONS.reduce((s, f) => s + f.n, 0);
	const shown = FUNCTIONS.filter(f => f.n >= MIN_GROUP).length;

	document.getElementById("chro-stats").innerHTML = [
		[fmt(EMPLOYEES), "employees at Northwind"],
		[fmt(invited), `invited. IT and Product Engineering (about ${fmt(EXCLUDED)}) not included`],
		[fmt(approved), "approved summaries"],
		[pct(approved, invited), "response rate (assumption: 81%)"],
		[`${shown} of ${FUNCTIONS.length}`, `functions shown. Hidden: fewer than ${MIN_GROUP} summaries`]
	].map(([v, l]) => `<div class="stat"><span class="stat-v">${v}</span><span class="stat-l">${l}</span></div>`).join("");

	const ul = arr => `<ul>${arr.map(x => `<li>${x}</li>`).join("")}</ul>`;
	document.getElementById("chro").innerHTML = FUNCTIONS.map(f => {
		if (f.n < MIN_GROUP) {
			return `<div class="fn hidden"><h3>${f.name}</h3><p class="muted">${f.invited} invited</p><p>Hidden: fewer than ${MIN_GROUP} approved summaries, so no themes are shown.</p></div>`;
		}
		return `<div class="fn"><h3>${f.name}</h3><p class="muted">${fmt(f.n)} of ${fmt(f.invited)} approved a summary (${pct(f.n, f.invited)})</p>
			<h4>Tasks AI could help with</h4>${ul(f.tasks)}
			<h4>Top concerns</h4>${ul(f.concerns)}
			<h4>Questions for leadership</h4>${ul(f.questions)}</div>`;
	}).join("");
}

buildChro();
