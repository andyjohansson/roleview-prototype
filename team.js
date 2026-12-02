// ---------- Team brief (static sample data) ----------
// What a team sees once the interview round has closed for everyone.
// Sample team: Accounts Payable in Finance, Sam's team from the employee interview.
// Assumptions: 8 people in the team, 7 approved a summary, minimum group size 5.

const TEAM = "Accounts Payable, Finance";
const CLOSED = "28 Nov 2026";
const MEMBERS = 8;
const APPROVED = 7;
const MIN_GROUP = 5;

// Same text as the priorities screen in the employee interview (index.html)
const PRIORITIES = [
	["Less manual, repetitive work,", "so more time goes to judgment and people."],
	["Faster, more accurate answers", "to customers and colleagues."],
	["Safe use.", "Company and personal data only in approved tools."]
];

// Tasks match the task lines in app.js, so they read like Sam's and colleagues' summaries
const TASKS = [
	{ text: "First check of invoices against purchase orders", count: 5 },
	{ text: "First draft of the month-end report commentary", count: 4 },
	{ text: "Finding order and delivery details across systems", count: 4 },
	{ text: "First drafts of replies to suppliers about payments", count: 3 }
];

// Order: only by how many raised it. No priority ranking, the team decides what matters
TASKS.sort((a, b) => b.count - a.count);

const CONCERNS = [
	{ text: "Being accountable for errors in AI-assisted work", count: 4 },
	{ text: "Not sure which tools and data are approved", count: 4 },
	{ text: "Job security as AI changes the work", count: 3 }
];

// Rare signals: shown without counts, so one or two people can't be singled out
const RARE = [
	"Supplier bank details should never go into an AI tool",
	"AI could flag duplicate invoices before payment",
	"Worried the month-end deadline leaves no time to learn new tools"
];

const STEPS = [
	"Read the tasks above together. Which one would save the team the most time?",
	"Check it against the worries. Can you try it safely, with approved tools and a person checking the output?",
	"Pick one task and one person to try it first. Two weeks is enough.",
	"Send your task to HR via the form. Leadership addresses the worries company-wide."
];

const count = n => `<span class="count">Raised by ${n} of ${APPROVED}</span>`;

function buildTeam() {
	document.getElementById("team-closed").innerHTML = `<strong>Round 1 closed</strong> · ${CLOSED} (sample date)`;

	document.getElementById("team-stats").innerHTML = [
		[MEMBERS, "people in the team"],
		[APPROVED, "approved summaries"],
		["✓", `Minimum group size of ${MIN_GROUP} met, so the team gets its own brief`]
	].map(([v, l]) => `<div class="stat"><span class="stat-v">${v}</span><span class="stat-l">${l}</span></div>`).join("");

	document.getElementById("team-priorities").innerHTML = PRIORITIES
		.map(([b, rest]) => `<li><strong>${b}</strong> ${rest}</li>`).join("");

	document.getElementById("team-tasks").innerHTML = TASKS
		.map(t => `<div class="team-item"><span>${t.text}</span><span class="meta">${count(t.count)}</span></div>`).join("");

	document.getElementById("team-concerns").innerHTML = CONCERNS
		.map(c => `<div class="team-item"><span>${c.text}</span><span class="meta">${count(c.count)}</span></div>`).join("");

	document.getElementById("team-rare").innerHTML = RARE.map(r => `<li>${r}</li>`).join("");
	document.getElementById("team-steps").innerHTML = STEPS.map(s => `<li>${s}</li>`).join("");
}

buildTeam();
