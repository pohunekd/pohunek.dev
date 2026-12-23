import type { Status } from './status';

export interface RoadmapIssue {
	/** Issue number in zajca/pohunek. */
	number: number;
}

export interface RoadmapTrack {
	title: string;
	goal: string;
	status: Status;
	statusNote: string;
	/** Closed and total child issues of the first linked epic. */
	progress?: { done: number; total: number };
	/** Epics and issues in zajca/pohunek; empty only for work tracked in a private repository. */
	issues: readonly RoadmapIssue[];
}

/** The open milestone the next core release is cut from. */
export interface RoadmapMilestone {
	/** Milestone number in zajca/pohunek, as in `/milestone/<number>`. */
	number: number;
	title: string;
	progress: { done: number; total: number };
	/** Open epics and work areas of the milestone, with the outcome each one delivers; closed epics belong to the tracks. */
	epics: readonly { issue: number; title: string; outcome: string }[];
}

/**
 * When the counts below were read from GitHub. Update it together with them: the epics and
 * milestones are the source of truth, and this page is reconciled at each core release.
 */
export const roadmapAsOf = '2026-12-23';

/** Core release the roadmap was reconciled against. */
export const roadmapRelease = 'v0.49.0';

export const nextMilestone: RoadmapMilestone = {
	number: 26,
	title: '0.50',
	progress: { done: 0, total: 8 },
	epics: [
		{
			issue: 1563,
			title: 'Moving sessions between computers',
			outcome: 'Move a session to another computer and back, with its agent conversation and uncommitted changes.',
		},
		{
			issue: 2933,
			title: 'Sandboxed shell sessions',
			outcome:
				'Start a shell session in a virtual machine and take out only the changes you reviewed. Agents in a sandbox follow later (#2920).',
		},
	],
};

/** Epic links follow the open and closed state of zajca/pohunek issues on `roadmapAsOf`. */
export const roadmapTracks: readonly RoadmapTrack[] = [
	{
		title: 'Runtime plugin packages',
		goal: 'Pi, Codex, Claude Code and Hermes are signed, content-addressed runtime packages installed per host, and every release carries them for offline installs. Only shell stays built in.',
		status: 'shipped',
		statusNote: 'epic closed',
		progress: { done: 45, total: 46 },
		issues: [{ number: 139 }],
	},
	{
		title: 'Plugins outside core',
		goal: 'Plugins live in their own repositories and become installable by id through the signed official index, refreshed on the host between core releases. The plugin kit and its CI check a package the way the official pipeline does.',
		status: 'in-progress',
		statusNote: 'index and kit shipped',
		progress: { done: 14, total: 18 },
		issues: [{ number: 1609 }],
	},
	{
		title: 'More agents',
		goal: 'Further agent runtimes as packages: Pi, Muse Code, Mistral Vibe, Antigravity, Cline and OpenCode 2.x are available. A deeper OpenCode integration through an owned-server session backend is still open.',
		status: 'in-progress',
		statusNote: 'six packages out; owned-server pilot open',
		progress: { done: 6, total: 11 },
		issues: [{ number: 1946 }, { number: 1950 }],
	},
	{
		title: 'Agents that run agents',
		goal: 'Launch profiles with options and presets, sessions as a tree with recursive removal and attention isolation, and rights that let a session manage only the sessions it started.',
		status: 'shipped',
		statusNote: '0.43 and 0.44',
		progress: { done: 4, total: 4 },
		issues: [{ number: 2150 }, { number: 2167 }],
	},
	{
		title: 'Attach and terminal fidelity',
		goal: 'Reattaching replays what you missed instead of repainting everything, full-screen repaints arrive without flicker, and the client that attached last owns the terminal size and input.',
		status: 'shipped',
		statusNote: '0.46 and 0.47',
		issues: [{ number: 2536 }, { number: 2533 }, { number: 2534 }],
	},
	{
		title: 'Speed and resource use',
		goal: 'Fewer copies of terminal output on its way to your clients, faster repaint when you attach, and a lighter daemon and command line.',
		status: 'shipped',
		statusNote: '0.46 and 0.47',
		progress: { done: 7, total: 7 },
		issues: [{ number: 2159 }, { number: 2748 }],
	},
	{
		title: 'Moving sessions between computers',
		goal: 'Take a session to another computer and back with its agent conversation and uncommitted changes. You allow the target computers per project, and logins and ignored files stay where they are. Not available yet.',
		status: 'in-progress',
		statusNote: 'being built',
		issues: [{ number: 1563 }],
	},
	{
		title: 'Sandboxed sessions',
		goal: 'Run a session inside a virtual machine on Linux and take out only the changes you reviewed. Shell sessions come first, agents follow. Not available yet.',
		status: 'in-progress',
		statusNote: 'groundwork in place, switched off',
		issues: [{ number: 2920 }],
	},
	{
		title: 'Delegated task runs',
		goal: 'Tasks and turns over ordinary sessions, with a blocking wait and typed results, so agents can delegate work reliably.',
		status: 'in-progress',
		statusNote: 'RFC accepted, WS1 protocol started',
		progress: { done: 3, total: 16 },
		issues: [{ number: 182 }, { number: 219 }],
	},
	{
		title: 'Durability and detection',
		goal: 'Recovery from crashes and host-wide session loss in one action, with a note that tells a resumed agent about the crash, warnings before host memory runs out, and explainable working, blocked and idle detection. Detection reads OSC signals first (OSC 9;4, and OSC 7501 for Claude Code 2.1.309 and later) and falls back to screen text.',
		status: 'in-progress',
		statusNote: 'detection and recovery shipped, epic open',
		progress: { done: 6, total: 6 },
		issues: [{ number: 426 }, { number: 67 }],
	},
	{
		title: 'macOS',
		goal: 'Native Apple Silicon hosts with launchd-owned durable workers. The acceptance gate (#105) is still open as follow-up work.',
		status: 'shipped',
		statusNote: 'supported',
		issues: [{ number: 94 }, { number: 105 }],
	},
	{
		title: 'Optional team relay',
		goal: 'A multi-team control plane. Hosts open the WireGuard link to the relay themselves. The direct owner path stays first-class. Developed in a separate private repository, so its issues have no public link.',
		status: 'in-progress',
		statusNote: 'authentication done, transport pending',
		issues: [],
	},
	{
		title: 'Dark factory',
		goal: 'Unattended manager and auditor delegation over the team relay, built as a client of the relay. Tracked in the same private repository.',
		status: 'design',
		statusNote: 'design',
		issues: [],
	},
];
