// ---------- CHRO view (static sample data) ----------

const MIN_GROUP = 5;
const FUNCTIONS = [
	{ name: "Finance", n: 38, invited: 52,
		tasks: ["First checks of invoices and reconciliations", "Pulling figures from several systems"],
		concerns: ["Job security", "Accountability for AI errors"],
		questions: ["Which tools and data are approved?", "What happens to roles like ours?"] },
	{ name: "Customer Service", n: 54, invited: 80,
		tasks: ["First drafts of replies", "Finding order history quickly"],
		concerns: ["Tone and quality of AI replies", "Job security"],
		questions: ["What training will we get?"] },
	{ name: "HR", n: 12, invited: 18,
		tasks: ["Drafting job ads and policies"],
		concerns: ["Personal data in AI tools"],
		questions: ["Which tools and data are approved?"] },
	{ name: "Legal", n: 3, invited: 6 }
];

function buildChro() {
	const root = document.getElementById("chro");
	root.innerHTML = FUNCTIONS.map(f => {
		if (f.n < MIN_GROUP) {
			return `<div class="fn hidden"><h3>${f.name}</h3><p class="muted">${f.n} approved summaries</p><p>Hidden: below the minimum group size of ${MIN_GROUP}.</p></div>`;
		}
		const ul = arr => `<ul>${arr.map(x => `<li>${x}</li>`).join("")}</ul>`;
		return `<div class="fn"><h3>${f.name}</h3><p class="muted">${f.n} of ${f.invited} approved a summary</p>
			<h4>Tasks AI could help with</h4>${ul(f.tasks)}
			<h4>Top concerns</h4>${ul(f.concerns)}
			<h4>Questions for leadership</h4>${ul(f.questions)}</div>`;
	}).join("");
}

buildChro();
