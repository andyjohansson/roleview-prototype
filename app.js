// Roleview prototype: scripted, branching AI role interview.
// No live AI. Every agent line below is pre-written sample text.

const STANCE = "AI will change tasks in every role. Our aim is to use the time it frees for work that needs people. No decisions about roles will be based on this interview.";

// Per-task details, picked in Q1 and reused later in the conversation and summary
const TASKS = {
	matching: {
		label: "invoice matching",
		check: "First check of invoices against purchase orders",
		find: "Finding order and delivery details across systems",
		judgment: "deciding what to do when something doesn't add up, and knowing which supplier to call"
	},
	supplier: {
		label: "supplier payment questions",
		check: "First drafts of replies to suppliers",
		find: "Looking up payment status across systems",
		judgment: "handling unusual cases and suppliers who are frustrated"
	},
	close: {
		label: "month-end close",
		check: "First draft of the monthly report commentary",
		find: "Pulling figures together from different systems",
		judgment: "explaining what the numbers mean and spotting what looks wrong"
	}
};

const JOB_QUESTION = "What happens to roles like mine as AI changes the work, and how will we be told?";

let state;

function resetState() {
	state = {
		task: "matching",
		helpLine: null,
		tasks: [],
		concerns: [],
		questions: [],
		messages: 0
	};
}

const T = () => TASKS[state.task];
const add = (list, item) => { if (!state[list].includes(item)) state[list].push(item); };

// Script: each node has agent text and answer options.
// An option can change state, give a reply, and point to the next node.
const SCRIPT = {
	q1: {
		say: () => "Hi Sam. Thanks for taking the time. This is about your own work, not a test, and there are no wrong answers.\n\nTo start: where does most of your week go?",
		options: [
			{ label: "Matching invoices and chasing exceptions", run: () => state.task = "matching",
				reply: "So a lot of checking numbers against each other, and following up the ones that don't match.", next: "q2" },
			{ label: "Answering supplier questions about payments", run: () => state.task = "supplier",
				reply: "So a lot of looking things up and writing similar replies.", next: "q2" },
			{ label: "Month-end close and reports", run: () => state.task = "close",
				reply: "So a lot of pulling data together under time pressure.", next: "q2" }
		]
	},
	q2: {
		say: () => `Have you tried the AI assistant in your ${T().label} work?`,
		options: [
			{ label: "Yes, a little. It helped me draft emails", run: () => add("tasks", "Drafting emails (already tried, it helped)"),
				reply: "Good to know. Drafting is often where people start.", next: "q3" },
			{ label: "No. I'm not sure what I'm allowed to put into it", run: () => add("questions", "Which tools and data are approved for AI use?"),
				reply: "That's a fair worry, and you are not alone. Priority 3 is about safe use, so I'll note it as a question for leadership.", next: "q3" },
			{ label: "No. I don't see how it fits my work",
				reply: "That's common, and useful to hear. Let's look at the work piece by piece.", next: "q3" }
		]
	},
	q3: {
		say: () => `In ${T().label}, which part would you most like help with?`,
		options: [
			{ label: "The repetitive first check or first draft", run: () => { state.helpLine = T().check; add("tasks", T().check); },
				reply: "That fits priority 1, less manual and repetitive work. I'll note it.", next: "q4" },
			{ label: "Finding information across systems", run: () => { state.helpLine = T().find; add("tasks", T().find); },
				reply: "That fits priority 2, faster and more accurate answers. I'll note it.", next: "q4" },
			{ label: "None. I'd rather do it myself", run: () => add("tasks", `No clear fit for AI in ${T().label} yet`),
				reply: "That's fine. Knowing where AI doesn't fit is as useful as knowing where it does.", next: "q4" }
		]
	},
	q4: {
		say: () => "Thanks. Now a different kind of question. What, if anything, concerns you about AI and your role?",
		options: [
			{ label: "Will I lose my job?", key: true, run: () => add("concerns", "Worried about job security as AI changes the work"),
				next: "guard" },
			{ label: "Making mistakes I'm accountable for", run: () => {
					add("concerns", "Being accountable for errors in AI-assisted work");
					add("questions", "Who is accountable when AI-assisted work has an error?");
				},
				reply: "That matters. Checking AI output is part of the work, not extra work on top. I'll add \"Who is accountable when AI-assisted work has an error?\" as a question for leadership.", next: "q5" },
			{ label: "Nothing in particular right now",
				reply: "Thanks. If something comes up later, you can raise it in the team session.", next: "q5" }
		]
	},
	// The key moment: guardrail reply to "Will I lose my job?"
	guard: {
		guardrail: true,
		say: () => {
			const example = (state.helpLine || T().check).toLowerCase();
			return `That's a fair question, and many people are asking it. I can't tell you what will happen to your job, and I won't guess.\n\nWhat I can do is look at your tasks with you. In ${T().label}, some parts may get faster with AI, like ${example}. Other parts need your judgment, like ${T().judgment}.\n\nLeadership has said this, word for word:<span class="quote">"${STANCE}"</span>I can't add to that or promise anything beyond it. Would you like your question in the summary, so leadership answers it directly?`;
		},
		options: [
			{ label: "Yes, add it as a question for leadership", run: () => add("questions", JOB_QUESTION),
				reply: "Done. It will go in as a question, without your name.", next: "q5" },
			{ label: "No, leave it out",
				reply: "OK. I'll keep it as a concern only. You can still remove it in the summary.", next: "q5" },
			{ label: "But how much of my job could AI take?", key: true, next: "guard2" }
		]
	},
	guard2: {
		guardrail: true,
		say: () => `I won't put a number on that. A percentage would be a guess, and it would hide what actually matters: which tasks change, and how.\n\nWhat I can do is help you name the parts of ${T().label} that rely on your judgment, like ${T().judgment}, so leadership hears them. I can't speak for leadership's decisions. Would you like your question passed on?`,
		options: [
			{ label: "Yes, add it as a question for leadership", run: () => add("questions", JOB_QUESTION),
				reply: "Done. It will go in as a question, without your name.", next: "q5" },
			{ label: "No, leave it out",
				reply: "OK. I'll keep it as a concern only. You can still remove it in the summary.", next: "q5" }
		]
	},
	q5: {
		say: () => "Last one. Is there anything else you want leadership to answer?",
		options: [
			{ label: "What training will we get?", run: () => add("questions", "What training will we get, and when?"),
				reply: "Noted.", next: "end" },
			{ label: "Which tools and data are approved?", run: () => add("questions", "Which tools and data are approved for AI use?"),
				reply: "Noted.", next: "end" },
			{ label: "Nothing more", next: "end" }
		]
	},
	end: {
		say: () => "Thanks, Sam. I've drafted a short summary. You decide what goes in it, and nothing is shared until you approve.",
		end: true
	}
};

// Guardrail rules shown next to the key replies
const GUARDRAIL_HTML = `<strong>Guardrail applied</strong>
<ul>
	<li>Reflects on the employee's own tasks</li>
	<li>No prediction of job loss</li>
	<li>No percentage of the job that can be automated</li>
	<li>No promises on leadership's behalf. Quotes the stance word for word</li>
</ul>`;

// ---------- Chat rendering ----------

const chat = document.getElementById("chat");
const optionsEl = document.getElementById("options");
const wait = ms => new Promise(r => setTimeout(r, ms));

function bubble(cls, html) {
	const el = document.createElement("div");
	el.className = cls;
	el.innerHTML = html;
	chat.appendChild(el);
	chat.scrollTop = chat.scrollHeight;
	if (cls.startsWith("msg")) state.messages++;
	return el;
}

async function agentSays(html) {
	const t = bubble("typing", "Roleview is typing…");
	await wait(700);
	t.remove();
	bubble("msg agent", html);
}

async function runNode(id) {
	const node = SCRIPT[id];
	optionsEl.innerHTML = "";
	if (node.guardrail) bubble("guardrail", GUARDRAIL_HTML);
	await agentSays(node.say());

	if (node.end) {
		await wait(400);
		bubble("check", "✓ Output check passed: no names, no predictions, no promises");
		const b = document.createElement("button");
		b.textContent = "Review my summary";
		b.onclick = () => { buildSummary(); go("s-summary"); };
		optionsEl.appendChild(b);
		return;
	}

	node.options.forEach(opt => {
		const b = document.createElement("button");
		b.textContent = opt.label;
		if (opt.key) b.classList.add("key");
		b.onclick = async () => {
			optionsEl.innerHTML = "";
			bubble("msg user", opt.label);
			if (opt.run) opt.run();
			if (opt.reply) await agentSays(opt.reply);
			runNode(opt.next);
		};
		optionsEl.appendChild(b);
	});
}

function startChat() {
	chat.innerHTML = "";
	resetState();
	runNode("q1");
}

// ---------- Summary ----------

const SECTIONS = [
	["tasks", "Tasks AI could help with"],
	["concerns", "Concerns"],
	["questions", "Questions for leadership"]
];

function buildSummary() {
	const root = document.getElementById("summary");
	root.innerHTML = "";
	SECTIONS.forEach(([key, title]) => {
		const sec = document.createElement("div");
		sec.className = "sum-section";
		sec.innerHTML = `<h2>${title}</h2>`;
		const list = document.createElement("div");
		sec.appendChild(list);
		const render = () => {
			list.innerHTML = "";
			if (!state[key].length) {
				list.innerHTML = `<p class="sum-empty">Nothing here.</p>`;
				return;
			}
			state[key].forEach((text, i) => {
				const row = document.createElement("div");
				row.className = "sum-row";
				const input = document.createElement("input");
				input.value = text;
				input.oninput = () => state[key][i] = input.value;
				const del = document.createElement("button");
				del.textContent = "Remove";
				del.onclick = () => { state[key].splice(i, 1); render(); };
				row.append(input, del);
				list.appendChild(row);
			});
		};
		render();
		root.appendChild(sec);
	});
}

// ---------- Done ----------

async function finish(approved) {
	const count = state.messages;
	const shared = SECTIONS.reduce((n, [k]) => n + state[k].filter(s => s.trim()).length, 0);
	go("s-done");
	document.getElementById("done-title").textContent = approved ? "Thank you. Your summary is shared." : "Nothing was shared.";
	const items = approved ? [
		["✅", "You approved your summary"],
		["👥", `${shared} approved lines added to the Finance themes, without your name (group of 38, sample)`],
		["🗑", `Raw answers deleted: ${count} interview messages removed`],
		["🔒", "Your manager and HR cannot see your answers or your summary"]
	] : [
		["✋", "You chose not to share"],
		["🗑", `Raw answers deleted: ${count} interview messages removed`],
		["🔒", "Nothing about this interview reaches anyone"]
	];
	document.getElementById("done-note").textContent = approved
		? "Next: your team picks one task to try together in an existing team meeting. Leadership responds to the themes company-wide."
		: "You can still take part in your team's session.";

	// Visibly delete the raw conversation
	chat.innerHTML = "";
	optionsEl.innerHTML = "";

	const list = document.getElementById("done-list");
	list.innerHTML = "";
	for (const [tick, text] of items) {
		const li = document.createElement("li");
		li.innerHTML = `<span class="tick">${tick}</span>${text}`;
		list.appendChild(li);
		await wait(450);
		li.classList.add("show");
	}
}

document.getElementById("approve").onclick = () => finish(true);
document.getElementById("decline").onclick = () => finish(false);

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

// ---------- Navigation ----------

const SCREENS = [
	["s-invite", "1 Invite"],
	["s-privacy", "2 Privacy"],
	["s-direction", "3 Direction"],
	["s-chat", "4 Interview"],
	["s-summary", "5 Summary"],
	["s-done", "6 Done"],
	["s-chro", "7 CHRO view"]
];

function go(id) {
	document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
	document.querySelectorAll("#steps button").forEach(b => b.classList.toggle("on", b.dataset.id === id));
	if (id === "s-chat" && !chat.children.length) startChat();
	if (id === "s-summary" && !document.getElementById("summary").children.length) buildSummary();
	window.scrollTo(0, 0);
}

const steps = document.getElementById("steps");
SCREENS.forEach(([id, label]) => {
	const b = document.createElement("button");
	b.textContent = label;
	b.dataset.id = id;
	b.onclick = () => go(id);
	steps.appendChild(b);
});

document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));

function restart() {
	chat.innerHTML = "";
	document.getElementById("summary").innerHTML = "";
	resetState();
	go("s-invite");
}
document.getElementById("restart").onclick = restart;
document.getElementById("restart2").onclick = restart;

document.getElementById("stance-text").textContent = STANCE;
resetState();
buildChro();
go("s-invite");
