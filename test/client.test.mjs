// Client-bundle contract: module-loader id, Plugins-panel registration key,
// the view boundary, and the exported components. The bundle is a plain
// factory, so a small window/react stub can load it without a browser.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { loadHost } from "./support/harness.mjs";

const host = await loadHost();
const pkg = JSON.parse(readFileSync(path.resolve("package.json"), "utf8"));

// ── browser shell stubs ────────────────────────────────────────────────────
const styleTags = [];
globalThis.document = {
	querySelector: () => null,
	createElement: () => ({ dataset: {}, textContent: "" }),
	head: { appendChild: (tag) => styleTags.push(tag) }
};

let captured = null;
globalThis.window = {
	__ModuleLoader__: {
		load: (entry) => { captured = entry; }
	}
};

/** Minimal hook implementation: enough to construct elements, no effects. */
function installHooks() {
	const states = [];
	let cursor = 0;
	return {
		useState(initial) {
			const index = cursor++;
			if (!(index in states)) states[index] = typeof initial === "function" ? initial() : initial;
			return [states[index], (next) => { states[index] = typeof next === "function" ? next(states[index]) : next; }];
		},
		useEffect() {},
		useRef(initial) { return { current: initial }; },
		useCallback(fn) { return fn; },
		useSyncExternalStore(_subscribe, snapshot) { return snapshot(); },
		Fragment: Symbol("Fragment")
	};
}

const react = installHooks();
const jsxRuntime = {
	jsx: (type, props, key) => ({ type, props: props ?? {}, key }),
	jsxs: (type, props, key) => ({ type, props: props ?? {}, key }),
	Fragment: react.Fragment
};

const code = readFileSync(path.resolve("lib/client.js"), "utf8");
const factory = new Function("window", "document", "require", code);
factory(globalThis.window, globalThis.document, (specifier) => {
	if (specifier === "react") return react;
	if (specifier === "react/jsx-runtime") return jsxRuntime;
	throw new Error(`unexpected require in client bundle: ${specifier}`);
});

test("the bundle registers under the package name", () => {
	assert.ok(captured !== null, "window.__ModuleLoader__.load was called");
	assert.equal(captured.id, pkg.name);
	assert.equal(typeof captured.factory, "function");
	assert.equal(host.name, pkg.name);
	const patch = readFileSync(path.resolve("cordis.patch.yml"), "utf8");
	assert.ok(patch.includes(`name: "${pkg.name}"`), "the profile can resolve the renamed package");
	assert.ok(patch.includes(`id: ${host.namespace}`), "existing settings overrides retain their entry id");
});

test("apply registers the header pill widget and the Plugins-panel config page", () => {
	const registrations = [];
	const ctx = {
		effect: (fn) => { fn(); return () => {}; },
		locale: { register: () => () => {} },
		slots: {
			inject: (_name, callback) => { callback(); },
			register: (options, component) => {
				registrations.push({ options, component });
				return () => {};
			}
		}
	};
	const exports = captured.factory((specifier) => {
		if (specifier === "react") return react;
		if (specifier === "react/jsx-runtime") return jsxRuntime;
		throw new Error(specifier);
	});
	exports.apply(ctx);

	const header = registrations.find((entry) => entry.options.name === "conversation.session.header.utilities");
	assert.ok(header !== undefined, "conversation.session.header.utilities registered");
	assert.equal(header.options.id, pkg.name);
	assert.equal(header.options.order, -10);
	assert.equal(registrations.find((entry) => entry.options.name === "sidebar.footer.action"), undefined);

	const config = registrations.find((entry) => entry.options.name === "plugins.bundle.config");
	assert.ok(config !== undefined, "plugins.bundle.config registered");
	assert.equal(config.options.key, pkg.name, "the config cell is keyed by the package name");
	assert.equal(config.options.locale, "dsh-opencode-go-usage");
});

test("summary view is a plain string; page view mounts the settings page", () => {
	const exports = captured.factory((specifier) => {
		if (specifier === "react") return react;
		if (specifier === "react/jsx-runtime") return jsxRuntime;
		throw new Error(specifier);
	});
	const summary = exports.BundleConfig({ view: "summary" });
	assert.equal(typeof summary, "string");
	assert.ok(summary.length > 0);

	const page = exports.BundleConfig({ view: "page" });
	assert.ok(page !== null && typeof page === "object", "page view returns an element");
	assert.equal(page.type, exports.SettingsPage);
});

test("top-level bundle code does not collide with another plugin's globals", () => {
	// The shell evaluates every client bundle as a classic script in one shared
	// global lexical scope. literature-search (and others) declare a top-level
	// `PACKAGE_NAME`; our bundle must keep its own names factory-local or it
	// makes the whole web boot fail with "Identifier has already been declared".
	const context = vm.createContext({
		window: { __ModuleLoader__: { load() {} } }
	});
	vm.runInContext('var PACKAGE_NAME = "@astervolans/dsh-literature-search"; var CONFIG_KEY = PACKAGE_NAME;', context);
	const code = readFileSync(path.resolve("lib/client.js"), "utf8");
	assert.doesNotThrow(
		() => vm.runInContext(code, context),
		"client bundle must not declare top-level lexical identifiers"
	);
});

test("host and client agree on the quotaSource values", () => {
	const text = readFileSync(path.resolve("lib/client.js"), "utf8");
	for (const source of host.QUOTA_SOURCES) {
		assert.ok(text.includes(`"${source}"`), `client mentions ${source}`);
	}
	assert.ok(text.includes("/opencode-go/settings"), "client calls the settings route");
	assert.ok(text.includes("plugins.bundle.config"), "client uses the official config slot");
});

function renderWidget({ data = null, error = null, wide = true, selection } = {}) {
	let cursor = 0;
	const values = [data, error, 0, false, data ? Date.now() : null, 0];
	const hooks = { ...installHooks(), useState: () => [values[cursor++], () => {}] };
	const client = captured.factory((specifier) => specifier === "react" ? hooks : jsxRuntime);
	const elements = [];
	const visit = (element) => {
		if (element === null || element === undefined || element === false) return;
		if (Array.isArray(element)) return element.forEach(visit);
		if (typeof element !== "object") { elements.push(element); return; }
		if (typeof element.type === "function") return visit(element.type(element.props));
		elements.push(element);
		visit(element.props.children);
	};
	visit(client.Widget({ wide, selection, t: (key, params) => key + (params ? JSON.stringify(params) : "") }));
	return {
		elements,
		find: (className) => elements.filter((el) => el?.props?.className?.split(" ").includes(className)),
		text: elements.filter((el) => typeof el !== "object").join(" ")
	};
}

function widgetData({ monthly = 63, resetsAt = new Date(Date.now() + 10 * 86400e3).toISOString(), ...extra } = {}) {
	return {
		usage: {
			monthly: { percent: monthly, status: "ok", resetsAt },
			rolling: { percent: 0, status: "ok", resetsAt: new Date(Date.now() + 5 * 3600e3).toISOString() },
			weekly: { percent: 8, status: "ok", resetsAt: new Date(Date.now() + 6 * 86400e3).toISOString() }
		},
		source: "opencode-go", account: { name: "astervolans" }, ...extra
	};
}

test("widget promotes monthly quota and renders one accessible meter per window", () => {
	const view = renderWidget({ data: widgetData() });
	assert.equal(view.find("ocg-monthly-value")[0].props.children, "63%");
	assert.equal(view.find("ocg-row").length, 2);
	assert.equal(view.find("ocg-meter").length, 3);
	assert.equal(view.find("ocg-marker").length, 3);
	assert.equal(view.find("ocg-timetrack").length, 0);
	assert.ok(view.find("ocg-meter").every((el) => el.props.role === "progressbar"));
	assert.equal(view.find("ocg-refresh")[0].props["aria-label"], "refresh");
});

test("unknown reset times hide time markers and pace without hiding quota", () => {
	for (const resetsAt of ["invalid", null, ""]) {
		const view = renderWidget({ data: widgetData({ resetsAt }) });
		assert.equal(view.find("ocg-monthly-value")[0].props.children, "63%");
		assert.equal(view.find("ocg-time").length, 0);
		assert.equal(view.find("ocg-pace").length, 0);
		assert.equal(view.find("ocg-marker").length, 2);
		assert.equal(view.find("ocg-countdown")[0].props.children, "");
	}
});

test("pace compares quota with elapsed time and tolerates small estimated differences", () => {
	const resetsAt = new Date(Date.now() + 15 * 86400e3).toISOString();
	for (const [monthly, pace] of [[52, "synced"], [75, "ahead"], [20, "behind"]]) {
		const view = renderWidget({ data: widgetData({ monthly, resetsAt }) });
		assert.equal(view.find("ocg-pace")[0].props["data-pace"], pace);
	}
});

test("quota above 100 stays visible while its meter clamps at 100", () => {
	const view = renderWidget({ data: widgetData({ monthly: 120 }) });
	assert.equal(view.find("ocg-monthly-value")[0].props.children, "120%");
	assert.equal(view.find("ocg-monthly-value")[0].props["data-level"], "error");
	assert.equal(view.find("ocg-meter")[0].props["aria-valuenow"], 100);
	assert.equal(view.find("ocg-fill")[0].props.style.width, "100%");
});

test("a first-load failure shows the error state without inventing numbers", () => {
	const loading = renderWidget();
	assert.equal(loading.find("ocg-skeleton").length, 1);
	assert.equal(loading.find("ocg-monthly-value").length, 0);
	const failed = renderWidget({ error: "gateway 502" });
	assert.equal(failed.find("ocg-error")[0].props.role, "alert");
	assert.equal(failed.find("ocg-retry").length, 1);
	assert.equal(failed.find("ocg-meter").length, 0);
	assert.equal(failed.find("ocg-error-stale").length, 0);
	assert.ok(failed.text.includes("gateway 502"));
});

test("a failed poll keeps the last good reading visible and marks it stale", () => {
	const failed = renderWidget({ data: widgetData(), error: "gateway 502" });
	assert.equal(failed.find("ocg-error")[0].props.role, "alert");
	assert.equal(failed.find("ocg-retry").length, 1);
	assert.ok(failed.text.includes("gateway 502"));
	// The previous numbers stay on screen instead of blanking to the error card.
	assert.equal(failed.find("ocg-monthly-value")[0].props.children, "63%");
	assert.equal(failed.find("ocg-meter").length, 3);
	assert.equal(failed.find("ocg-error-stale").length, 1);
});

test("a failed poll keeps the collapsed rail showing the last value", () => {
	const stale = renderWidget({ data: widgetData(), error: "gateway 502", wide: false });
	assert.equal(stale.find("ocg-rail-value")[0].props.children, "63%");
	assert.ok(stale.find("ocg-rail")[0].props.title.includes("gateway 502"));
	const empty = renderWidget({ error: "gateway 502", wide: false });
	assert.equal(empty.find("ocg-rail-value")[0].props.children, "!");
});

test("fallback and update information fit in dedicated header and footer positions", () => {
	const view = renderWidget({ data: widgetData({
		source: "builtin", fallback: { from: "opencode-go", reason: "not-installed" },
		update: { available: true, latest: "1.7.1" }
	}) });
	assert.equal(view.find("ocg-fallback").length, 1);
	assert.equal(view.find("ocg-source")[0].props.children, "widget.source.builtin");
	assert.equal(view.find("ocg-update")[0].props.children, "v1.7.1");
	assert.equal(view.find("ocg-update")[0].props.href, "https://github.com/gaolin89898/dsh-usage-meter/releases/latest");
	const explicit = renderWidget({ data: widgetData({ source: "builtin", fallback: null }) });
	assert.equal(explicit.find("ocg-fallback").length, 0);
});

test("collapsed sidebar keeps account context in its tooltip and exposes errors", () => {
	const view = renderWidget({ data: widgetData(), wide: false });
	assert.equal(view.find("ocg-widget").length, 0);
	assert.equal(view.find("ocg-rail-value")[0].props.children, "63%");
	assert.ok(view.find("ocg-rail")[0].props.title.includes("astervolans"));
	const failed = renderWidget({ error: "offline", wide: false });
	assert.equal(failed.find("ocg-rail-value")[0].props.children, "!");
});

test("monetary balances and unsupported providers do not render GO quota", () => {
	const view = renderWidget({ data: { kind: "balance", provider: { id: "deepseek", name: "DeepSeek" }, balances: [{ amount: 0, currency: "CNY" }, { amount: -1.25, currency: "USD" }] } });
	assert.equal(view.find("ocg-name")[0].props.children, "DeepSeek");
	assert.notEqual(view.find("ocg-brandmark")[0].props.children, "GO");
	assert.equal(view.find("ocg-balance-value").length, 2);
	assert.equal(view.find("ocg-balance-value")[1].props["data-level"], "error");
	assert.equal(view.find("ocg-meter").length, 0);
	assert.equal(view.find("ocg-skeleton").length, 0);
	const unsupported = renderWidget({ data: { kind: "unavailable", reason: "unsupported", provider: { name: "Custom" } } });
	assert.equal(unsupported.find("ocg-state-title")[0].props.children, "widget.unsupported");
	assert.equal(unsupported.find("ocg-skeleton").length, 0);
	assert.equal(renderWidget({ selection: null }).find("ocg-state-title")[0].props.children, "widget.no-selection");
});

test("Magpie inherits the upstream standalone card and keeps text windows readable", () => {
	const data = {
		kind: "magpie", scope: "gateway", provider: { id: "magpie", name: "Magpie" },
		current: { id: "volcengine:0", provider: "volcengine", name: "Volcengine Ark", account: "", balance: "", failed: false, windows: [{ label: "5 hours", percent: 87.5, detail: "9,960.28 / 10,000", resetsAt: null, remaining: true }] }
	};
	const view = renderWidget({ data });
	assert.equal(view.find("ocg-name")[0].props.children, "magpie.provider.ark");
	assert.equal(view.find("ocg-brand-icon").length, 1);
	assert.equal(view.find("ocg-magpie-upstream").length, 0);
	assert.equal(view.find("ocg-account").length, 0);
	assert.equal(view.find("ocg-monthly-label")[0].props.children, "window.rolling");
	assert.equal(view.find("ocg-chip")[0].props.children, "window.rolling.hint");
	assert.equal(view.find("ocg-monthly-value")[0].props.children, 'quota.remaining{"pct":87.5}');
	assert.equal(view.find("ocg-monthly-value")[0].props["data-remaining"], "true");
	assert.equal(view.find("ocg-monthly-value")[0].props["data-level"], "normal");
	assert.equal(view.find("ocg-meter-large").length, 1);
	assert.equal(view.find("ocg-magpie-trigger").length, 0);
	assert.ok(!view.elements.some((element) => element.type === "select"));
	assert.ok(view.text.includes("9,960.28 / 10,000"));
	assert.equal(view.find("ocg-source")[0].props.children, "Magpie");
	assert.equal(view.find("ocg-follow").length, 0);
	const rail = renderWidget({ data, wide: false });
	assert.equal(rail.find("ocg-rail-value")[0].props.children, "87.5%");
	assert.ok(rail.find("ocg-rail")[0].props.title.includes("magpie.provider.ark"));
	assert.ok(rail.find("ocg-rail")[0].props.title.includes("Magpie"));

	const text = renderWidget({ data: { ...data, scope: "provider", current: {
		id: "workbuddy:0", provider: "workbuddy", name: "WorkBuddy", balance: "", failed: false,
		windows: [{ label: "Reward", percent: null, detail: "剩 200 额度", resetsAt: null }]
	} } });
	assert.equal(text.find("ocg-name")[0].props.children, "WorkBuddy");
	assert.equal(text.find("ocg-monthly-label")[0].props.children, "magpie.label.reward");
	assert.equal(text.find("ocg-magpie-hero-text")[0].props.children, "剩 200 额度");

	const failed = renderWidget({ data: { ...data, current: { ...data.current, failed: true } } });
	assert.equal(failed.find("ocg-state-title")[0].props.children, "widget.error");
	assert.equal(failed.find("ocg-source")[0].props["data-fallback"], "true");

	const negative = renderWidget({ data: { ...data, current: {
		id: "my-codex:0", provider: "codex", name: "My Codex", balance: "$-992.36", failed: false, windows: []
	} } });
	assert.equal(negative.find("ocg-name")[0].props.children, "magpie.provider.codex");
	assert.equal(negative.find("ocg-balance").length, 1);
	assert.equal(negative.find("ocg-balance-value")[0].props["data-level"], "error");
});

test("Magpie window names are translated and non-meter notes stay compact", () => {
	const data = {
		kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
		current: { id: "workbuddy:0", provider: "workbuddy", name: "WorkBuddy · 林九序", account: "林九序", balance: "", failed: false, windows: [
			{ label: "Credits", percent: 100, detail: "500 / 500", resetsAt: null },
			{ label: "Extra credits", percent: 38.78, detail: "1776.69 / 4582", resetsAt: null },
			{ label: "Total credits", percent: 44.8, detail: "2276.69 / 5082", resetsAt: null },
			{ label: "Add-on credits", percent: 83.47, detail: "1,586 / 1,900", resetsAt: null },
			{ label: "Reward", percent: null, detail: "剩 200 额度", resetsAt: null },
			{ label: "deepseek-v4.1-flash tokens (est.)", percent: 4.04, detail: "8.1M / ~200M", resetsAt: null }
		] }
	};
	const view = renderWidget({ data });
	assert.equal(view.find("ocg-name")[0].props.children, "WorkBuddy");
	assert.equal(view.find("ocg-account")[0].props.children, "林九序");
	assert.equal(view.find("ocg-monthly-label")[0].props.children, "magpie.label.total");
	assert.equal(view.find("ocg-monthly-value")[0].props.children, 'quota.remaining{"pct":44.8}');
	assert.deepEqual(view.find("ocg-row-label").map((el) => el.props.children[0]), [
		"magpie.label.credits", "magpie.label.extra", "magpie.label.addon", 'magpie.label.tokens{"model":"deepseek-v4.1-flash"}'
	]);
	assert.equal(view.find("ocg-row-percent")[0].props.children, 'quota.remaining{"pct":100}');
	assert.equal(view.find("ocg-magpie-note").length, 1);
	assert.equal(view.find("ocg-magpie-note-label")[0].props.children, "magpie.label.reward");
	assert.equal(view.find("ocg-magpie-note-value")[0].props.children, "剩 200 额度");
	assert.ok(!view.text.includes("Extra credits"));
});

test("Ark routes render the shared subscription layout with remaining amounts", () => {
	const data = { kind: "quota", provider: { id: "cc-switch-agentplan", brand: "volcengine", name: "火山 Agent Plan" }, usage: {
		monthly: { percent: 93.67, detail: "93,665.38 / 100,000", remaining: true },
		rolling: { percent: 9, detail: "900 / 10,000", remaining: true },
		weekly: { percent: 82.79, remaining: true }
	} };
	const view = renderWidget({ data });
	assert.equal(view.find("ocg-name")[0].props.children, "火山 Agent Plan");
	assert.equal(view.find("ocg-monthly-value")[0].props.children, 'quota.remaining{"pct":93.67}');
	assert.equal(view.find("ocg-monthly-value")[0].props["data-remaining"], "true");
	assert.equal(view.find("ocg-monthly-value")[0].props["data-level"], "normal");
	assert.equal(view.find("ocg-row-percent")[0].props["data-level"], "error");
	assert.equal(view.find("ocg-row").length, 2);
	assert.equal(view.find("ocg-meter").length, 3);
	assert.equal(view.find("ocg-magpie-single").length, 0);
	assert.ok(view.text.includes("93,665.38 / 100,000"));
	assert.equal(renderWidget({ data, wide: false }).find("ocg-rail-value")[0].props.children, "93.67%");
});

test("Magpie provider names are localized with the account badge in header", () => {
	const data = {
		kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
		current: { id: "qoder-cn:1", provider: "qoder-cn", name: "Qoder CN · 191****1347", account: "191****1347", balance: "", failed: false, windows: [{ label: "Add-on credits", percent: 83.47, detail: "1,586 / 1,900", resetsAt: null }] }
	};
	const view = renderWidget({ data });
	assert.equal(view.find("ocg-name")[0].props.children, "magpie.provider.qoder");
	assert.equal(view.find("ocg-account")[0].props.children, "191****1347");
	assert.equal(view.find("ocg-monthly-label")[0].props.children, "magpie.label.addon");
	assert.equal(view.find("ocg-source")[0].props.children, "Magpie");
	const rail = renderWidget({ data, wide: false });
	assert.ok(rail.find("ocg-rail")[0].props.title.includes("magpie.provider.qoder · 191****1347"));
	assert.ok(rail.find("ocg-rail")[0].props.title.includes('quota.remaining{"pct":83.47}'));
	assert.ok(rail.find("ocg-rail")[0].props.title.includes("Magpie"));
});

test("Magpie inherits OpenCode GO and Ark multi-window layout with time progress and pace", () => {
	const monthResets = new Date(Date.now() + 15 * 86400e3).toISOString();
	const rollingResets = new Date(Date.now() + 2 * 3600e3).toISOString();
	const data = {
		kind: "magpie", scope: "gateway", provider: { id: "magpie", name: "Magpie" },
		current: {
			id: "trae-cn:0", provider: "trae-cn", name: "Trae CN · 林九序", balance: "", failed: false,
			windows: [
				{ label: "5 hours", percent: 80, detail: "800 / 1,000", resetsAt: rollingResets, remaining: true },
				{ label: "Weekly", percent: 60, detail: "3,000 / 5,000", resetsAt: null, remaining: true },
				{ label: "Month", percent: 25, detail: "2,500 / 10,000", resetsAt: monthResets, remaining: true }
			]
		}
	};
	const view = renderWidget({ data });
	assert.equal(view.find("ocg-name")[0].props.children, "magpie.provider.trae");
	assert.equal(view.find("ocg-account")[0].props.children, "林九序");
	assert.equal(view.find("ocg-monthly-label")[0].props.children, "widget.monthly");
	assert.equal(view.find("ocg-monthly-value")[0].props.children, 'quota.remaining{"pct":25}');
	assert.equal(view.find("ocg-pace").length, 1);
	assert.equal(view.find("ocg-pace")[0].props["data-pace"], "ahead");
	assert.equal(view.find("ocg-time").length, 1);
	assert.equal(view.find("ocg-marker").length, 2);
	assert.deepEqual(view.find("ocg-row-label").map((el) => el.props.children[0]), ["window.rolling", "window.weekly"]);
	assert.equal(view.find("ocg-window-hint")[0].props.children, "window.rolling.hint");

	const goViaMagpie = renderWidget({
		data: {
			kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
			current: {
				id: "opencode-go:0", provider: "opencode-go", name: "OpenCode GO · main", balance: "", failed: false,
				windows: [
					{ label: "5 hours", percent: 100, detail: "", resetsAt: rollingResets, remaining: true },
					{ label: "Month", percent: 44, detail: "", resetsAt: monthResets, remaining: true }
				]
			}
		}
	});
	assert.equal(goViaMagpie.find("ocg-name")[0].props.children, "OpenCode GO");
	assert.equal(goViaMagpie.find("ocg-account")[0].props.children, "main");
	assert.equal(goViaMagpie.find("ocg-source")[0].props.children, "Magpie");
	const goRail = renderWidget({
		wide: false,
		data: {
			kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
			current: {
				id: "opencode-go:0", provider: "opencode-go", name: "OpenCode GO · main", balance: "", failed: false,
				windows: [{ label: "Month", percent: 44, detail: "", resetsAt: monthResets, remaining: true }]
			}
		}
	});
	assert.equal(goRail.find("ocg-rail-value")[0].props.children, "44%");
	assert.ok(goRail.find("ocg-rail")[0].props.title.includes("OpenCode GO · main"));
	assert.ok(goRail.find("ocg-rail")[0].props.title.includes("Magpie"));

	const credits = renderWidget({
		data: {
			kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
			current: {
				id: "workbuddy:0", provider: "workbuddy", name: "WorkBuddy", balance: "", failed: false,
				windows: [{ label: "Credits", percent: 50, detail: "250 / 500", resetsAt: monthResets, remaining: true }]
			}
		}
	});
	assert.equal(credits.find("ocg-pace").length, 0);
	assert.equal(credits.find("ocg-time").length, 0);
	assert.equal(credits.find("ocg-marker").length, 0);
});

test("Magpie inherits upstream SVG icon in header brandmark and falls back to Magpie when empty", () => {
	const known = [
		["volcengine", "Volcengine Ark"],
		["opencode-go", "OpenCode GO"],
		["trae-cn", "Trae CN"],
		["qoder-cn", "Qoder CN"],
		["workbuddy", "WorkBuddy"],
		["codex", "My Codex"],
		["deepseek", "DeepSeek"],
		["claude", "Claude"],
		["gemini", "Gemini"],
		["openkodo", "OpenKodo"]
	];
	for (const [provider, name] of known) {
		const view = renderWidget({
			data: {
				kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
				current: { id: `${provider}:0`, provider, name, balance: "$10.00", failed: false, windows: [] }
			}
		});
		assert.equal(view.find("ocg-brand-icon").length, 1, `expected inherited SVG icon in header for ${provider}`);
	}
	const unknown = renderWidget({
		data: {
			kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
			current: { id: "acme:0", provider: "acme", name: "Acme AI", balance: "$10.00", failed: false, windows: [] }
		}
	});
	assert.equal(unknown.find("ocg-brand-icon").length, 0);
	assert.equal(unknown.find("ocg-name")[0].props.children, "Acme AI");
	assert.ok(unknown.text.includes("AC"));

	const empty = renderWidget({
		data: { kind: "magpie", scope: "gateway", provider: { id: "magpie", name: "Magpie" }, current: null }
	});
	assert.equal(empty.find("ocg-name")[0].props.children, "Magpie");
	assert.equal(empty.find("ocg-brand-icon").length, 1);
	assert.equal(empty.find("ocg-state-title")[0].props.children, "widget.magpie.empty");
});

test("Magpie rail uses primary remaining percent and colors low remaining quota", () => {
	const low = renderWidget({
		wide: false,
		data: {
			kind: "magpie", scope: "gateway", provider: { id: "magpie", name: "Magpie" },
			current: {
				id: "trae-cn:0", provider: "trae-cn", name: "Trae CN · 林九序", balance: "", failed: false,
				windows: [
					{ label: "5 hours", percent: 90, detail: "900 / 1,000", resetsAt: null, remaining: true },
					{ label: "Total credits", percent: 8, detail: "80 / 1,000", resetsAt: null, remaining: true }
				]
			}
		}
	});
	assert.equal(low.find("ocg-rail-value")[0].props.children, "8%");
	assert.equal(low.find("ocg-rail-value")[0].props.style.color, "var(--ocg-error)");
	assert.ok(low.find("ocg-rail")[0].props.title.includes('quota.remaining{"pct":8}'));
});

test("Magpie keeps balance as Hero and moves windows into secondary breakdown when both exist", () => {
	const view = renderWidget({
		data: {
			kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
			current: {
				id: "deepseek:0", provider: "deepseek", name: "DeepSeek", balance: "¥45.78", failed: false,
				windows: [{ label: "Reward", percent: null, detail: "赠送 ¥10.00", resetsAt: null }]
			}
		}
	});
	assert.equal(view.find("ocg-balance").length, 1);
	assert.equal(view.find("ocg-balance-value")[0].props.children, "¥45.78");
	assert.equal(view.find("ocg-windows").length, 1);
	assert.equal(view.find("ocg-magpie-note").length, 1);
	assert.equal(view.find("ocg-magpie-note-value")[0].props.children, "赠送 ¥10.00");
});

test("OpenKodo standalone route and Magpie-aggregated OpenKodo render official icon and windows", () => {
	const monthResets = new Date(Date.now() + 15 * 86400e3).toISOString();
	const rollingResets = new Date(Date.now() + 2 * 3600e3).toISOString();
	const weeklyResets = new Date(Date.now() + 4 * 86400e3).toISOString();

	const standalone = renderWidget({
		data: {
			kind: "quota",
			provider: { id: "openkodo", brand: "openkodo", name: "OpenKodo" },
			account: { name: "Pro" },
			usage: {
				monthly: { percent: 77.5, detail: "193.75 / 250", resetsAt: monthResets, remaining: true },
				rolling: { percent: 86, detail: "21.5 / 25", resetsAt: rollingResets, remaining: true },
				weekly: { percent: 58, detail: "58 / 100", resetsAt: weeklyResets, remaining: true }
			}
		}
	});
	assert.equal(standalone.find("ocg-name")[0].props.children, "OpenKodo");
	assert.equal(standalone.find("ocg-account")[0].props.children, "Pro");
	assert.equal(standalone.find("ocg-brand-icon").length, 1);
	assert.equal(standalone.find("ocg-monthly-value")[0].props.children, 'quota.remaining{"pct":77.5}');
	assert.equal(standalone.find("ocg-row").length, 2);
	assert.equal(standalone.find("ocg-marker").length, 3);
	const standaloneRail = renderWidget({
		wide: false,
		data: {
			kind: "quota",
			provider: { id: "openkodo", brand: "openkodo", name: "OpenKodo" },
			account: { name: "Pro" },
			usage: { monthly: { percent: 77.5, remaining: true } }
		}
	});
	assert.equal(standaloneRail.find("ocg-rail-value")[0].props.children, "77.5%");

	const viaMagpie = renderWidget({
		data: {
			kind: "magpie", scope: "provider", provider: { id: "magpie", name: "Magpie" },
			current: {
				id: "openkodo:0", provider: "openkodo", name: "OpenKodo · dev@example.com", balance: "", failed: false,
				windows: [
					{ label: "5 hours", percent: 86, detail: "21.5 / 25", resetsAt: rollingResets, remaining: true },
					{ label: "7 days", percent: 58, detail: "58 / 100", resetsAt: weeklyResets, remaining: true },
					{ label: "Month", percent: 77.5, detail: "193.75 / 250", resetsAt: monthResets, remaining: true },
					{ label: "Requests / 5h · deepseek-v4.1-flash", percent: 94, detail: "188 / 200", resetsAt: null, remaining: true }
				]
			}
		}
	});
	assert.equal(viaMagpie.find("ocg-name")[0].props.children, "OpenKodo");
	assert.equal(viaMagpie.find("ocg-account")[0].props.children, "dev@example.com");
	assert.equal(viaMagpie.find("ocg-brand-icon").length, 1);
	assert.equal(viaMagpie.find("ocg-monthly-label")[0].props.children, "widget.monthly");
	assert.equal(viaMagpie.find("ocg-marker").length, 3);
	assert.deepEqual(viaMagpie.find("ocg-row-label").map((el) => el.props.children[0]), [
		"window.rolling",
		"window.weekly",
		'magpie.label.requests5hModel{"model":"deepseek-v4.1-flash"}'
	]);
	assert.equal(viaMagpie.find("ocg-source")[0].props.children, "Magpie");
});

test("MiniMax displays only available windows and identifies the provider in the rail", () => {
	const data = { kind: "quota", provider: { id: "minimax-cn", name: "MiniMax" }, usage: { rolling: { percent: 25 }, weekly: { percent: 10 } } };
	const view = renderWidget({ data });
	assert.equal(view.find("ocg-monthly-value")[0].props.children, "25%");
	assert.equal(view.find("ocg-monthly-label")[0].props.children, "window.rolling");
	assert.equal(view.find("ocg-row").length, 1);
	assert.equal(view.find("ocg-meter").length, 2);
	assert.equal(view.find("ocg-pace").length, 0);
	const rail = renderWidget({ data, selection: { provider: "minimax-cn", name: "MiniMax" }, wide: false });
	assert.match(rail.find("ocg-rail")[0].props.title, /MiniMax/);
	assert.ok(!rail.text.includes("GO"));
});

function snapshotStore(initial) {
	let value = initial;
	const listeners = new Set();
	return {
		getSnapshot: () => value,
		subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
		set(next) { value = next; listeners.forEach((fn) => fn()); },
		listeners
	};
}

test("selection subscription follows accepted models and the main session, then disposes", () => {
	const client = captured.factory((specifier) => specifier === "react" ? installHooks() : jsxRuntime);
	const list = snapshotStore({ byId: { a: { id: "a", retainedBy: { mainView: 1 } }, b: { id: "b", retainedBy: {} } } });
	const directory = (provider, model) => ({ store: snapshotStore({ current: { provider, model }, groups: [{ id: provider, name: provider }] }), load: async () => {} });
	const directories = { a: directory("opencode-go", "go-model"), b: directory("deepseek", "ds-model") };
	const store = client.createSelectionStore();
	const dispose = store.connect({ sessions: { list }, modelDirectories: { directoryFor: (id) => directories[id] } });
	assert.equal(store.getSnapshot().provider, "opencode-go");
	directories.a.store.set({ current: { provider: "opencode-go", model: "go-model" }, pending: { provider: "minimax-cn", model: "mini" } });
	assert.equal(store.getSnapshot().provider, "opencode-go");
	directories.a.store.set({ current: { provider: "minimax-cn", model: "mini" } });
	assert.equal(store.getSnapshot().provider, "minimax-cn");
	list.set({ byId: { a: { id: "a", retainedBy: {} }, b: { id: "b", retainedBy: { mainView: 1 } } } });
	assert.equal(store.getSnapshot().provider, "deepseek");
	assert.equal(directories.a.store.listeners.size, 0);
	directories.a.store.set({ current: { provider: "old", model: "old" } });
	assert.equal(store.getSnapshot().provider, "deepseek");
	list.set({ byId: {} });
	assert.equal(store.getSnapshot(), null);
	dispose();
	assert.equal(list.listeners.size, 0);
	assert.equal(directories.b.store.listeners.size, 0);
});

function renderHeader({ data = null, error = null, open = false, selection } = {}) {
	let cursor = 0;
	const values = [data, error, 0, false, data ? Date.now() : null, 0, open, { top: 44, right: 16 }];
	const hooks = { ...installHooks(), useState: () => [values[cursor++], () => {}] };
	const client = captured.factory((specifier) => specifier === "react" ? hooks : jsxRuntime);
	const elements = [];
	const visit = (element) => {
		if (element === null || element === undefined || element === false) return;
		if (Array.isArray(element)) return element.forEach(visit);
		if (typeof element !== "object") { elements.push(element); return; }
		if (typeof element.type === "function") return visit(element.type(element.props));
		elements.push(element);
		visit(element.props.children);
	};
	visit(client.HeaderWidget({ defaultOpen: open, selection, t: (key, params) => key + (params ? JSON.stringify(params) : "") }));
	return {
		elements,
		find: (className) => elements.filter((el) => el?.props?.className?.split(" ").includes(className)),
		text: elements.filter((el) => typeof el !== "object").join(" ")
	};
}

test("HeaderWidget renders compact pill in top-right bar and floating popover when expanded", () => {
	const data = {
		kind: "quota",
		provider: { id: "openkodo", brand: "openkodo", name: "OpenKodo" },
		account: { name: "Lite" },
		usage: {
			monthly: { percent: 100, detail: "40 / 40", resetsAt: new Date(Date.now() + 20 * 86400e3).toISOString(), remaining: true },
			rolling: { percent: 100, detail: "10 / 10", resetsAt: new Date(Date.now() + 4 * 3600e3).toISOString(), remaining: true },
			weekly: { percent: 100, detail: "20 / 20", resetsAt: new Date(Date.now() + 6 * 86400e3).toISOString(), remaining: true }
		}
	};
	const closed = renderHeader({ data, open: false });
	assert.equal(closed.find("ocg-pill").length, 1);
	assert.equal(closed.find("ocg-pill")[0].props["aria-expanded"], false);
	assert.equal(closed.find("ocg-pill-name")[0].props.children, "OpenKodo");
	assert.ok(closed.text.includes("100%"));
	assert.equal(closed.find("ocg-popover").length, 0);

	const expanded = renderHeader({ data, open: true });
	assert.equal(expanded.find("ocg-pill")[0].props["aria-expanded"], true);
	assert.equal(expanded.find("ocg-popover").length, 1);
	assert.equal(expanded.find("ocg-popover")[0].props.role, "dialog");
	assert.equal(expanded.find("ocg-widget").length, 1);
	assert.equal(expanded.find("ocg-row-detail").length, 3);
	assert.ok(expanded.text.includes("· 40 / 40"));
	assert.equal(expanded.find("ocg-primary-meta").length, 1);
});

test("registered widget remounts for provider, model and session switches", () => {
	const hooks = installHooks();
	const client = captured.factory((specifier) => specifier === "react" ? hooks : jsxRuntime);
	const list = snapshotStore({ byId: { a: { id: "a", retainedBy: { mainView: 1 } } } });
	const modelStore = snapshotStore({ current: { provider: "opencode-go", model: "one" } });
	let widget;
	client.apply({
		sessions: { list }, modelDirectories: { directoryFor: () => ({ store: modelStore, load: async () => {} }) },
		effect: (fn) => fn(), locale: { register: () => () => {} },
		slots: {
			inject: (_name, cb) => cb(),
			register: (options, component) => { if (options.name === "conversation.session.header.utilities") widget = component; return () => {}; }
		}
	});
	const original = widget({});
	modelStore.set({ current: { provider: "minimax-cn", model: "one" } });
	const provider = widget({});
	assert.notEqual(original.key, provider.key);
	modelStore.set({ current: { provider: "minimax-cn", model: "two" } });
	const model = widget({});
	assert.notEqual(model.key, provider.key);
	list.set({ byId: { b: { id: "b", retainedBy: { mainView: 1 } } } });
	assert.notEqual(widget({}).key, model.key);
});
