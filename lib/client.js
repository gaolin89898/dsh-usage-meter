// dsh-usage-meter — browser half.
//
// Hand-authored client bundle in the DSH module-loader factory format:
// `window.__ModuleLoader__.load({ id, factory })`. The factory receives the
// module-table `require`, so only shell-externalized modules may be imported
// (react / react/jsx-runtime are in the static table). It registers a widget
// into the sidebar's `sidebar.footer.action` list slot and polls the
// same-origin proxy route owned by the host half — the GO API key never
// enters the browser. UI strings are bilingual via the DSH locale service
// (dictionaries registered under the `dsh-opencode-go-usage` namespace).
/**
 * This bundle's package name is also the module-loader row id and the exact key of
 * the `plugins.bundle.config` cell below (the Plugins panel addresses a
 * bundle's configuration page by package name). Keep it equal to
 * `package.json#name`.
 *
 * It is declared INSIDE the factory on purpose: the shell evaluates every
 * client bundle as a classic script in one shared global lexical scope, so a
 * top-level `const PACKAGE_NAME` collides with any other plugin declaring the
 * same name (for example `@astervolans/dsh-literature-search`), failing the
 * whole web boot.
 */
window.__ModuleLoader__.load({
	id: "@gl070900/dsh-usage-meter",
	factory: (require) => {
		// Kept factory-local (see the comment above): no top-level declaration
		// in this file may enter the shell's shared global lexical scope.
		const PACKAGE_NAME = "@gl070900/dsh-usage-meter";
		const CONFIG_KEY = PACKAGE_NAME;
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let react_dom = null;
		try { react_dom = require("react-dom"); } catch (_e) { react_dom = null; }

		// ── styles (injected once, same pattern as built-in client plugins) ──
		const CSS_ID = "dsh-opencode-go-usage/widget.css";
		if (typeof document !== "undefined") {
			const existingTag = document.querySelector("style[data-plugin-css=\"" + CSS_ID + "\"]");
			const tag = existingTag || document.createElement("style");
			tag.dataset.plugin = "dsh-opencode-go-usage";
			tag.dataset.pluginCss = CSS_ID;
			tag.textContent = [
				".ocg-widget,.ocg-rail{--ocg-text:var(--dsw-alias-label-primary,#121620);--ocg-secondary:var(--dsw-alias-label-secondary,#6b7484);--ocg-muted:var(--dsw-alias-label-tertiary,color-mix(in srgb,var(--ocg-secondary) 82%,var(--dsw-alias-bg-layer-1,#fff)));--ocg-border:var(--dsw-alias-border-l2,#e1e5ec);--ocg-success:var(--dsw-alias-state-success-primary,#09a879);--ocg-warn:var(--dsw-alias-state-warn-primary,#a96912);--ocg-error:var(--dsw-alias-state-error-primary,#d94242);--ocg-accent:var(--dsw-static-deepseek-450,#5686fe);font-family:Inter,'Noto Sans SC',system-ui,sans-serif;letter-spacing:0;font-variant-numeric:tabular-nums;color:var(--ocg-text)}",
				".ocg-widget{box-sizing:border-box;width:100%;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--ocg-border);border-radius:12px;background:var(--dsw-alias-bg-layer-1,transparent);font-size:11px;line-height:1.4;container-type:inline-size}",
				".ocg-widget *{box-sizing:border-box;letter-spacing:0}",
				".ocg-head,.ocg-headleft,.ocg-actions,.ocg-label-row,.ocg-value-row,.ocg-footer{display:flex;align-items:center;gap:7px;min-width:0}",
				".ocg-head,.ocg-label-row,.ocg-value-row,.ocg-footer{justify-content:space-between}",
				".ocg-value-row{flex-wrap:wrap;gap:6px 8px}",
				".ocg-head{min-height:20px;gap:6px}",
				".ocg-headleft{flex:1;overflow:hidden}",
				".ocg-brandmark{width:16px;height:16px;flex:none;display:grid;place-items:center;border:1px solid var(--ocg-brand-border,transparent);border-radius:5px;background:var(--ocg-brand-color,var(--ocg-accent));color:var(--ocg-brand-fg,#fff);font-size:7px;font-weight:700;line-height:1}.ocg-brand-icon{display:block;width:12px;height:12px;flex:none}",
				".ocg-name{font-size:12px;font-weight:600;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}",
				".ocg-account,.ocg-chip{padding:1px 5px;border-radius:5px;background:var(--dsw-alias-interactive-bg-hover,#edf0f5);color:var(--ocg-muted);font-size:9px;font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ocg-chip{max-width:45%;flex:0 1 auto}.ocg-headleft>.ocg-name{flex:0 1 auto}",
				".ocg-actions{gap:5px;flex:none}",
				".ocg-fallback{padding:1px 5px;border-radius:4px;font-size:9px;font-weight:600;color:var(--ocg-warn);background:color-mix(in srgb,var(--ocg-warn) 12%,transparent);white-space:nowrap}",
				".ocg-refresh{width:20px;height:20px;flex:none;display:grid;place-items:center;border:0;border-radius:6px;background:var(--dsw-alias-interactive-bg-hover,#edf0f5);padding:0;color:var(--ocg-secondary);cursor:pointer}",
				".ocg-refresh svg{width:11px;height:11px}",
				".ocg-refresh:hover,.ocg-refresh:focus-visible{color:var(--ocg-text);background:color-mix(in srgb,var(--ocg-muted) 18%,transparent)}",
				".ocg-refresh:focus-visible,.ocg-retry:focus-visible,.ocg-update:focus-visible,.ocg-rail:focus-visible{outline:2px solid var(--ocg-accent);outline-offset:3px}",
				".ocg-refresh:disabled{cursor:wait;opacity:.6}.ocg-refresh:disabled svg{animation:ocg-spin 1s linear infinite}",
				".ocg-monthly{display:flex;flex-direction:column;gap:4px;min-width:0}",
				".ocg-monthly-label{font-size:11px;font-weight:600;color:var(--ocg-text)}.ocg-primary-label{display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-width:0;flex:1}.ocg-primary-label .ocg-chip{flex:none;max-width:none}",
				".ocg-countdown{font-size:9.5px;color:var(--ocg-muted);text-align:right;white-space:nowrap}",
				".ocg-monthly-value{flex:none;min-width:32px;text-align:right;font-size:11.5px;font-weight:600;line-height:1.3;color:var(--ocg-text)}",
				".ocg-monthly-value[data-level=warn],.ocg-row-percent[data-level=warn]{color:var(--ocg-warn)}",
				".ocg-monthly-value[data-level=error],.ocg-row-percent[data-level=error]{color:var(--ocg-error)}",
				".ocg-primary-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;margin-top:1px}",
				".ocg-pace{flex:none;max-width:100%;display:inline-flex;align-items:center;justify-content:center;padding:1px 6px;border-radius:5px;font-size:9px;font-weight:600;line-height:1.25;color:var(--ocg-secondary);background:color-mix(in srgb,var(--ocg-secondary) 12%,transparent);white-space:nowrap;text-align:center}",
				".ocg-pace[data-pace=ahead]{color:var(--ocg-warn);background:color-mix(in srgb,var(--ocg-warn) 12%,transparent)}",
				".ocg-pace[data-pace=behind]{color:var(--ocg-success);background:color-mix(in srgb,var(--ocg-success) 12%,transparent)}",
				".ocg-pace[data-level=error]{color:var(--ocg-error);background:color-mix(in srgb,var(--ocg-error) 12%,transparent)}",
				".ocg-meter{position:relative;height:12px;flex:none;min-width:0;display:flex;align-items:center}",
				".ocg-meter-large{height:12px}",
				".ocg-track{width:100%;height:6px;border-radius:3px;background:var(--ocg-border);overflow:hidden}",
				".ocg-meter-large .ocg-track{height:6px;border-radius:3px}",
				".ocg-fill{height:100%;border-radius:inherit;background:var(--ocg-usage-color);transition:width .3s ease}",
				".ocg-marker{position:absolute;top:0;bottom:0;width:2px;border-radius:1px;background:var(--ocg-text);box-shadow:0 0 0 1px var(--dsw-alias-bg-layer-1,Canvas)}",
				".ocg-time{display:flex;align-items:center;gap:5px;min-height:14px;font-size:9.5px;color:var(--ocg-muted)}",
				".ocg-time::before{content:'';width:2px;height:8px;border-radius:1px;background:var(--ocg-text);flex:none}",
				".ocg-windows{padding-top:9px;border-top:1px solid var(--ocg-border);display:flex;flex-direction:column;gap:9px;min-width:0}",
				".ocg-row{display:flex;flex-direction:column;gap:4px;min-width:0}",
				".ocg-row-label{display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-width:0;flex:1;font-size:11px;font-weight:500;color:var(--ocg-text)}",
				".ocg-row-detail{font-size:9.5px;font-weight:400;color:var(--ocg-muted);white-space:nowrap}",
				".ocg-window-hint{padding:1px 4px;border-radius:4px;background:var(--dsw-alias-interactive-bg-hover,#edf0f5);color:var(--ocg-muted);font-size:9px;font-weight:400}",
				".ocg-row-values{display:flex;align-items:center;justify-content:flex-end;gap:6px;min-width:0;flex:none;margin-left:auto}",
				".ocg-row-percent{min-width:32px;text-align:right;font-size:11px;font-weight:600;flex:none}",
				".ocg-footer{min-height:15px;font-size:9.5px;color:var(--ocg-muted);flex-wrap:wrap;gap:4px 8px}.ocg-footer-meta{margin-left:auto}",
				".ocg-source{display:flex;align-items:center;gap:5px;min-width:0;overflow-wrap:anywhere;font-size:9px}",
				".ocg-source::before{content:'';width:4px;height:4px;border-radius:50%;background:var(--ocg-success);flex:none}",
				".ocg-source[data-fallback=true]::before{background:var(--ocg-warn)}",
				".ocg-follow{display:flex;align-items:center;gap:4px;font-size:9px;min-width:0}.ocg-follow svg{width:9px;height:9px;flex:none}",
				".ocg-update{padding:1px 5px;border-radius:4px;color:var(--ocg-accent);background:color-mix(in srgb,var(--ocg-accent) 10%,transparent);font-size:9px;text-decoration:none;overflow-wrap:anywhere}",
				".ocg-update:hover{text-decoration:underline}",
				".ocg-error,.ocg-unavailable{display:flex;align-items:flex-start;gap:8px;min-width:0;padding:2px 0}.ocg-state-icon{width:13px;height:13px;flex:none;margin-top:2px;color:var(--ocg-muted)}.ocg-state-icon svg{display:block;width:100%;height:100%}.ocg-error>.ocg-state-icon{color:var(--ocg-error)}.ocg-state-text{display:flex;flex:1;flex-direction:column;gap:3px;min-width:0}.ocg-state-title{font-size:11.5px;font-weight:500;line-height:1.5;overflow-wrap:anywhere}",
				".ocg-error-stale{margin:0;color:var(--ocg-muted);font-size:9px;line-height:1.5}",
				".ocg-error-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--ocg-error);font-size:11.5px;font-weight:600}",
				".ocg-error-detail{margin:0;color:var(--ocg-muted);font-size:9.5px;line-height:1.6;overflow-wrap:anywhere;max-height:80px;overflow:auto}",
				".ocg-retry{border:0;border-radius:5px;padding:4px 10px;flex:none;background:var(--dsw-alias-interactive-bg-hover,#edf0f5);color:var(--ocg-text);font:inherit;font-size:9.5px;cursor:pointer}",
				".ocg-balance{display:flex;flex-direction:column;gap:4px;min-width:0}.ocg-balance-note{font-size:9px;color:var(--ocg-muted);text-align:right;overflow-wrap:anywhere}.ocg-balance-row{display:flex;align-items:baseline;gap:8px;min-width:0}.ocg-currency{flex:none;color:var(--ocg-muted);font-size:10px;line-height:1.5}.ocg-balance-value,.ocg-credits-value{font-size:22px;font-weight:600;line-height:1.15;min-width:0;overflow-wrap:anywhere;color:var(--ocg-text)}.ocg-balance[data-multiple=true] .ocg-balance-value{font-size:19px}.ocg-balance-value[data-level=error]{color:var(--ocg-error)}",
				".ocg-magpie-hero-text{font-size:20px;font-weight:600;line-height:1.2;color:var(--ocg-text);overflow-wrap:anywhere}.ocg-magpie-note{display:flex;align-items:baseline;justify-content:space-between;gap:8px;min-width:0;padding:5px 8px;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-interactive-bg-hover,#edf0f5) 65%,transparent)}.ocg-magpie-note-label{font-size:10.5px;font-weight:500;color:var(--ocg-secondary);min-width:0;overflow-wrap:anywhere}.ocg-magpie-note-values{display:flex;align-items:baseline;justify-content:flex-end;gap:6px;min-width:0;flex:0 1 auto}.ocg-magpie-note-value{font-size:11px;font-weight:600;color:var(--ocg-text);overflow-wrap:anywhere;text-align:right}.ocg-magpie-error{display:flex;align-items:flex-start;gap:7px;min-width:0;padding:2px 0}.ocg-magpie-error .ocg-state-icon{color:var(--ocg-error);margin-top:2px}.ocg-magpie-error .ocg-state-title{font-weight:500}",
				".ocg-skeleton{display:flex;flex-direction:column;gap:12px;padding:4px 0}",
				".ocg-skeleton span{display:block;height:8px;border-radius:3px;background:var(--ocg-border);animation:ocg-pulse 1.5s ease-in-out infinite}",
				".ocg-skeleton .ocg-skeleton-value{height:28px;width:28%}.ocg-skeleton .ocg-skeleton-label{height:10px;width:35%}.ocg-skeleton .ocg-skeleton-gap{margin-top:12px}",
				".ocg-rail{box-sizing:border-box;width:40px;height:44px;display:flex;flex-direction:column;gap:1px;align-items:center;justify-content:center;border:1px solid var(--ocg-border);border-radius:9px;padding:2px;background:var(--dsw-alias-bg-layer-1,transparent);cursor:pointer}",
				".ocg-rail-brand{display:grid;place-items:center;min-height:12px;font-size:8px;font-weight:700;line-height:12px;color:var(--ocg-brand-rail-color,var(--ocg-muted))}.ocg-rail-value{max-width:100%;font-size:10px;font-weight:600;line-height:13px;white-space:nowrap}",
				".ocg-rail:hover{background:var(--dsw-alias-interactive-bg-hover,#edf0f5)}",
				".ocg-header-wrap{position:relative;display:inline-flex;align-items:center;font-family:Inter,'Noto Sans SC',system-ui,sans-serif;font-variant-numeric:tabular-nums}",
				".ocg-pill{box-sizing:border-box;height:28px;max-width:220px;display:inline-flex;align-items:center;gap:6px;padding:0 8px 0 6px;border:1px solid var(--dsw-alias-border-l2,#e1e5ec);border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-interactive-bg-hover,#edf0f5) 60%,transparent);color:var(--dsw-alias-label-primary,#121620);font:inherit;font-size:11.5px;line-height:1;cursor:pointer;transition:background .15s ease,border-color .15s ease}",
				".ocg-pill:hover,.ocg-pill[aria-expanded=true]{background:var(--dsw-alias-interactive-bg-hover,#edf0f5);border-color:color-mix(in srgb,var(--dsw-static-deepseek-450,#5686fe) 45%,var(--dsw-alias-border-l2,#e1e5ec))}",
				".ocg-pill:focus-visible{outline:2px solid var(--dsw-static-deepseek-450,#5686fe);outline-offset:2px}",
				".ocg-pill-mark{width:16px;height:16px;flex:none;display:grid;place-items:center;border:1px solid var(--ocg-brand-border,transparent);border-radius:4px;background:var(--ocg-brand-color,#6e7787);color:var(--ocg-brand-fg,#fff);font-size:7px;font-weight:700;line-height:1}",
				".ocg-pill-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500;font-size:11px;color:var(--dsw-alias-label-secondary,#6b7484)}",
				".ocg-pill-sep{width:1px;height:11px;flex:none;background:var(--dsw-alias-border-l2,#e1e5ec)}",
				".ocg-pill-metric{display:inline-flex;align-items:center;gap:4px;flex:none;font-size:11px;font-weight:600;white-space:nowrap;color:var(--dsw-alias-label-primary,#121620)}",
				".ocg-pill-dot{width:6px;height:6px;border-radius:50%;flex:none;background:var(--ocg-pill-dot,var(--dsw-alias-state-success-primary,#09a879))}",
				".ocg-pill-chevron{width:11px;height:11px;flex:none;color:var(--dsw-alias-label-tertiary,#6b7484);transition:transform .15s ease}",
				".ocg-pill[aria-expanded=true] .ocg-pill-chevron{transform:rotate(180deg)}",
				".ocg-popover{position:fixed;z-index:100;width:340px;max-width:calc(100vw - 24px);max-height:min(460px,calc(100vh - 76px));overflow-y:auto;border-radius:12px;background:var(--dsw-specific-menu,var(--dsw-alias-bg-layer-1,#181b22));backdrop-filter:var(--dsw-menu-backdrop-filter,blur(16px));box-shadow:0 12px 32px rgba(0,0,0,.28),0 2px 8px rgba(0,0,0,.14)}",
				".ocg-popover>.ocg-widget{border-color:var(--dsw-alias-border-l1,var(--ocg-border));background:transparent}",
				"@media (max-width:640px){.ocg-pill-name,.ocg-pill-sep{display:none}}",
				"@container (max-width:220px){.ocg-account{display:none}.ocg-headleft>.ocg-chip{max-width:36%}.ocg-label-row{flex-wrap:wrap;gap:3px}.ocg-row-values{margin-left:auto}.ocg-monthly-label{flex:1}.ocg-row>.ocg-label-row>.ocg-row-label{flex:1}.ocg-balance-note{margin-left:auto}}",
				"@keyframes ocg-spin{to{transform:rotate(360deg)}}@keyframes ocg-pulse{50%{opacity:.4}}",
				"@media(prefers-reduced-motion:reduce){.ocg-widget *{animation:none!important;transition:none!important}}"
			].join("");
			if (!existingTag) document.head.appendChild(tag);
		}

		// ── locale dictionaries ──
		const NS = "dsh-opencode-go-usage";
		const zh = {
			"window.rolling": "滚动窗口",
			"window.weekly": "周窗口",
			"window.monthly": "月窗口",
			"window.rolling.hint": "5h",
			"time.soon": "即将重置",
			"time.minutes": "{n}分",
			"time.hours": "{n}小时{m}分",
			"time.days": "{n}天{m}小时",
			"time.elapsed.title": "本窗口时间进度:已流逝 {pct}%,剩余 {rest}%",
			"time.progress": "时间进度 {pct}%",
			"time.estimate": "月窗口按 30 天估算;已流逝 {pct}%,剩余 {rest}%",
			"time.reset": "{time}后重置",
			"pace.synced": "与时间同步",
			"pace.ahead": "快于时间 {pct}%",
			"pace.behind": "慢于时间 {pct}%",
			"updated.now": "刚刚更新",
			"updated.minutes": "更新于 {n} 分钟前",
			"updated.hours": "更新于 {n} 小时前",
			"widget.monthly": "本月额度",
			"widget.credits": "剩余积分",
			"widget.credits.total": "共 {total} 积分",
			"widget.balance": "可用余额",
			"widget.balance.live": "实时余额",
			"widget.balance.account": "充值 + 赠送合计",
			"widget.balance.openrouter": "总充值 - 已用",
			"widget.account.kind": "账号",
			"widget.follow": "跟随当前会话",
			"widget.magpie.empty": "暂无额度数据",
			"quota.remaining": "剩余 {pct}%",
			"magpie.label.credits": "积分",
			"magpie.label.extra": "额外积分",
			"magpie.label.total": "总积分",
			"magpie.label.reward": "奖励",
			"magpie.label.balance": "余额",
			"magpie.label.tokens": "{model} Token（估算）",
			"magpie.label.addon": "加购积分",
			"magpie.label.hours5": "5 小时",
			"magpie.label.week": "周",
			"magpie.label.month": "月",
			"magpie.label.requests5h": "5 小时请求",
			"magpie.label.requests5hModel": "5 小时请求 · {model}",
			"magpie.provider.ark": "火山方舟",
			"magpie.provider.qoder": "Qoder 国内",
			"magpie.provider.trae": "Trae 国内",
			"magpie.provider.codex": "我的 Codex",
			"widget.provider": "服务额度",
			"widget.no-selection": "未选择服务",
			"widget.unsupported": "该服务暂不支持余额查询",
			"widget.model-unsupported": "当前模型暂无额度数据",
			"widget.missing-credential": "未配置此服务的凭据",
			"widget.sign-in-required": "请先登录此服务",
			"widget.error": "读取额度失败",
			"widget.staleNote": "以下为最近一次成功读取的数据,可能已过期。",
			"widget.invalid": "额度数据不完整,请重试。",
			"widget.retry": "重试",
			"widget.source.builtin": "DSH 内置",
			"widget.refreshing": "正在读取额度…",
			"refresh": "刷新",
			"loading": "加载中…",
			"rail.title": "OpenCode GO 月用量 {pct}%",
			"rail.plain": "OpenCode GO",
			"rail.error": "OpenCode GO: {error}",
			"rail.account": "OpenCode GO · {name}",
			"rail.title.account": "OpenCode GO · {name} 月用量 {pct}%",
			"widget.brand": "OpenCode GO",
			"widget.account.title": "当前账号:{name}",
			"widget.fallback": "内置",
			"widget.fallback.title": "实际来源:{source};请求来源:{requested};回退原因:{reason}{message}",
			"source.opencode-go": "dsh-opencode-go 当前账号",
			"source.builtin": "DSH 内置提供商",
			"source.magpie": "经 Magpie 网关聚合",
			"reason.not-installed": "未安装 dsh-opencode-go",
			"reason.entry-disabled": "dsh-opencode-go 已禁用",
			"reason.service-unavailable": "宿主服务不可用",
			"reason.read-failed": "读取额度失败",
			"reason.invalid-response": "额度数据不合法",
			"reason.unknown": "未知原因",
			"update.available": "新版本 v{v}",
			"update.title": "点击查看升级说明",

			// settings page (Plugins panel)
			"cfg.summary": "OpenCode GO 额度来源:优先 dsh-opencode-go 当前账号(失败时自动回退到 DSH 内置提供商),或固定使用内置提供商。",
			"cfg.title": "额度来源 (quotaSource)",
			"cfg.lead": "侧边栏 widget 与 /opencode-go 命令读取额度时使用的来源。保存后立即生效,无需重启。",
			"cfg.loading": "正在加载额度来源设置…",
			"cfg.save": "保存",
			"cfg.saving": "保存中…",
			"cfg.reload": "重新加载",
			"cfg.reloading": "加载中…",
			"cfg.reloaded": "已重新加载。",
			"cfg.retry": "重试",
			"cfg.saved": "已保存,额度来源已更新。",
			"cfg.noChanges": "没有需要保存的更改。",
			"cfg.unsaved": "未保存",
			"cfg.conflict": "保存冲突:设置已被其他会话修改,请点击「重新加载」后再保存。",
			"cfg.saveFailed": "保存失败:{error}",
			"cfg.loadFailed": "加载设置失败:{error}",
			"cfg.unsupported": "宿主未提供设置描述符(503)。请确认插件以 profile 条目安装,且 schemastery 版本 ≥ 3.18.4。",
			"cfg.revision": "revision {n}",
			"cfg.option.opencode-go": "优先 dsh-opencode-go(当前账号)",
			"cfg.option.opencode-go.desc": "读取 dsh-opencode-go 插件当前生效账号的额度;未安装、被禁用或出错时自动回退到 DSH 内置提供商,并在 widget 上标注。",
			"cfg.option.builtin": "DSH 内置提供商",
			"cfg.option.builtin.desc": "始终使用 baseUrl + /v1/usage(凭据 apiKeyEnv),与 1.5.0 行为一致。",
			"cfg.status.title": "当前状态",
			"cfg.status.mode": "请求来源",
			"cfg.status.effective": "生效来源",
			"cfg.status.package": "dsh-opencode-go",
			"cfg.status.entry": "loader 条目",
			"cfg.status.enabled": "启用状态",
			"cfg.status.service": "宿主服务 (opencodeGoUsage)",
			"cfg.status.compatible": "兼容性",
			"cfg.status.account": "当前账号",
			"cfg.status.fallback": "回退",
			"cfg.status.detected": "已检测到",
			"cfg.status.notDetected": "未检测到",
			"cfg.status.found": "已找到",
			"cfg.status.notFound": "未找到",
			"cfg.status.on": "已启用",
			"cfg.status.off": "已禁用",
			"cfg.status.available": "可用",
			"cfg.status.unavailable": "不可用",
			"cfg.status.compatibleYes": "兼容",
			"cfg.status.compatibleNo": "不兼容",
			"cfg.status.none": "无",
			"cfg.status.unknown": "—",
			"cfg.status.defaultAccount": "默认账号",
			"cfg.status.hint.missing": "未检测到 dsh-opencode-go:额度将使用 DSH 内置提供商。"
		};
		const en = {
			"window.rolling": "Rolling",
			"window.weekly": "Weekly",
			"window.monthly": "Monthly",
			"window.rolling.hint": "5h",
			"time.soon": "resets soon",
			"time.minutes": "{n}m",
			"time.hours": "{n}h{m}m",
			"time.days": "{n}d{m}h",
			"time.elapsed.title": "Window time: {pct}% elapsed, {rest}% left",
			"time.progress": "Time elapsed {pct}%",
			"time.estimate": "Monthly window estimated at 30 days; {pct}% elapsed, {rest}% left",
			"time.reset": "Resets in {time}",
			"pace.synced": "On pace",
			"pace.ahead": "{pct}% ahead of time",
			"pace.behind": "{pct}% behind time",
			"updated.now": "Updated just now",
			"updated.minutes": "Updated {n}m ago",
			"updated.hours": "Updated {n}h ago",
			"widget.monthly": "Monthly quota",
			"widget.credits": "Remaining credits",
			"widget.credits.total": "{total} total",
			"widget.balance": "Available balance",
			"widget.balance.live": "Live balance",
			"widget.balance.account": "Recharge + bonus",
			"widget.balance.openrouter": "Credits - usage",
			"widget.account.kind": "Account",
			"widget.follow": "Current session",
			"widget.magpie.empty": "No quota data available",
			"quota.remaining": "Remaining {pct}%",
			"magpie.label.credits": "Credits",
			"magpie.label.extra": "Extra credits",
			"magpie.label.total": "Total credits",
			"magpie.label.reward": "Reward",
			"magpie.label.balance": "Balance",
			"magpie.label.tokens": "{model} tokens (est.)",
			"magpie.label.addon": "Add-on credits",
			"magpie.label.hours5": "5 hours",
			"magpie.label.week": "Weekly",
			"magpie.label.month": "Monthly",
			"magpie.label.requests5h": "Requests / 5h",
			"magpie.label.requests5hModel": "Requests / 5h · {model}",
			"magpie.provider.ark": "Volcengine Ark",
			"magpie.provider.qoder": "Qoder CN",
			"magpie.provider.trae": "Trae CN",
			"magpie.provider.codex": "My Codex",
			"widget.provider": "Provider usage",
			"widget.no-selection": "No provider selected",
			"widget.unsupported": "Balance lookup unavailable for this provider",
			"widget.model-unsupported": "No quota data for this model",
			"widget.missing-credential": "No credential configured for this provider",
			"widget.sign-in-required": "Sign in to this provider",
			"widget.error": "Could not read quota",
			"widget.staleNote": "Showing the latest successful reading, which may be outdated.",
			"widget.invalid": "Incomplete quota data. Try again.",
			"widget.retry": "Retry",
			"widget.source.builtin": "DSH built-in",
			"widget.refreshing": "Reading quota…",
			"refresh": "Refresh",
			"loading": "Loading…",
			"rail.title": "OpenCode GO monthly {pct}%",
			"rail.plain": "OpenCode GO",
			"rail.error": "OpenCode GO: {error}",
			"rail.account": "OpenCode GO · {name}",
			"rail.title.account": "OpenCode GO · {name} monthly {pct}%",
			"widget.brand": "OpenCode GO",
			"widget.account.title": "Active account: {name}",
			"widget.fallback": "Built-in",
			"widget.fallback.title": "Effective source: {source}; requested: {requested}; fallback reason: {reason}{message}",
			"source.opencode-go": "dsh-opencode-go current account",
			"source.builtin": "DSH built-in provider",
			"source.magpie": "Aggregated via Magpie gateway",
			"reason.not-installed": "dsh-opencode-go not installed",
			"reason.entry-disabled": "dsh-opencode-go disabled",
			"reason.service-unavailable": "host service unavailable",
			"reason.read-failed": "quota read failed",
			"reason.invalid-response": "invalid quota response",
			"reason.unknown": "unknown reason",
			"update.available": "v{v} available",
			"update.title": "Click for upgrade instructions",

			// settings page (Plugins panel)
			"cfg.summary": "OpenCode GO quota source: prefer the dsh-opencode-go current account (with automatic fallback to the DSH built-in provider), or always use the built-in provider.",
			"cfg.title": "Quota source (quotaSource)",
			"cfg.lead": "Source used by the sidebar widget and the /opencode-go command. Takes effect immediately on save; no restart needed.",
			"cfg.loading": "Loading quota source settings…",
			"cfg.save": "Save",
			"cfg.saving": "Saving…",
			"cfg.reload": "Reload",
			"cfg.reloading": "Loading…",
			"cfg.reloaded": "Reloaded.",
			"cfg.retry": "Retry",
			"cfg.saved": "Saved — the quota source has been updated.",
			"cfg.noChanges": "Nothing to save.",
			"cfg.unsaved": "unsaved",
			"cfg.conflict": "Save conflict: the settings were changed by another session. Click Reload, then save again.",
			"cfg.saveFailed": "Save failed: {error}",
			"cfg.loadFailed": "Failed to load settings: {error}",
			"cfg.unsupported": "The host exposes no settings descriptor (503). Make sure the plugin is installed as a profile entry and schemastery is ≥ 3.18.4.",
			"cfg.revision": "revision {n}",
			"cfg.option.opencode-go": "Prefer dsh-opencode-go (current account)",
			"cfg.option.opencode-go.desc": "Read the quota of the account dsh-opencode-go currently uses; when it is missing, disabled, or fails, fall back to the DSH built-in provider and label it in the widget.",
			"cfg.option.builtin": "DSH built-in provider",
			"cfg.option.builtin.desc": "Always use baseUrl + /v1/usage (credential apiKeyEnv) — the 1.5.0 behaviour.",
			"cfg.status.title": "Current status",
			"cfg.status.mode": "Requested source",
			"cfg.status.effective": "Effective source",
			"cfg.status.package": "dsh-opencode-go",
			"cfg.status.entry": "Loader entry",
			"cfg.status.enabled": "Enabled",
			"cfg.status.service": "Host service (opencodeGoUsage)",
			"cfg.status.compatible": "Compatibility",
			"cfg.status.account": "Active account",
			"cfg.status.fallback": "Fallback",
			"cfg.status.detected": "detected",
			"cfg.status.notDetected": "not detected",
			"cfg.status.found": "found",
			"cfg.status.notFound": "not found",
			"cfg.status.on": "enabled",
			"cfg.status.off": "disabled",
			"cfg.status.available": "available",
			"cfg.status.unavailable": "unavailable",
			"cfg.status.compatibleYes": "compatible",
			"cfg.status.compatibleNo": "incompatible",
			"cfg.status.none": "none",
			"cfg.status.unknown": "—",
			"cfg.status.defaultAccount": "default account",
			"cfg.status.hint.missing": "dsh-opencode-go was not detected: quota will come from the DSH built-in provider."
		};

		// ── data helpers ──
		/**
		 * The three plan windows. `windowMs` is the window LENGTH and is what the
		 * time-remaining bar is computed from; every entry must have one.
		 *
		 * - rolling: the 5 h window documented by the GO plan (matches the
		 *   `window.rolling.hint` label and observed `resetsAt` spacing).
		 * - weekly: anchored to Monday 00:00 UTC — observed `resetsAt` values are
		 *   exactly 7 d apart (e.g. 2026-09-21T00:00:00Z).
		 * - monthly: ~30 d. The monthly window is anchored to the subscription
		 *   day-of-month, so its real length alternates 30/31 d (or 28/29 d in
		 *   February). 30 d is therefore an approximation: the derived fraction is
		 *   clamped to [0,1], so the bar stays correct at the window boundaries and
		 *   is at most ~3 % off mid-window.
		 */
		const WINDOW_MS = { rolling: 5 * 3600e3, weekly: 7 * 86400e3, monthly: 30 * 86400e3 };
		const WINDOWS = [
			{ key: "rolling", labelKey: "window.rolling", hintKey: "window.rolling.hint", windowMs: WINDOW_MS.rolling },
			{ key: "weekly", labelKey: "window.weekly", hintKey: null, windowMs: WINDOW_MS.weekly },
			{ key: "monthly", labelKey: "window.monthly", hintKey: null, windowMs: WINDOW_MS.monthly }
		];

		/**
		 * Fraction of the window ALREADY elapsed, derived from its reset time:
		 * window start = resetsAt - windowMs. 0 = window just opened (empty bar),
		 * 1 = about to reset (full bar), so the bar grows left-to-right as the
		 * window is consumed. Correlate against the quota bar above it to see
		 * whether quota is burning faster or slower than the clock.
		 * @returns {number|null} null when the window length or reset time is unknown.
		 */
		function timeElapsedFraction(resetsAt, windowMs) {
			if (!resetsAt || !windowMs) return null;
			const reset = new Date(resetsAt).getTime();
			if (!Number.isFinite(reset)) return null;
			const elapsed = (windowMs - (reset - Date.now())) / windowMs;
			return Math.max(0, Math.min(1, elapsed));
		}

		/** Short human relative time until `iso`, localized. */
		function timeUntil(iso, t) {
			if (!iso) return "";
			const target = new Date(iso).getTime();
			if (!Number.isFinite(target)) return "";
			const diff = target - Date.now();
			if (diff <= 0) return t("time.soon");
			const mins = Math.floor(diff / 60000);
			if (mins < 60) return t("time.minutes", { n: mins });
			const hours = Math.floor(mins / 60);
			if (hours < 24) return t("time.hours", { n: hours, m: mins % 60 });
			return t("time.days", { n: Math.floor(hours / 24), m: hours % 24 });
		}

		/** Fill color by usage percent — themed alias tokens (light/dark safe). */
		function fillColor(percent, remaining) {
			if (remaining) return percent <= 10 ? "var(--ocg-error)" : percent <= 30 ? "var(--ocg-warn)" : "var(--ocg-success)";
			if (percent >= 90) return "var(--ocg-error)";
			if (percent >= 70) return "var(--ocg-warn)";
			return "var(--ocg-success)";
		}

		function usageLevel(percent, remaining) {
			if (remaining) return percent <= 10 ? "error" : percent <= 30 ? "warn" : "normal";
			return percent >= 90 ? "error" : percent >= 70 ? "warn" : "normal";
		}

		function validWindow(win) {
			return win && typeof win.percent === "number" && Number.isFinite(win.percent);
		}

		function updatedLabel(at, t) {
			const minutes = Math.max(0, Math.floor((Date.now() - at) / 60000));
			if (minutes === 0) return t("updated.now");
			return minutes < 60 ? t("updated.minutes", { n: minutes }) : t("updated.hours", { n: Math.floor(minutes / 60) });
		}

		// Lucide RotateCw (ISC): https://lucide.dev/icons/rotate-cw.
		function RefreshIcon() {
			return react_jsx_runtime.jsxs("svg", {
				viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5,
				strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
				children: [
					react_jsx_runtime.jsx("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }),
					react_jsx_runtime.jsx("path", { d: "M21 3v5h-5" })
				]
			});
		}

		function ChevronIcon() {
			return react_jsx_runtime.jsx("svg", {
				className: "ocg-pill-chevron", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
				strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
				children: react_jsx_runtime.jsx("path", { d: "m6 9 6 6 6-6" })
			});
		}

		// Lucide (ISC) paths, bundled locally for the shell's React-only module table.
		function StatusIcon({ name }) {
			const paths = {
				follow: ["m7 15 5 5 5-5", "m7 9 5-5 5 5"],
				message: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
				shield: ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11", "M12 8v4", "M12 16h.01"],
				alert: ["M12 8v4", "M12 16h.01"],
				info: ["M12 16v-4", "M12 8h.01"]
			};
			return react_jsx_runtime.jsxs("svg", {
				viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5,
				strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
				children: [
					name === "alert" || name === "info" ? react_jsx_runtime.jsx("circle", { cx: 12, cy: 12, r: 10 }) : null,
					...(paths[name] || paths.info).map((d, index) => react_jsx_runtime.jsx("path", { d }, index))
				]
			});
		}

		function windowPercent(win, t) {
			return win.remaining ? t("quota.remaining", { pct: win.percent }) : win.percent + "%";
		}

		function QuotaMeter({ win, windowMs, label, large, t }) {
			const elapsed = timeElapsedFraction(win.resetsAt, windowMs);
			const percent = Math.max(0, Math.min(100, win.percent));
			const timeTitle = elapsed === null ? "" : t(large && windowMs === WINDOW_MS.monthly ? "time.estimate" : "time.elapsed.title", {
				pct: Math.round(elapsed * 100), rest: Math.round((1 - elapsed) * 100)
			});
			return react_jsx_runtime.jsxs("div", {
				className: "ocg-meter" + (large ? " ocg-meter-large" : ""),
				role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100,
				"aria-valuenow": percent, "aria-valuetext": windowPercent(win, t) + (timeTitle ? ", " + timeTitle : ""),
				title: timeTitle, style: { "--ocg-usage-color": fillColor(win.percent, win.remaining) },
				children: [
					react_jsx_runtime.jsx("div", {
						className: "ocg-track",
						children: react_jsx_runtime.jsx("div", { className: "ocg-fill", style: { width: percent + "%" } })
					}),
					elapsed === null ? null : react_jsx_runtime.jsx("span", {
						className: "ocg-marker", "aria-hidden": true,
						style: { left: "clamp(0px, calc(" + ((win.remaining ? 1 - elapsed : elapsed) * 100) + "% - 1px), calc(100% - 2px))" }
					})
				]
			});
		}

		function MonthlyQuota({ win, t, window: quotaWindow = WINDOWS.find((w) => w.key === "monthly") }) {
			const elapsed = timeElapsedFraction(win.resetsAt, quotaWindow.windowMs);
			const difference = elapsed === null ? null : Math.round((win.remaining ? 100 - win.percent : win.percent) - elapsed * 100);
			const pace = difference === null ? null : Math.abs(difference) <= 3 ? "synced" : difference > 0 ? "ahead" : "behind";
			const countdown = timeUntil(win.resetsAt, t);
			const label = quotaWindow.label || t(quotaWindow.key === "monthly" ? "widget.monthly" : quotaWindow.labelKey);
			return react_jsx_runtime.jsxs("div", {
				className: "ocg-monthly", children: [
					react_jsx_runtime.jsxs("div", {
						className: "ocg-label-row", children: [
							react_jsx_runtime.jsxs("div", {
								className: "ocg-primary-label", children: [
									react_jsx_runtime.jsx("span", { className: "ocg-monthly-label", children: label }),
									quotaWindow.hintKey ? react_jsx_runtime.jsx("span", { className: "ocg-chip", children: t(quotaWindow.hintKey) }) : null,
									win.detail ? react_jsx_runtime.jsx("span", { className: "ocg-row-detail", children: "· " + win.detail }) : null
								]
							}),
							react_jsx_runtime.jsxs("div", {
								className: "ocg-row-values", children: [
									react_jsx_runtime.jsx("span", { className: "ocg-countdown", children: win.status && win.status !== "ok" ? win.status : countdown && (countdown === t("time.soon") ? countdown : t("time.reset", { time: countdown })) }),
									react_jsx_runtime.jsx("span", { className: "ocg-monthly-value", "data-level": usageLevel(win.percent, win.remaining), "data-remaining": win.remaining ? "true" : undefined, children: windowPercent(win, t) })
								]
							})
						]
					}),
					react_jsx_runtime.jsx(QuotaMeter, { win, windowMs: quotaWindow.windowMs, label, large: true, t }),
					elapsed === null ? null : react_jsx_runtime.jsxs("div", {
						className: "ocg-primary-meta", children: [
							react_jsx_runtime.jsx("div", {
								className: "ocg-time", title: t(quotaWindow.key === "monthly" ? "time.estimate" : "time.elapsed.title", { pct: Math.round(elapsed * 100), rest: Math.round((1 - elapsed) * 100) }),
								children: t("time.progress", { pct: Math.round(elapsed * 100) })
							}),
							pace === null ? null : react_jsx_runtime.jsx("span", {
								className: "ocg-pace", "data-pace": pace, "data-level": usageLevel(win.percent, win.remaining),
								children: t("pace." + pace, { pct: Math.abs(difference) })
							})
						]
					})
				]
			});
		}

		function QuotaRow({ win, window, t }) {
			if (!validWindow(win)) return null;
			const label = window.label || t(window.labelKey);
			return react_jsx_runtime.jsxs("div", {
				className: "ocg-row", children: [
					react_jsx_runtime.jsxs("div", {
						className: "ocg-label-row", children: [
							react_jsx_runtime.jsxs("div", {
								className: "ocg-row-label", children: [
									label,
									window.hintKey ? react_jsx_runtime.jsx("span", { className: "ocg-window-hint", children: t(window.hintKey) }) : null,
									win.detail ? react_jsx_runtime.jsx("span", { className: "ocg-row-detail", children: "· " + win.detail }) : null
								]
							}),
							react_jsx_runtime.jsxs("div", {
								className: "ocg-row-values", children: [
									react_jsx_runtime.jsx("span", { className: "ocg-countdown", children: win.status && win.status !== "ok" ? win.status : timeUntil(win.resetsAt, t) }),
									react_jsx_runtime.jsx("span", { className: "ocg-row-percent", "data-level": usageLevel(win.percent, win.remaining), children: windowPercent(win, t) })
								]
							})
						]
					}),
					react_jsx_runtime.jsx(QuotaMeter, { win, windowMs: window.windowMs, label, t })
				]
			});
		}

		function QuotaSkeleton() {
			return react_jsx_runtime.jsx("div", {
				className: "ocg-skeleton", "aria-hidden": true,
				children: ["label", "value", "bar", "label ocg-skeleton-gap", "bar", "label", "bar"].map((part, i) =>
					react_jsx_runtime.jsx("span", { className: "ocg-skeleton-" + part }, i))
			});
		}

		// ── display helpers (defensive: any field of a newer payload may be
		// absent when an older host serves the bundle, and a thrown render would
		// take down the widget or the whole Plugins panel) ──
		function asText(value) {
			if (typeof value === "string") return value;
			if (value === null || value === undefined) return "";
			return String(value);
		}

		/** Localized label of an effective/requested source. */
		function sourceLabel(t, source) {
			return source === "builtin" ? t("source.builtin") : t("source.opencode-go");
		}

		/** Localized label of a fallback reason; unknown reasons fall through. */
		function reasonLabel(t, reason) {
			const key = "reason." + (typeof reason === "string" && reason !== "" ? reason : "unknown");
			const label = t(key);
			return label === key ? t("reason.unknown") : label;
		}

		/**
		 * Tooltip of the "内置 / built-in" badge: effective source, requested
		 * source, fallback reason, and the host's message when it sent one.
		 */
		function fallbackTitle(t, fallback, source) {
			const requested = fallback && (fallback.from === "builtin" || fallback.from === "opencode-go") ? fallback.from : source;
			const reason = reasonLabel(t, fallback && fallback.reason);
			const raw = asText(fallback && fallback.message);
			return t("widget.fallback.title", {
				source: sourceLabel(t, source),
				requested: requested === "builtin" || requested === "opencode-go" ? sourceLabel(t, requested) : sourceLabel(t, source),
				reason: reason,
				message: raw === "" ? "" : " · " + raw
			});
		}

		/**
		 * Collapsed-rail tooltip. Mentions the active account and the source, so
		 * the rail still says whose quota it is showing while collapsed.
		 */
		function railTitle(t, error, pct, accountName, source, fallback) {
			if (error) return t("rail.error", { error: error });
			let title;
			if (pct === null) title = accountName === "" ? t("rail.plain") : t("rail.account", { name: accountName });
			else title = accountName === "" ? t("rail.title", { pct: pct }) : t("rail.title.account", { pct: pct, name: accountName });
			if (source === "opencode-go" || source === "builtin") title += " · " + sourceLabel(t, source);
			if (fallback) title += " · " + reasonLabel(t, fallback.reason);
			return title;
		}

		/**
		 * Translate from the dictionaries above when the slot owner does not hand
		 * a `t` seat to a component (the settings page is also rendered by test
		 * harnesses that call it directly). Mirrors the `{name}` placeholder
		 * syntax the locale service uses.
		 */
		function detectLang() {
			try {
				const lang = (typeof document !== "undefined" && document.documentElement && document.documentElement.lang)
					|| (typeof navigator !== "undefined" && navigator.language)
					|| "";
				return String(lang).toLowerCase();
			} catch (_error) {
				return "";
			}
		}

		function fallbackT(key, params) {
			const table = detectLang().indexOf("zh") === 0 ? zh : en;
			let raw = table[key] !== undefined ? table[key] : zh[key] !== undefined ? zh[key] : key;
			if (params === null || params === undefined) return raw;
			return String(raw).replace(/\{(\w+)\}/g, (match, name) => (params[name] === null || params[name] === undefined ? "" : String(params[name])));
		}

		/** Resolve the page's translator: slot-provided seat first, dictionary last. */
		function translateFor(props) {
			return props && typeof props.t === "function" ? props.t : fallbackT;
		}

		function formatBalance(item) {
			return new Intl.NumberFormat(detectLang() === "zh" ? "zh-CN" : "en-US", {
				style: "currency", currency: item.currency, currencyDisplay: "code", minimumFractionDigits: 2, maximumFractionDigits: 2
			}).format(item.amount);
		}

		function formatCredits(value) {
			return new Intl.NumberFormat(detectLang().startsWith("zh") ? "zh-CN" : "en-US", { maximumFractionDigits: 2 }).format(value);
		}

		function Credits({ credits, t }) {
			return react_jsx_runtime.jsxs("div", {
				className: "ocg-monthly", children: [
					react_jsx_runtime.jsxs("div", {
						className: "ocg-label-row", children: [
							react_jsx_runtime.jsx("span", { className: "ocg-monthly-label", children: t("widget.credits") }),
							react_jsx_runtime.jsx("span", { className: "ocg-countdown", children: t("widget.credits.total", { total: formatCredits(credits.total) }) })
						]
					}),
					react_jsx_runtime.jsx("span", { className: "ocg-credits-value", children: formatCredits(credits.remaining) })
				]
			});
		}

		function formatAmount(item) {
			return new Intl.NumberFormat(detectLang() === "zh" ? "zh-CN" : "en-US", {
				minimumFractionDigits: 2, maximumFractionDigits: 2
			}).format(item.amount);
		}

		const MAGPIE_LABELS = { "credits": "credits", "extra credits": "extra", "total credits": "total", "reward": "reward", "balance": "balance", "add-on credits": "addon", "5 hours": "hours5", "7 days": "week", "weekly": "week", "month": "month", "requests / 5h": "requests5h" };
		const MAGPIE_STANDARD_KEYS = { "5 hours": "rolling", rolling: "rolling", "7 days": "weekly", weekly: "weekly", week: "weekly", month: "monthly", monthly: "monthly" };
		const MAGPIE_HERO_PRIORITY = ["total credits", "month", "monthly", "credits", "5 hours", "rolling", "7 days", "weekly", "week"];

		/** Translate the known gateway window names; unknown names pass through. */
		function magpieLabel(t, label) {
			const text = typeof label === "string" ? label.trim() : "";
			const key = MAGPIE_LABELS[text.toLowerCase()];
			if (key) return t("magpie.label." + key);
			const req5h = /^requests\s*\/\s*5h\s*·\s*(.+)$/i.exec(text);
			if (req5h) return t("magpie.label.requests5hModel", { model: req5h[1].trim() });
			const token = /^(.+?)\s+tokens?\s*\(est\.?\)$/i.exec(text);
			if (token) return t("magpie.label.tokens", { model: token[1].trim() });
			return label;
		}

		function magpieWindowDescriptor(win, t) {
			const key = MAGPIE_STANDARD_KEYS[String(win?.label || "").trim().toLowerCase()];
			if (key) return WINDOWS.find((w) => w.key === key);
			return { key: "custom", label: magpieLabel(t, win?.label), hintKey: null, windowMs: null };
		}

		function magpieWindowRemaining(win) {
			return { ...win, remaining: win.remaining !== false };
		}

		function magpiePrimaryIndex(windows) {
			for (const target of MAGPIE_HERO_PRIORITY) {
				const idx = windows.findIndex((win) => validWindow(win) && String(win.label || "").trim().toLowerCase() === target);
				if (idx !== -1) return idx;
			}
			const firstValid = windows.findIndex(validWindow);
			return firstValid !== -1 ? firstValid : 0;
		}

		function magpieResetText(resetsAt, t, full) {
			const countdown = timeUntil(resetsAt, t);
			if (!countdown) return "";
			if (!full) return countdown;
			return countdown === t("time.soon") ? countdown : t("time.reset", { time: countdown });
		}

		function isNegativeBalance(value) {
			return /^[-−]|[-−][$€£¥]|[$€£¥][-−]/.test(String(value || ""));
		}

		const MAGPIE_PROVIDERS = { "volcengine ark": "ark", "qoder cn": "qoder", "trae cn": "trae", "my codex": "codex" };

		/** Translate the known gateway provider names, keeping any account suffix. */
		function magpieProviderName(t, name) {
			const raw = typeof name === "string" ? name : "";
			const split = raw.indexOf(" · ");
			const head = split === -1 ? raw : raw.slice(0, split);
			const tail = split === -1 ? "" : raw.slice(split);
			const key = MAGPIE_PROVIDERS[head.trim().toLowerCase()];
			return (key ? t("magpie.provider." + key) : head) + tail;
		}

		function magpieUpstreamParts(t, account) {
			const raw = typeof account?.name === "string" ? account.name : "";
			const split = raw.indexOf(" · ");
			const head = split === -1 ? raw : raw.slice(0, split);
			const tail = split === -1 ? "" : raw.slice(split + 3).trim();
			const providerName = magpieProviderName(t, head);
			const accountLabel = tail || (typeof account?.account === "string" ? account.account.trim() : "");
			const providerId = (typeof account?.provider === "string" && account.provider.trim())
				|| (typeof account?.id === "string" && account.id.includes(":") ? account.id.split(":")[0] : "");
			const fullName = accountLabel ? providerName + " · " + accountLabel : providerName;
			return { providerId, rawHead: head, providerName, accountLabel, fullName };
		}

		function MagpieQuota({ account, t }) {
			if (!account) return react_jsx_runtime.jsx("span", { className: "ocg-state-title", role: "status", children: t("widget.magpie.empty") });
			if (account.failed) {
				return react_jsx_runtime.jsxs("div", {
					className: "ocg-magpie-error", role: "alert", children: [
						react_jsx_runtime.jsx("span", { className: "ocg-state-icon", children: react_jsx_runtime.jsx(StatusIcon, { name: "alert" }) }),
						react_jsx_runtime.jsx("span", { className: "ocg-state-title", children: t("widget.error") })
					]
				});
			}
			if (!account.balance && !account.windows.length) {
				return react_jsx_runtime.jsxs("div", {
					className: "ocg-unavailable", role: "status", children: [
						react_jsx_runtime.jsx("span", { className: "ocg-state-icon", children: react_jsx_runtime.jsx(StatusIcon, { name: "info" }) }),
						react_jsx_runtime.jsx("span", { className: "ocg-state-title", children: t("widget.magpie.empty") })
					]
				});
			}
			let hero;
			let secondary;
			if (account.balance) {
				hero = react_jsx_runtime.jsxs("div", {
					className: "ocg-balance", children: [
						react_jsx_runtime.jsxs("div", {
							className: "ocg-label-row", children: [
								react_jsx_runtime.jsx("span", { className: "ocg-monthly-label", children: t("widget.balance") }),
								react_jsx_runtime.jsx("span", { className: "ocg-balance-note", children: t("widget.balance.live") })
							]
						}),
						react_jsx_runtime.jsx("div", {
							className: "ocg-balance-row", children: react_jsx_runtime.jsx("span", {
								className: "ocg-balance-value", "data-level": isNegativeBalance(account.balance) ? "error" : "normal",
								children: account.balance
							})
						})
					]
				});
				secondary = account.windows;
			} else {
				const primaryIdx = magpiePrimaryIndex(account.windows);
				const primaryRaw = account.windows[primaryIdx];
				if (validWindow(primaryRaw)) {
					hero = react_jsx_runtime.jsx(MonthlyQuota, {
						win: magpieWindowRemaining(primaryRaw),
						window: magpieWindowDescriptor(primaryRaw, t),
						t
					});
				} else {
					const resetText = magpieResetText(primaryRaw.resetsAt, t, true);
					hero = react_jsx_runtime.jsxs("div", {
						className: "ocg-monthly", children: [
							react_jsx_runtime.jsxs("div", {
								className: "ocg-label-row", children: [
									react_jsx_runtime.jsx("span", { className: "ocg-monthly-label", children: magpieLabel(t, primaryRaw.label) }),
									resetText ? react_jsx_runtime.jsx("span", { className: "ocg-countdown", children: resetText }) : null
								]
							}),
							primaryRaw.detail ? react_jsx_runtime.jsx("span", { className: "ocg-magpie-hero-text", children: primaryRaw.detail }) : null
						]
					});
				}
				secondary = account.windows.filter((_, i) => i !== primaryIdx);
			}
			const meterSecondary = secondary.filter(validWindow).sort((a, b) => {
				const ai = WINDOWS.findIndex((w) => w.key === MAGPIE_STANDARD_KEYS[String(a.label || "").trim().toLowerCase()]);
				const bi = WINDOWS.findIndex((w) => w.key === MAGPIE_STANDARD_KEYS[String(b.label || "").trim().toLowerCase()]);
				if (ai === -1 && bi === -1) return 0;
				if (ai === -1) return 1;
				if (bi === -1) return -1;
				return ai - bi;
			});
			const orderedSecondary = [...meterSecondary, ...secondary.filter((w) => !validWindow(w))];
			return react_jsx_runtime.jsxs(react.Fragment, {
				children: [
					hero,
					orderedSecondary.length ? react_jsx_runtime.jsx("div", {
						className: "ocg-windows", children: orderedSecondary.map((item, index) => {
							if (validWindow(item)) {
								return react_jsx_runtime.jsx(QuotaRow, {
									win: magpieWindowRemaining(item),
									window: magpieWindowDescriptor(item, t),
									t
								}, index);
							}
							const resetText = magpieResetText(item.resetsAt, t, false);
							return react_jsx_runtime.jsxs("div", {
								className: "ocg-magpie-note", children: [
									react_jsx_runtime.jsx("span", { className: "ocg-magpie-note-label", children: magpieLabel(t, item.label) }),
									item.detail || resetText ? react_jsx_runtime.jsxs("div", {
										className: "ocg-magpie-note-values", children: [
											item.detail ? react_jsx_runtime.jsx("span", { className: "ocg-magpie-note-value", children: item.detail }) : null,
											resetText ? react_jsx_runtime.jsx("span", { className: "ocg-countdown", children: resetText }) : null
										]
									}) : null
								]
							}, index);
						})
					}) : null
				]
			});
		}

		// Vector paths from the Pencil design; keep icons local to this React-only bundle.
		const providerIconPaths = {
			MA: {"viewBox":"0 0 44 44","fillRule":"evenodd","d":"M1.49 5.61C1.36 5.78 1.21 6.46 1.2 6.87C1.2 6.91 1.2 7.02 1.2 7.11C1.19 7.44 1.29 8.03 1.4 8.33C1.43 8.42 1.5 8.6 1.53 8.73C1.6 8.93 1.67 9.07 1.86 9.39C2.17 9.93 2.29 10.11 2.34 10.18C2.39 10.23 2.5 10.39 2.6 10.53C2.84 10.88 3.01 11.11 3.18 11.3C3.25 11.37 3.46 11.62 3.64 11.83C3.81 12.06 4.07 12.37 4.22 12.53C4.71 13.1 5.22 13.68 5.41 13.89C5.96 14.48 6.51 15.09 6.67 15.29C6.76 15.41 6.91 15.59 7 15.67C7.28 15.98 7.71 16.51 7.9 16.79C7.95 16.85 7.99 16.91 8.01 16.91C8.05 16.93 8.26 17.24 8.23 17.27C8.21 17.28 8.17 17.25 8.02 17.08C7.94 16.99 7.89 16.93 7.59 16.66C7.52 16.6 7.41 16.48 7.35 16.39C7.22 16.24 6.77 15.75 6.29 15.25C6.17 15.12 6.02 14.96 5.96 14.9C5.9 14.84 5.77 14.7 5.67 14.6C5.56 14.5 5.39 14.31 5.28 14.19C5.16 14.08 4.91 13.8 4.71 13.59C4.52 13.38 4.26 13.1 4.16 12.98C4.05 12.86 3.88 12.68 3.78 12.57C3.54 12.34 3.03 11.8 2.75 11.51C1.89 10.56 0.87 9.65 0.71 9.68C0.63 9.7 0.57 9.82 0.56 10C0.56 10.09 0.56 10.24 0.55 10.34C0.56 10.44 0.55 10.6 0.55 10.68C0.56 10.76 0.56 10.92 0.57 11.03C0.56 11.15 0.6 11.4 0.63 11.61C0.87 12.97 1.41 13.79 2.78 14.92C3.01 15.11 3.28 15.34 3.39 15.42C3.48 15.51 3.64 15.63 3.73 15.69C4.19 16.02 6.45 17.89 6.98 18.39C7.41 18.78 7.48 18.86 7.54 18.95C7.56 19 7.65 19.08 7.72 19.12C7.79 19.16 7.88 19.23 7.92 19.29C7.95 19.33 8.03 19.45 8.11 19.53C8.18 19.62 8.26 19.7 8.26 19.72C8.29 19.74 8.27 19.74 8.21 19.73C8.17 19.71 8.1 19.65 8.06 19.58C8 19.53 7.9 19.44 7.82 19.38C7.74 19.34 7.64 19.26 7.62 19.21C7.59 19.16 7.48 19.05 7.37 18.97C7.26 18.88 6.97 18.63 6.72 18.42C6.03 17.81 4.51 16.65 3.56 16C3.34 15.86 3.03 15.64 2.87 15.52C2.61 15.34 1.55 14.67 0.98 14.33C0.7 14.15 0.6 14.15 0.56 14.29C0.5 14.56 0.76 15.94 0.9 16.13C0.92 16.16 0.97 16.24 1 16.3C1.23 16.86 1.91 17.68 2.65 18.29C2.88 18.47 4.01 19.22 4.64 19.61C6.2 20.55 6.57 20.81 7.37 21.49C8.2 22.19 8.71 22.76 9.3 23.64C9.62 24.09 9.84 24.48 10.29 25.31C10.45 25.61 10.54 25.74 10.59 25.75C10.65 25.76 10.78 25.66 11.01 25.45C11.51 24.99 11.94 24.63 12.3 24.34C12.82 23.95 12.98 23.83 13.06 23.81C13.17 23.78 13.16 23.83 13.01 23.97C12.07 24.82 10.97 26 10.26 26.93C10.09 27.15 9.84 27.49 9.69 27.67C9.55 27.86 9.42 28.03 9.42 28.04C9.42 28.07 9.29 28.27 9.13 28.5C8.61 29.22 7.76 30.72 7.76 30.91C7.76 31.03 7.86 31.01 8.31 30.78C8.97 30.45 9.54 30.24 10.46 29.99C11.63 29.67 12.5 29.63 11.52 29.93C10.52 30.25 9.79 30.67 9.23 31.22C8.84 31.62 8.85 31.65 9.36 31.7C10.15 31.75 10.84 31.92 11.6 32.22C12.79 32.68 13.49 33.13 15.56 34.82C16.45 35.54 17.32 36.19 17.73 36.43C17.89 36.52 18.1 36.65 18.21 36.73C19.13 37.34 21.14 38.12 22.31 38.33C22.46 38.35 22.64 38.38 22.73 38.41C22.81 38.42 22.95 38.43 23.05 38.43C23.12 38.43 23.26 38.45 23.33 38.47C23.51 38.53 25.9 38.53 26.08 38.47C26.14 38.45 26.27 38.43 26.36 38.43C26.45 38.43 26.6 38.42 26.68 38.41C26.77 38.38 26.95 38.35 27.1 38.33C28.26 38.13 30.25 37.37 31.32 36.7C31.48 36.6 31.71 36.46 31.82 36.39C32.11 36.21 33.13 35.44 33.4 35.2C34.17 34.51 35.47 33.05 35.77 32.55C35.81 32.49 35.98 32.23 36.15 31.99C36.3 31.75 36.52 31.43 36.6 31.28C36.69 31.12 36.81 30.91 36.88 30.79C37.09 30.45 37.49 29.63 37.64 29.23C37.72 29.03 37.83 28.78 37.88 28.69C37.98 28.5 38.41 27.18 38.51 26.78C38.88 25.28 39.02 23.77 38.91 22.43C38.88 22.17 38.86 21.89 38.85 21.82C38.84 21.75 38.82 21.57 38.79 21.44C38.64 20.5 38.49 19.93 38.13 19.01C37.93 18.55 37.41 17.48 37.25 17.23C36.99 16.83 36.76 15.87 36.76 15.26C36.76 13.74 37.71 12.75 39.63 12.25C40.13 12.11 41.36 11.88 42.07 11.77C43.42 11.58 43.5 11.56 43.31 11.31C42.9 10.79 40.9 10.01 39.22 9.7C37.92 9.47 38.02 9.51 37.57 9.09C37.01 8.56 36.34 8.05 36.02 7.88C35.94 7.85 35.78 7.76 35.66 7.68C35.09 7.34 34.21 7.06 33.07 6.88C32.64 6.81 31.62 6.88 31 7.01C29.58 7.31 28.33 8.07 27.25 9.25C26.73 9.84 26.1 10.85 25.69 11.74C25.53 12.08 24.84 13.43 24.71 13.66C24.58 13.9 24.46 14.09 24.06 14.7C23.45 15.67 22.11 16.92 20.66 17.89C20.52 17.99 20.23 18.2 19.99 18.37C19.76 18.55 19.39 18.81 19.18 18.97C18.96 19.12 18.66 19.33 18.49 19.44C17.97 19.83 17.17 20.35 17.01 20.45C16.92 20.5 16.75 20.6 16.64 20.68C16.36 20.86 16.11 20.95 15.97 20.93C15.54 20.85 14.87 20.52 14.26 20.18C13.72 19.89 12.65 18.99 12.37 18.61C12.33 18.54 12.19 18.38 12.07 18.24C11.87 18 11.23 17.08 10.95 16.62C10.89 16.53 10.81 16.38 10.76 16.31C10.72 16.24 10.64 16.09 10.59 15.98C10.52 15.88 10.44 15.7 10.39 15.6C10.34 15.51 10.21 15.25 10.11 15.03C10.01 14.82 9.85 14.45 9.75 14.22C9.64 14 9.52 13.74 9.48 13.65C9.41 13.44 9.34 13.31 9.19 12.99C9.12 12.86 9.01 12.62 8.94 12.49C8.87 12.35 8.77 12.14 8.72 12.05C8.67 11.95 8.58 11.79 8.53 11.67C8.34 11.28 8.16 10.98 7.55 10.07C6.37 8.32 4.23 6.45 2.71 5.83C1.99 5.53 1.6 5.47 1.49 5.61ZM34.38 9.65C34.68 9.93 34.44 10.37 34.03 10.31C33.67 10.27 33.58 9.69 33.92 9.55C34.04 9.49 34.27 9.53 34.38 9.65ZM33.08 10.51C33.08 10.76 33.15 10.89 33.44 11.19C33.53 11.29 33.6 11.37 33.58 11.37C33.5 11.37 33.25 11.19 33.17 11.07C33.03 10.87 32.92 10.39 33 10.31C33.06 10.26 33.08 10.3 33.08 10.51ZM39.87 11.05C39.94 11.13 39.53 11.23 39.33 11.19C39.22 11.16 39.13 11.17 39.07 11.2C38.96 11.24 38.24 11.31 38.28 11.26C38.33 11.22 38.75 11.13 38.97 11.12C39.11 11.12 39.28 11.08 39.37 11.05C39.49 11 39.81 11 39.87 11.05ZM28.46 16.76C29.2 16.91 29.64 17.22 29.89 17.75C30.1 18.21 30 18.83 29.61 19.41C29.24 19.94 28.2 20.89 27.57 21.28C26.84 21.72 25.29 22.39 24.22 22.71C23.95 22.79 23.58 22.92 23.41 22.97C22.8 23.18 20.74 23.74 19.62 24.03C18.99 24.19 18.34 24.35 18.16 24.4C17.84 24.48 16.12 24.91 15.33 25.09C14.65 25.25 14.68 25.15 15.78 23.65C16.47 22.73 18.51 20.61 19.36 19.94C20.78 18.82 21.36 18.48 23.16 17.68C23.8 17.39 25.57 16.85 25.87 16.85C25.98 16.85 26.29 16.8 26.55 16.74C26.8 16.68 28.18 16.71 28.46 16.76ZM30.39 20.3C30.43 20.42 30.52 20.59 30.57 20.69C31.69 23.04 33.4 24.66 35.51 25.37C36.09 25.58 36.62 25.7 37.12 25.76C37.73 25.81 37.83 25.88 37.75 26.18C37.73 26.27 37.72 26.4 37.72 26.48C37.72 26.55 37.67 26.82 37.63 27.08C37.33 28.51 36.84 29.86 36.16 31.02C36.06 31.19 35.92 31.44 35.84 31.57C35.65 31.93 35.15 32.61 34.63 33.24C32.64 35.63 29.63 37.34 26.6 37.8C26.44 37.82 26.22 37.86 26.11 37.87C25.84 37.93 23.63 37.93 23.37 37.87C23.26 37.86 23.03 37.82 22.89 37.8C21.07 37.52 19.22 36.75 18.01 35.76C17.65 35.46 16.96 34.75 16.75 34.47C16.28 33.78 16.1 33.03 16.29 32.46C16.49 31.83 16.8 31.57 17.92 31.06C19.13 30.5 19.38 30.38 20.14 30.01C21.43 29.38 23.23 28.37 23.87 27.93C23.95 27.87 24.2 27.71 24.43 27.57C26.3 26.35 27.97 24.65 28.91 22.99C29.38 22.15 29.62 21.63 29.92 20.71C30.16 19.98 30.2 19.93 30.39 20.3Z"},
			VA: [{"d":"M19.44 10.153l-2.936 11.586a.215.215 0 00.214.261h5.87a.215.215 0 00.214-.261l-2.95-11.586a.214.214 0 00-.412 0zM3.28 12.778l-2.275 8.96A.214.214 0 001.22 22h4.532a.212.212 0 00.214-.165.214.214 0 000-.097l-2.276-8.96a.214.214 0 00-.41 0z","fill":"#00E5E5"},{"d":"M7.29 5.359L3.148 21.738a.215.215 0 00.203.261h8.29a.214.214 0 00.215-.261L7.7 5.358a.214.214 0 00-.41 0z","fill":"#006EFF"},{"d":"M14.44.15a.214.214 0 00-.41 0L8.366 21.739a.214.214 0 00.214.261H19.9a.216.216 0 00.171-.078.214.214 0 00.044-.183L14.439.15z","fill":"#006EFF"},{"d":"M10.278 7.741L6.685 21.736a.214.214 0 00.214.264h7.17a.215.215 0 00.214-.264L10.688 7.741a.214.214 0 00-.41 0z","fill":"#00E5E5"}],
			GO: "M22 24h-20v-24h20z m-5-19.2h-10v14.4h10z",
			MM: "M11.43 3.92a0.86 0.86 0 1 0-1.718 0v14.236a1.999 1.999 0 0 1-3.997 0v-9.134a0.86 0.86 0 1 0-1.718 0v3.87a1.999 1.999 0 0 1-3.997 0v-1.402a0.57 0.57 0 0 1 1.139 0v1.404a0.86 0.86 0 0 0 1.719 0v-3.872a1.999 1.999 0 0 1 3.997 0v9.134a0.86 0.86 0 0 0 1.719 0v-14.236a1.998 1.998 0 1 1 3.996 0v11.788a0.57 0.57 0 1 1-1.139 0z m10.572 3.105a2 2 0 0 0-1.999 1.997v7.63a0.86 0.86 0 0 1-1.718 0v-12.729a1.999 1.999 0 0 0-3.997 0v16.16a0.86 0.86 0 0 1-1.719 0v-2.003a0.57 0.57 0 1 0-1.138 0v2a1.998 1.998 0 0 0 3.996 0v-16.16a0.86 0.86 0 0 1 1.719 0v12.73a1.999 1.999 0 0 0 3.996 0v-7.627a0.86 0.86 0 1 1 1.72 0v6.686a0.57 0.57 0 0 0 1.138 0v-6.687a2 2 0 0 0-1.998-1.997",
			DS: "M23.748 4.651c-0.254-0.124-0.364 0.113-0.512 0.233-0.051 0.04-0.094 0.09-0.137 0.137-0.372 0.397-0.806 0.657-1.373 0.626-0.829-0.046-1.537 0.214-2.163 0.848-0.133-0.782-0.575-1.248-1.247-1.548-0.352-0.155-0.708-0.311-0.955-0.65-0.172-0.24-0.219-0.509-0.305-0.774-0.055-0.16-0.11-0.323-0.293-0.35-0.2-0.031-0.278 0.136-0.356 0.276-0.313 0.572-0.434 1.202-0.422 1.84 0.027 1.436 0.633 2.58 1.838 3.393 0.137 0.094 0.172 0.187 0.129 0.323-0.082 0.28-0.18 0.553-0.266 0.833-0.055 0.179-0.137 0.218-0.328 0.14a5.5 5.5 0 0 1-1.737-1.179c-0.857-0.828-1.631-1.743-2.597-2.46a12 12 0 0 0-0.689-0.47c-0.985-0.957 0.13-1.743 0.387-1.836 0.27-0.098 0.094-0.433-0.778-0.428-0.872 0.003-1.67 0.295-2.687 0.685a3 3 0 0 1-0.465 0.136 9.6 9.6 0 0 0-2.883-0.101c-1.885 0.21-3.39 1.1-4.497 2.622-1.33 1.829-1.643 3.907-1.26 6.073 0.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-0.085 3.132-0.284 4.994-1.86 0.47 0.234 0.962 0.328 1.78 0.398 0.629 0.058 1.235-0.031 1.705-0.129 0.735-0.155 0.684-0.836 0.418-0.961-2.155-1.004-1.682-0.595-2.112-0.926 1.095-1.295 2.768-3.598 3.284-6.733 0.05-0.346 0.115-0.834 0.108-1.114-0.004-0.171 0.035-0.238 0.23-0.257a4.2 4.2 0 0 0 1.545-0.475c1.397-0.763 1.96-2.016 2.093-3.517 0.02-0.23-0.004-0.467-0.247-0.588m-12.168 13.517c-2.088-1.642-3.101-2.183-3.52-2.16-0.39 0.024-0.32 0.472-0.234 0.763 0.09 0.288 0.207 0.487 0.371 0.74 0.114 0.167 0.192 0.416-0.113 0.603-0.673 0.416-1.842-0.14-1.897-0.168-1.361-0.801-2.5-1.86-3.301-3.306-0.775-1.393-1.225-2.888-1.299-4.482-0.02-0.385 0.094-0.522 0.477-0.592a4.7 4.7 0 0 1 1.53-0.038c2.131 0.311 3.946 1.264 5.467 2.774 0.868 0.86 1.525 1.887 2.202 2.89 0.72 1.066 1.494 2.082 2.48 2.915 0.348 0.291 0.626 0.513 0.892 0.677-0.802 0.09-2.14 0.109-3.055-0.615z m1.001-6.44a0.306 0.306 0 0 1 0.415-0.287 0.3 0.3 0 0 1 0.113 0.074 0.3 0.3 0 0 1 0.086 0.214c0 0.17-0.136 0.307-0.308 0.307a0.303 0.303 0 0 1-0.306-0.307m3.11 1.596c-0.2 0.081-0.4 0.151-0.591 0.16a1.25 1.25 0 0 1-0.798-0.254c-0.274-0.23-0.47-0.358-0.551-0.758a1.7 1.7 0 0 1 0.015-0.588c0.07-0.327-0.007-0.537-0.238-0.727-0.188-0.156-0.426-0.199-0.689-0.199a0.6 0.6 0 0 1-0.254-0.078 0.253 0.253 0 0 1-0.114-0.358 1 1 0 0 1 0.192-0.21c0.356-0.202 0.767-0.136 1.146 0.016 0.352 0.144 0.618 0.408 1.001 0.782 0.392 0.451 0.462 0.576 0.685 0.915 0.176 0.264 0.336 0.536 0.446 0.848 0.066 0.194-0.02 0.353-0.25 0.45",
			OR: "M16.778 1.844v1.919q-0.569-0.026-1.138-0.032-0.708-0.008-1.415 0.037c-1.93 0.126-4.023 0.728-6.149 2.237-2.911 2.066-2.731 1.95-4.14 2.75-0.396 0.223-1.342 0.574-2.185 0.798-0.841 0.225-1.753 0.333-1.751 0.333v4.229s0.768 0.108 1.61 0.333c0.842 0.224 1.789 0.575 2.185 0.799 1.41 0.798 1.228 0.683 4.14 2.75 2.126 1.509 4.22 2.11 6.148 2.236 0.88 0.058 1.716 0.041 2.555 0.005v1.918l7.222-4.168-7.222-4.17v2.176c-0.86 0.038-1.611 0.065-2.278 0.021-1.364-0.09-2.417-0.357-3.979-1.465-2.244-1.593-2.866-2.027-3.68-2.508 0.889-0.518 1.449-0.906 3.822-2.59 1.56-1.109 2.614-1.377 3.978-1.466 0.667-0.044 1.418-0.017 2.278 0.02v2.176l7.221-4.168z",
			CX: {"fillRule":"evenodd","d":"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"},
			TR: {"fillRule":"evenodd","d":"M24 20.541H3.428v-3.426H0V3.4h24V20.54zM3.428 17.115h17.144V6.827H3.428v10.288zm8.573-5.196l-2.425 2.424-2.424-2.424 2.424-2.424 2.425 2.424zm6.857-.001l-2.424 2.423-2.425-2.423 2.425-2.425 2.424 2.425z"},
			QD: [{"d":"M23.376 14.458v-4.056c0-2.304-1.003-4.154-2.748-5.075L11.612.574l-.046.086-.045.086c1.68.886 2.644 2.673 2.644 4.902v4.056a7.928 7.928 0 01-.014.454l-.005.061c-.005.081-.01.164-.018.245a4.897 4.897 0 01-.011.1l-.01.076c-.008.068-.015.135-.025.203l-.018.113-.01.058a9.99 9.99 0 01-.098.513l-.007.03a7.209 7.209 0 01-.074.294l-.024.086c-.027.099-.056.197-.087.296l-.027.085a9.592 9.592 0 01-.111.323l-.033.085-.018.046c-.032.082-.064.166-.098.248-.019.048-.04.096-.061.145l-.007.017a6 6 0 01-.084.187c-.024.056-.05.11-.077.165-.03.061-.058.122-.089.182a9.423 9.423 0 01-.176.332c-.03.056-.062.111-.094.167-.031.053-.062.108-.095.16-.033.055-.066.11-.101.164-.033.053-.065.104-.1.155-.034.055-.07.107-.111.169l-.099.144a15.193 15.193 0 01-.34.457c-.04.05-.08.102-.121.151l-.107.128-.007.008a6.987 6.987 0 01-.262.298l-.149.16-.116.12a9.562 9.562 0 01-.204.198l-.03.03-.072.069a9.05 9.05 0 01-.263.235l-.025.022-.029.026-.042.035a11.7 11.7 0 01-.22.18l-.07.055-.018.013a8.904 8.904 0 01-.194.146c-.029.02-.057.042-.086.063a7.7 7.7 0 01-.22.152l-.057.04a8.865 8.865 0 01-.293.185l-.062.037a10.424 10.424 0 01-.307.173l-.037.02-.196.103-.108.052-.012.006a6.196 6.196 0 01-.315.143c-.065.028-.13.054-.196.08l-.035.014-.086.034c-.07.026-.143.05-.215.075l-.039.014-.064.023a8.056 8.056 0 01-.323.097l-.63.173a7.285 7.285 0 01-.33.08l-.07.015c-.053.012-.104.023-.157.032l-.065.011-.085.015a2.332 2.332 0 01-.194.027l-.085.01a4.715 4.715 0 01-.16.018l-.034.003a4.861 4.861 0 01-.246.016h-.033a2.714 2.714 0 01-.155.005h-.106a3.384 3.384 0 01-.225-.007H4.86l-.15-.012-.066-.006a5.586 5.586 0 01-.187-.02l-.04-.005a5.14 5.14 0 01-.219-.035l-.054-.01a6.943 6.943 0 01-.347-.082l-.03-.008-.038-.01a5.034 5.034 0 01-.269-.086l-.063-.023a4.216 4.216 0 01-.188-.073l-.071-.031-.016-.007a4.959 4.959 0 01-.16-.074l-.026-.013a.164.164 0 00-.014-.007l-.671-.351.486.486h.016l8.995 4.742.093.048.03.014.02.01c.056.026.111.052.169.076l.016.008.073.032.195.076.022.008a.718.718 0 01.03.012l.014.004a4.693 4.693 0 00.323.1l.027.007c.073.02.147.038.22.055l.018.004.027.006.066.013.088.016c.075.014.15.026.226.038l.042.004c.064.009.128.016.193.022l.126.012.06.003.05.002.098.005c.046.002.094.002.14.003h.12c.05 0 .1-.002.161-.005h.033l.07-.004a6.17 6.17 0 00.184-.014l.033-.003a.753.753 0 00.058-.005l.108-.012.081-.01.08-.01.129-.021.082-.014.071-.012c.054-.01.107-.021.16-.033l.066-.013.059-.013c.096-.022.192-.046.287-.073l.63-.172a7.354 7.354 0 00.397-.122l.04-.015c.075-.025.149-.051.222-.078.032-.011.062-.024.093-.037l.03-.012c.067-.027.135-.054.2-.082l.128-.056.195-.09.021-.01.102-.05c.068-.034.135-.069.202-.105l.037-.02.073-.038c.08-.044.16-.092.24-.139l.026-.015a8.086 8.086 0 00.322-.2l.065-.045 1.98.902a1.748 1.748 0 002.472-1.59v-7.33l.004.004z","fill":"#2ADB5C"},{"d":"M11.617.576a3.904 3.904 0 00-.093-.047c-.016-.009-.033-.016-.05-.024a5.854 5.854 0 00-.166-.077l-.09-.04a4.094 4.094 0 00-.194-.074c-.017-.006-.035-.015-.053-.02l-.013-.005a5.18 5.18 0 00-.277-.088l-.07-.019a4.034 4.034 0 00-.219-.053c-.015-.003-.03-.008-.044-.012L10.253.1l-.057-.011a5.177 5.177 0 00-.225-.036L9.928.047a5.972 5.972 0 00-.191-.022L9.669.02a1.33 1.33 0 00-.058-.005L9.515.009a4.058 4.058 0 00-.111-.005C9.354 0 9.304 0 9.254 0h-.109c-.052 0-.106.004-.16.004L8.884.01A5.32 5.32 0 008.7.022l-.083.006h-.008c-.05.005-.1.013-.15.019l-.12.014c-.056.008-.112.018-.169.028-.037.006-.074.011-.11.018a7.054 7.054 0 00-.572.133l-.63.172c-.111.031-.22.064-.33.1-.037.011-.072.025-.108.037a12.91 12.91 0 00-.345.126c-.067.027-.133.054-.2.083l-.128.055a11.916 11.916 0 00-.318.15 7.376 7.376 0 00-.311.163c-.082.045-.16.092-.24.14a9.424 9.424 0 00-.35.218l-.016.01-.06.04a9.242 9.242 0 00-.51.37 12.54 12.54 0 00-.315.254l-.043.034-.01.007-.045.041c-.09.078-.18.158-.268.24l-.106.101c-.07.067-.139.135-.207.204l-.056.054-.063.067-.153.164-.12.133-.148.17c-.024.03-.049.057-.073.086l-.043.053a5.96 5.96 0 00-.123.155l-.118.151c-.04.053-.08.106-.118.16l-.075.101-.038.056-.107.155-.11.164a9.91 9.91 0 00-.168.265c-.012.02-.023.043-.037.063a12.43 12.43 0 00-.192.335l-.09.168c-.019.034-.04.07-.057.105-.011.022-.02.043-.032.065l-.092.188-.08.167a19.15 19.15 0 00-.083.192c-.017.038-.035.076-.05.115-.008.016-.014.034-.021.051-.035.083-.067.167-.1.253l-.051.134c-.04.11-.077.22-.113.33l-.02.057c0 .002 0 .005-.002.007l-.008.026c-.032.1-.06.2-.09.301l-.023.089c-.027.1-.052.2-.075.301l-.007.03a7.63 7.63 0 00-.057.267l-.008.048c-.015.074-.026.148-.038.223L.082 8.4c-.011.078-.02.156-.029.234-.006.051-.013.103-.017.154a6.57 6.57 0 00-.02.26c-.003.044-.007.086-.009.13-.004.128-.007.257-.007.386v4.056c0 1.478.42 2.741 1.138 3.692A4.75 4.75 0 002.73 18.67l9.015 4.753c-1.656-.874-2.728-2.685-2.73-5.051v-4.056c0-.13.004-.26.01-.39.002-.043.006-.085.01-.128.005-.088.01-.174.019-.261l.017-.155c.01-.077.018-.155.029-.234l.026-.164c.013-.074.025-.15.039-.223.02-.105.04-.21.064-.313l.008-.031c.023-.1.048-.201.075-.301l.023-.088c.028-.1.058-.202.09-.302l.008-.025.021-.063c.036-.11.073-.22.113-.33l.052-.134c.031-.085.065-.169.1-.253.022-.056.047-.111.07-.166a13.856 13.856 0 01.164-.358c.03-.063.06-.126.092-.188l.088-.172a9.22 9.22 0 01.187-.338l.096-.164c.034-.057.069-.112.104-.168l.1-.159a10.49 10.49 0 01.567-.786l.123-.155.116-.139c.05-.057.098-.115.148-.171a14.092 14.092 0 01.272-.297 9.706 9.706 0 01.432-.425c.088-.083.177-.163.268-.241l.054-.048a10.08 10.08 0 01.553-.435l.092-.068c.075-.053.15-.105.226-.156.019-.013.038-.028.06-.04a9.18 9.18 0 01.362-.227c.08-.047.16-.094.241-.139l.11-.058a7.643 7.643 0 01.521-.256l.126-.056a7.509 7.509 0 01.546-.208l.107-.037c.11-.036.22-.069.33-.1l.63-.172c.095-.026.191-.05.287-.072l.097-.02c.062-.014.125-.029.187-.04l.114-.018c.055-.01.11-.02.166-.028.04-.006.08-.01.12-.014.053-.007.105-.014.157-.019l.083-.006c.061-.005.123-.01.184-.013.034-.003.067-.003.101-.004l.16-.006h.11a3.187 3.187 0 01.261.008l.153.01.067.007c.064.006.128.013.192.022l.043.005a5.232 5.232 0 01.281.047l.141.03c.073.016.146.035.218.053l.07.019c.094.026.187.055.278.087l.067.025a4.326 4.326 0 01.449.19l.143.072L11.617.576z"}],
			WB: {"fillRule":"evenodd","paths":["M18.777 1.647c.28-.02.536.114.972.51 1.018.926 2.437 2.828 3.318 4.452l.34.631.482.24.11.06v3.638a5.206 5.206 0 00-5.32-1.23c-.491.166-1.021.471-2.08 1.082l-6.09 3.516c-1.057.61-1.586.916-1.975 1.259a5.208 5.208 0 00-1.493 5.572c.165.49.471 1.02 1.082 2.08l.315.543h-3.26c-.685 0-1.34-.135-1.939-.377-.169-.956-.009-1.789.469-2.335.158-.18.164-.189.13-.493a11.846 11.846 0 01-.057-1.711l.02-.444-.667-1.18C2.1 15.622 1.445 14.078 1.192 12.9c-.133-.647-.125-.934.04-1.146.1-.128.427-.261.822-.334.994-.175 3.162-.017 5.575.41l.25.043.551-.487c.915-.81 1.522-1.264 2.641-1.962 1.167-.73 2.484-1.331 3.967-1.807l.476-.152.261-.688c.937-2.471 1.896-4.293 2.58-4.9.235-.21.25-.22.422-.23z","M12.139 18.2a1.203 1.203 0 011.642.44l1.296 2.243a1.204 1.204 0 01-2.083 1.203l-1.296-2.243a1.203 1.203 0 01.44-1.644zM18.629 14.452a1.203 1.203 0 011.642.44l1.295 2.244a1.203 1.203 0 11-2.083 1.203l-1.295-2.243a1.203 1.203 0 01.44-1.644z"]},
			CL: {"fillRule":"evenodd","d":"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"},
			GM: {"fillRule":"evenodd","d":"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"},
			OK: {"viewBox":"10 8 48 48","paths":[{"d":"M19 16v32M19 33l17-17M19 33l19 15","fill":"none","stroke":"currentColor","strokeWidth":5.5,"strokeLinecap":"round","strokeLinejoin":"round"},{"d":"M52 17a5 5 0 1 1-10 0 5 5 0 0 1 10 0z","fill":"#FF6A3D"}]}
		};

		function renderMultiColor(paths) {
			return react_jsx_runtime.jsx("svg", {
				className: "ocg-brand-icon", viewBox: "0 0 24 24", width: 12, height: 12,
				"aria-hidden": true, focusable: "false",
				children: paths.map((p, i) => react_jsx_runtime.jsx("path", { d: p.d, fill: p.fill || "currentColor" }, i))
			});
		}

		function ProviderIcon({ name, fallback }) {
			const spec = providerIconPaths[name];
			// Multi-color marks (e.g. Volcengine's official volcano, Qoder's two-tone ribbon) carry their own fills.
			if (Array.isArray(spec)) return renderMultiColor(spec);
			if (spec && typeof spec === "object") {
				const items = Array.isArray(spec.paths) ? spec.paths : [spec.d];
				return react_jsx_runtime.jsx("svg", {
					className: "ocg-brand-icon", viewBox: spec.viewBox || "0 0 24 24", width: 12, height: 12,
					fill: "currentColor", fillRule: spec.fillRule, "aria-hidden": true, focusable: "false",
					children: items.map((item, i) => typeof item === "string"
						? react_jsx_runtime.jsx("path", { d: item }, i)
						: react_jsx_runtime.jsx("path", {
							d: item.d,
							fill: item.fill ?? "currentColor",
							...(item.stroke ? { stroke: item.stroke, strokeWidth: item.strokeWidth, strokeLinecap: item.strokeLinecap, strokeLinejoin: item.strokeLinejoin } : {})
						}, i))
				});
			}
			return spec ? react_jsx_runtime.jsx("svg", {
				className: "ocg-brand-icon", viewBox: "0 0 24 24", width: 12, height: 12,
				fill: "currentColor", "aria-hidden": true, focusable: "false",
				children: react_jsx_runtime.jsx("path", { d: spec })
			}) : fallback;
		}

		function providerAppearance(id, name) {
			const providers = [
				{ match: /^magpie$/i, mark: "MA", color: "#1e293b", border: "#334155", railColor: "light-dark(#1e293b,#e2e8f0)", name: "Magpie" },
				{ match: /^openkodo$/i, mark: "OK", color: "#111417", border: "#2a3038", fg: "#F4F1EA", railColor: "light-dark(#111417,#F4F1EA)", name: "OpenKodo" },
				{ match: /^(volcengine|火山|Ark)/i, mark: "VA", color: "transparent", railColor: "light-dark(#006EFF,#7ab5ff)", name: "火山方舟" },
				{ match: /^(opencode(?:-go)?|OpenCode GO)$/i, mark: "GO", color: "#1d222c", border: "#333a48", name: "OpenCode GO" },
				{ match: /^minimax(?:-|$)/i, mark: "MM", color: "#e73562", railColor: "light-dark(#e73562,#ff7d95)", name: "MiniMax" },
				{ match: /^deepseek(?:-|$)/i, mark: "DS", color: "#4d6bfe", railColor: "light-dark(#4d6bfe,#93aaff)", name: "DeepSeek" },
				{ match: /^openrouter$/i, mark: "OR", color: "#1d222c", border: "#333a48", name: "OpenRouter" },
				{ match: /^trae(?:-|\s|$)/i, mark: "TR", color: "#14191f", border: "#2a323d", fg: "#32F08C", railColor: "light-dark(#059669,#32F08C)", name: "Trae CN" },
				{ match: /^qoder(?:-|\s|$)/i, mark: "QD", color: "transparent", fg: "var(--ocg-text)", railColor: "var(--ocg-text)", name: "Qoder CN" },
				{ match: /^(workbuddy|codebuddy)(?:-|\s|$)/i, mark: "WB", color: "linear-gradient(180deg,#0ec8a9,#01c886)", railColor: "light-dark(#05a87a,#0ec8a9)", name: "WorkBuddy" },
				{ match: /^(?:my[- ]?)?codex$|^openai(?:-|$)/i, mark: "CX", color: "#18181b", border: "#333a48", railColor: "light-dark(#18181b,#f4f4f5)", name: "Codex" },
				{ match: /^(claude|anthropic)(?:-|\s|$)/i, mark: "CL", color: "#d97757", railColor: "light-dark(#d97757,#f0a184)", name: "Claude" },
				{ match: /^(gemini|google)(?:-|\s|$)/i, mark: "GM", color: "#3186ff", railColor: "light-dark(#3186ff,#7ab5ff)", name: "Gemini" }
			];
			return providers.find((provider) => provider.match.test(id || "") || provider.match.test(name || ""))
				|| { mark: (name || id || "").replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase() || "AI", color: "#6e7787", name: name || id };
		}

		function formatRailBalance(item) {
			return new Intl.NumberFormat("en-US", {
				style: "currency", currency: item.currency, currencyDisplay: "narrowSymbol",
				notation: "compact", minimumFractionDigits: 2, maximumFractionDigits: 2
			}).format(item.amount);
		}

		function validPayload(data) {
			if (data?.kind === "magpie") {
				const account = data.current;
				return account && typeof account.id === "string" && typeof account.name === "string" && typeof account.balance === "string"
					&& typeof account.failed === "boolean" && Array.isArray(account.windows) && account.windows.every((win) =>
						win && typeof win.label === "string" && typeof win.detail === "string" && (win.percent === null || validWindow(win)));
			}
			return data && (data.kind === "unavailable" || data.kind === "credits" && data.credits && Number.isFinite(data.credits.remaining) && Number.isFinite(data.credits.total) && data.credits.remaining >= 0 && data.credits.total > 0 || (data.kind === "balance"
				? Array.isArray(data.balances) && data.balances.length > 0 && data.balances.every((item) =>
					typeof item.amount === "number" && Number.isFinite(item.amount) && /^[A-Z]{3}$/.test(item.currency))
				: WINDOWS.some((w) => validWindow(data.usage && data.usage[w.key]))));
		}

		/** Follow the retained main session, then its accepted model selection. */
		function createSelectionStore() {
			let value;
			const listeners = new Set();
			const publish = (next) => {
				if (JSON.stringify(next) === JSON.stringify(value)) return;
				value = next;
				listeners.forEach((listener) => listener());
			};
			return {
				getSnapshot: () => value,
				subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
				connect(ctx) {
					let sessionId, directory, unsubscribeDirectory;
					const updateSelection = () => {
						const state = directory?.store.getSnapshot();
						const current = state?.current;
						publish(current ? {
							sessionId, provider: current.provider, model: current.model,
							name: state.groups?.find((group) => group.id === current.provider)?.name || current.provider
						} : null);
					};
					const updateSession = () => {
						const row = Object.values(ctx.sessions.list.getSnapshot().byId).find((item) => (item.retainedBy?.mainView ?? 0) > 0);
						if (row?.id === sessionId && directory) return;
						unsubscribeDirectory?.();
						unsubscribeDirectory = undefined;
						sessionId = row?.id;
						directory = undefined;
						try {
							if (sessionId) {
								directory = ctx.modelDirectories.directoryFor(sessionId);
								unsubscribeDirectory = directory.store.subscribe(updateSelection);
								Promise.resolve(directory.load()).catch(() => {});
							}
						} catch { /* Session scope may be closing during navigation. */ }
						updateSelection();
					};
					const unsubscribe = ctx.sessions.list.subscribe(updateSession);
					updateSession();
					return () => { unsubscribe(); unsubscribeDirectory?.(); publish(undefined); };
				}
			};
		}

		// ── widget component ──
		/**
		 * @param {{ wide?: boolean, t?: Function }} props - owner share from the
		 * sidebar (`sidebar.footer.action` is rendered with `{ wide }`) plus the
		 * locale translate seat declared by this registration.
		 */
		function useQuotaState(selection, t) {
			const [data, setData] = react.useState(null);
			const [error, setError] = react.useState(null);
			const [stamp, setStamp] = react.useState(0);
			const [refreshing, setRefreshing] = react.useState(true);
			const [updatedAt, setUpdatedAt] = react.useState(null);
			const tRef = react.useRef(t);
			tRef.current = t;

			react.useEffect(() => {
				if (selection === null) { setRefreshing(false); return; }
				let alive = true;
				let pending = false;
				const controller = new AbortController();
				const load = async () => {
					if (pending) return;
					pending = true;
					setRefreshing(true);
					try {
					// The session id lets the host resolve the account that really
					// served this session (a routing group rotates accounts).
					const query = selection ? "?" + new URLSearchParams({
						provider: selection.provider, model: selection.model,
						...(selection.sessionId ? { session: selection.sessionId } : {})
					}) : "";
						const res = await fetch("/opencode-go/usage" + query, { cache: "no-store", credentials: "same-origin", signal: controller.signal });
						const json = await res.json().catch(() => null);
						if (!alive) return;
						if (!res.ok || json === null || json.error) {
							setError(String((json && json.error) || "HTTP " + res.status));
						} else if (!validPayload(json)) {
							setError(tRef.current("widget.invalid"));
						} else {
							setData(json);
							setError(null);
							setUpdatedAt(Date.now());
						}
					} catch (e) {
						if (alive) setError(String((e && e.message) || e));
					} finally {
						pending = false;
						if (alive) setRefreshing(false);
					}
				};
				load();
				const timer = window.setInterval(load, 60000);
				return () => { alive = false; controller.abort(); window.clearInterval(timer); };
			}, [stamp, selection?.provider, selection?.model, selection?.sessionId]);

			// Keep the countdowns and time markers current between network polls.
			const [, setTick] = react.useState(0);
			react.useEffect(() => {
				const timer = window.setInterval(() => setTick((n) => n + 1), 30000);
				return () => window.clearInterval(timer);
			}, []);

			return { data, error, refreshing, updatedAt, refresh: () => setStamp((n) => n + 1) };
		}

		function deriveQuotaView({ data, error, refreshing, updatedAt, refresh }, selection, t) {
			const primaryWindow = ["monthly", "rolling", "weekly"].map((key) => WINDOWS.find((w) => w.key === key)).find((w) => validWindow(data?.usage?.[w.key]));
			const primary = primaryWindow ? data.usage[primaryWindow.key] : null;
			const pct = validWindow(primary) ? primary.percent : null;
			const balances = data?.kind === "balance" ? data.balances : null;
			const credits = data?.kind === "credits" ? data.credits : null;
			const magpie = data?.kind === "magpie" ? data : null;
			const magpieAccount = magpie?.current ?? null;
			const magpieParts = magpieAccount ? magpieUpstreamParts(t, magpieAccount) : null;
			const hasMagpieUpstream = Boolean(magpieParts && (magpieParts.providerName || magpieParts.providerId));
			const magpieRawPrimary = magpieAccount && !magpieAccount.failed && !magpieAccount.balance && magpieAccount.windows.length > 0
				? magpieAccount.windows[magpiePrimaryIndex(magpieAccount.windows)]
				: null;
			const magpiePrimary = validWindow(magpieRawPrimary) ? magpieWindowRemaining(magpieRawPrimary) : null;
			const providerId = data?.provider?.id || selection?.provider || (selection === undefined && !data?.provider ? "opencode-go" : "");
			const rawBrand = data?.provider?.name || selection?.name || (selection === null ? t("widget.provider") : t("widget.brand"));
			const appearance = selection === null ? { mark: "AI", color: "#6e7787", name: rawBrand }
				: hasMagpieUpstream ? providerAppearance(magpieParts.providerId, magpieParts.rawHead || magpieParts.providerName)
				: providerAppearance(data?.provider?.brand || providerId, rawBrand);
			const brand = hasMagpieUpstream ? (magpieParts.providerName || appearance.name) : (rawBrand === providerId ? appearance.name : rawBrand);
			const mark = appearance.mark;
			const icon = appearance.match ? mark : null;
			const isGo = !magpie && icon === "GO";
			const unavailable = selection === null ? "no-selection" : data?.kind === "unavailable" ? data.reason : null;
			const accountName = hasMagpieUpstream ? magpieParts.accountLabel : (data && data.account && typeof data.account.name === "string" ? data.account.name.trim() : "");
			const chip = accountName || (magpie ? "" : icon === "MM" ? selection?.model || "" : providerId === "deepseek-account" ? t("widget.account.kind") : ["DS", "OR"].includes(icon) ? "API" : "");
			const brandStyle = {
				"--ocg-brand-color": appearance.color,
				"--ocg-brand-border": appearance.border || "transparent",
				"--ocg-brand-fg": appearance.fg || "#fff",
				"--ocg-brand-rail-color": appearance.railColor || (icon ? "var(--ocg-text)" : "var(--ocg-muted)")
			};
			const source = data && typeof data.source === "string" ? data.source : null;
			const fallback = data && data.fallback && typeof data.fallback === "object" ? data.fallback : null;

			const railPercent = magpiePrimary ? magpiePrimary.percent : null;
			const magpieFailed = Boolean(magpieAccount?.failed);
			const magpieNegative = Boolean(magpieAccount && isNegativeBalance(magpieAccount.balance));
			const magpieFullName = magpieParts?.fullName || brand;
			const gatewayName = data?.provider?.name || "Magpie";
			const value = error && data === null ? "!" : unavailable ? "-" : magpie ? (magpieFailed ? "!" : railPercent === null ? (magpieAccount?.balance || "…") : railPercent + "%") : balances ? formatRailBalance(balances[0]) : credits ? formatCredits(credits.remaining) : pct === null ? (error ? "!" : "…") : pct + "%";
			const title = isGo ? railTitle(t, error, pct, accountName, source, fallback)
				: magpie ? magpieFullName + ": " + (error || (magpieFailed ? t("widget.error") : magpiePrimary ? windowPercent(magpiePrimary, t) : magpieAccount?.balance || t("loading"))) + " · " + gatewayName
				: brand + ": " + (error || (unavailable ? t("widget." + unavailable) : balances ? balances.map(formatBalance).join(", ") : credits ? t("widget.credits") + " " + formatCredits(credits.remaining) + " / " + formatCredits(credits.total) : pct === null ? t("loading") : windowPercent(primary, t)));
			const valueColor = error || magpieFailed || magpieNegative || balances?.[0].amount < 0 ? "var(--ocg-error)"
				: unavailable ? "var(--ocg-muted)"
				: magpiePrimary && usageLevel(magpiePrimary.percent, magpiePrimary.remaining) !== "normal" ? fillColor(magpiePrimary.percent, magpiePrimary.remaining)
				: primary && usageLevel(pct, primary.remaining) !== "normal" ? fillColor(pct, primary.remaining)
				: undefined;
			const dotColor = valueColor || (value === "…" ? "var(--ocg-muted)" : "var(--ocg-success)");

			const quotaBody = unavailable ? react_jsx_runtime.jsxs("div", {
				className: "ocg-unavailable", role: "status", children: [
					react_jsx_runtime.jsx("span", { className: "ocg-state-icon", children: react_jsx_runtime.jsx(StatusIcon, {
						name: unavailable === "no-selection" ? "message" : unavailable === "missing-credential" ? "shield" : unavailable === "model-unsupported" ? "follow" : unavailable === "sign-in-required" ? "alert" : "info"
					}) }),
					react_jsx_runtime.jsx("span", { className: "ocg-state-title", children: t("widget." + unavailable) })
				]
			})
				: magpie ? react_jsx_runtime.jsx(MagpieQuota, { account: magpieAccount, t }) : balances ? react_jsx_runtime.jsx("div", {
					className: "ocg-balance", "data-multiple": balances.length > 1, children: [
						react_jsx_runtime.jsxs("div", { className: "ocg-label-row", children: [
							react_jsx_runtime.jsx("span", { className: "ocg-monthly-label", children: t("widget.balance") }),
							react_jsx_runtime.jsx("span", { className: "ocg-balance-note", children: t(providerId === "deepseek-account" ? "widget.balance.account" : icon === "OR" ? "widget.balance.openrouter" : "widget.balance.live") })
						] }),
						...balances.map((item, index) => react_jsx_runtime.jsxs("div", {
							className: "ocg-balance-row", children: [
								react_jsx_runtime.jsx("span", { className: "ocg-currency", children: item.currency }),
								react_jsx_runtime.jsx("span", { className: "ocg-balance-value", "data-level": item.amount < 0 ? "error" : "normal", children: formatAmount(item) })
							]
						}, index))
					]
				}) : credits ? react_jsx_runtime.jsx(Credits, { credits, t }) : pct === null ? react_jsx_runtime.jsx(QuotaSkeleton, {}) : react_jsx_runtime.jsxs(react.Fragment, {
					children: [
						react_jsx_runtime.jsx(MonthlyQuota, { win: primary, window: primaryWindow, t }),
						WINDOWS.some((w) => w.key !== primaryWindow.key && validWindow(data.usage[w.key])) ? react_jsx_runtime.jsx("div", {
							className: "ocg-windows",
							children: WINDOWS.filter((w) => w.key !== primaryWindow.key).map((w) => react_jsx_runtime.jsx(QuotaRow, { win: data.usage[w.key], window: w, t }, w.key))
						}) : null
					]
				});
			const errorBlock = react_jsx_runtime.jsxs("div", {
				className: "ocg-error", role: "alert", children: [
					react_jsx_runtime.jsx("span", { className: "ocg-state-icon", children: react_jsx_runtime.jsx(StatusIcon, { name: "alert" }) }),
					react_jsx_runtime.jsxs("div", {
						className: "ocg-state-text", children: [
							react_jsx_runtime.jsxs("div", {
								className: "ocg-error-heading", children: [
									t("widget.error"),
									react_jsx_runtime.jsx("button", { className: "ocg-retry", type: "button", onClick: refresh, disabled: refreshing, children: t("widget.retry") })
								]
							}),
							react_jsx_runtime.jsx("p", { className: "ocg-error-detail", children: error }),
							data === null ? null : react_jsx_runtime.jsx("p", { className: "ocg-error-stale", children: t("widget.staleNote") })
						]
					})
				]
			});
			const card = react_jsx_runtime.jsxs("section", {
				className: "ocg-widget", style: brandStyle, "aria-label": brand, "aria-busy": refreshing,
				children: [
					react_jsx_runtime.jsxs("div", {
						className: "ocg-head", children: [
							react_jsx_runtime.jsxs("div", {
								className: "ocg-headleft", children: [
									react_jsx_runtime.jsx("span", { className: "ocg-brandmark", "aria-hidden": true, children: react_jsx_runtime.jsx(ProviderIcon, { name: icon, fallback: mark }) }),
									react_jsx_runtime.jsx("span", { className: "ocg-name", title: brand, children: brand }),
									chip === "" ? null : react_jsx_runtime.jsx("span", {
										className: accountName ? "ocg-account" : "ocg-chip", title: accountName ? t("widget.account.title", { name: accountName }) : chip, children: chip
									})
								]
							}),
							react_jsx_runtime.jsxs("div", {
								className: "ocg-actions", children: [
									fallback === null ? null : react_jsx_runtime.jsx("span", {
										className: "ocg-fallback", title: fallbackTitle(t, fallback, source), children: t("widget.fallback")
									}),
									react_jsx_runtime.jsx("button", {
										className: "ocg-refresh", type: "button", onClick: refresh, disabled: refreshing,
										title: t("refresh"), "aria-label": t("refresh"), children: react_jsx_runtime.jsx(RefreshIcon, {})
									})
								]
							})
						]
					}),
					error ? react_jsx_runtime.jsxs(react.Fragment, {
						children: [errorBlock, data === null ? null : quotaBody]
					}) : quotaBody,
					unavailable === "no-selection" ? null : react_jsx_runtime.jsxs("div", {
						className: "ocg-footer", children: [
							magpie ? react_jsx_runtime.jsx("span", {
								className: "ocg-source", "data-fallback": magpieAccount?.failed ? "true" : undefined,
								title: t("source.magpie"),
								children: data?.provider?.name || "Magpie"
							}) : source === null ? refreshing ? react_jsx_runtime.jsx("span", { role: "status", children: t("widget.refreshing") }) : react_jsx_runtime.jsxs("span", {
								className: "ocg-follow", children: [react_jsx_runtime.jsx(StatusIcon, { name: "follow" }), t("widget.follow")]
							}) : react_jsx_runtime.jsx("span", {
								className: "ocg-source", "data-fallback": fallback !== null,
								title: fallback ? fallbackTitle(t, fallback, source) : sourceLabel(t, source),
								children: source === "builtin" ? t("widget.source.builtin") : "dsh-opencode-go"
							}),
							data && data.update && data.update.available && data.update.latest ? react_jsx_runtime.jsx("a", {
								className: "ocg-update ocg-footer-meta", href: "https://github.com/gaolin89898/dsh-usage-meter/releases/latest", target: "_blank", rel: "noreferrer",
								title: t("update.title"), "aria-label": t("update.available", { v: data.update.latest }), children: "v" + data.update.latest
							}) : updatedAt === null ? null : react_jsx_runtime.jsx("span", { className: "ocg-footer-meta", children: updatedLabel(updatedAt, t) })
						]
					})
				]
			});
			return { brand, mark, icon, brandStyle, value, title, valueColor, dotColor, card };
		}

		function Widget(props) {
			const t = translateFor(props);
			const state = useQuotaState(props.selection, t);
			const view = deriveQuotaView(state, props.selection, t);

			if (!props.wide) {
				return react_jsx_runtime.jsxs("button", {
					className: "ocg-rail", style: view.brandStyle, type: "button", onClick: state.refresh, disabled: state.refreshing,
					title: view.title,
					"aria-label": view.title + ". " + t("refresh"),
					children: [
						react_jsx_runtime.jsx("span", { className: "ocg-rail-brand", "aria-hidden": true, children: react_jsx_runtime.jsx(ProviderIcon, { name: view.icon, fallback: view.mark }) }),
						react_jsx_runtime.jsx("span", {
							className: "ocg-rail-value", style: {
								color: view.valueColor,
								fontSize: view.value.length > 5 ? Math.max(7, 50 / view.value.length) + "px" : undefined
							}, children: view.value
						})
					]
				});
			}

			return view.card;
		}

		function HeaderWidget(props) {
			const t = translateFor(props);
			const state = useQuotaState(props.selection, t);
			const [open, setOpen] = react.useState(Boolean(props.defaultOpen));
			const [pos, setPos] = react.useState({ top: 44, right: 16 });
			const triggerRef = react.useRef(null);
			const popoverRef = react.useRef(null);
			const view = deriveQuotaView(state, props.selection, t);

			react.useEffect(() => {
				if (!open) return;
				const place = () => {
					const rect = triggerRef.current?.getBoundingClientRect?.();
					if (!rect) return;
					const right = Math.max(12, (window.innerWidth || 0) - rect.right);
					const top = Math.max(12, rect.bottom + 6);
					setPos({ top, right });
				};
				place();
				const onPointerDown = (event) => {
					const target = event?.target;
					if (triggerRef.current?.contains?.(target) || popoverRef.current?.contains?.(target)) return;
					setOpen(false);
				};
				const onKeyDown = (event) => {
					if (event.key !== "Escape") return;
					event.preventDefault();
					setOpen(false);
					triggerRef.current?.focus?.();
				};
				window.addEventListener?.("resize", place);
				document.addEventListener?.("pointerdown", onPointerDown);
				document.addEventListener?.("keydown", onKeyDown);
				return () => {
					window.removeEventListener?.("resize", place);
					document.removeEventListener?.("pointerdown", onPointerDown);
					document.removeEventListener?.("keydown", onKeyDown);
				};
			}, [open]);

			const popoverNode = open ? react_jsx_runtime.jsx("div", {
				ref: popoverRef,
				className: "ocg-popover",
				role: "dialog",
				"aria-label": view.brand,
				style: { top: pos.top + "px", right: pos.right + "px" },
				children: view.card
			}) : null;
			const portal = popoverNode && react_dom && typeof react_dom.createPortal === "function" && typeof document !== "undefined" && document.body
				? react_dom.createPortal(popoverNode, document.body)
				: popoverNode;

			return react_jsx_runtime.jsxs("div", {
				className: "ocg-header-wrap",
				style: { ...view.brandStyle, "--ocg-pill-dot": view.dotColor },
				children: [
					react_jsx_runtime.jsxs("button", {
						ref: triggerRef,
						className: "ocg-pill",
						type: "button",
						"aria-expanded": open,
						"aria-haspopup": "dialog",
						title: view.title,
						"aria-label": view.title,
						onClick: () => setOpen((prev) => !prev),
						children: [
							react_jsx_runtime.jsx("span", { className: "ocg-pill-mark", "aria-hidden": true, children: react_jsx_runtime.jsx(ProviderIcon, { name: view.icon, fallback: view.mark }) }),
							react_jsx_runtime.jsx("span", { className: "ocg-pill-name", children: view.brand }),
							react_jsx_runtime.jsx("span", { className: "ocg-pill-sep", "aria-hidden": true }),
							react_jsx_runtime.jsxs("span", {
								className: "ocg-pill-metric",
								style: view.valueColor ? { color: view.valueColor } : undefined,
								children: [
									react_jsx_runtime.jsx("span", { className: "ocg-pill-dot", "aria-hidden": true }),
									view.value
								]
							}),
							react_jsx_runtime.jsx(ChevronIcon, {})
						]
					}),
					portal
				]
			});
		}

		// ── settings page (Plugins panel → this bundle) ─────────────────────
		//
		// `plugins.bundle.config` is a KEYED slot: @deepseek-ai/dsh-client-ui-plugin-manager
		// asks a bundle for its configuration page by PACKAGE NAME (not by row
		// id) and renders it above the bundle's rows. The slot component below
		// branches on `props.view` before any hook: `summary` is a plain string
		// and `page` (or a missing view) mounts {@link SettingsPage}. The page
		// reads/writes this plugin's settings namespace through its own routes;
		// a thrown render would take the whole Plugins panel down, so every
		// payload field is read defensively.
		const SETTINGS_PATH = "/opencode-go/settings";
		const SOURCES = ["opencode-go", "builtin"];

		/** The two sources are a closed set; anything else means "prefer opencode-go". */
		function normalizeSource(raw) {
			return raw === "builtin" ? "builtin" : "opencode-go";
		}

		/**
		 * Call one of this plugin's routes.
		 * @returns {Promise<{ status: number, payload: any }>} payload is null when
		 * the body was not JSON (an HTML error page, for instance).
		 */
		async function callApi(method, path, body) {
			const init = { method: method, cache: "no-store", credentials: "same-origin" };
			if (body !== undefined) {
				init.headers = { "content-type": "application/json" };
				init.body = JSON.stringify(body);
			}
			const res = await fetch(path, init);
			let payload = null;
			try {
				payload = await res.json();
			} catch (_error) {
				payload = null;
			}
			return { status: res.status, payload: payload };
		}

		// Inline styles on the DSH design tokens. The reference settings card
		// (dsh-literature-search) uses the same treatment; keeping it inline
		// means the page needs no extra CSS rule to be picked up.
		const PS = {
			wrap: { display: "flex", flexDirection: "column", gap: 12, padding: "4px 0 8px" },
			card: {
				background: "var(--dsw-alias-bg-layer-3, #16181d)",
				border: "1px solid var(--dsw-alias-border-l2, #2a2d34)",
				borderRadius: 10,
				padding: "14px 16px",
				display: "flex",
				flexDirection: "column",
				gap: 10
			},
			title: { fontSize: 13, fontWeight: 600, color: "var(--dsw-alias-label-primary, #e8e8e8)" },
			hint: { margin: 0, fontSize: 12, lineHeight: 1.6, color: "var(--dsw-alias-label-tertiary, #8a8f98)" },
			option: {
				display: "flex",
				gap: 10,
				alignItems: "flex-start",
				padding: "10px 12px",
				borderRadius: 8,
				border: "1px solid var(--dsw-alias-border-l2, #2a2d34)",
				background: "transparent",
				cursor: "pointer"
			},
			optionActive: {
				borderColor: "var(--dsw-static-deepseek-450, #5686fe)",
				background: "var(--dsw-alias-interactive-bg-hover)"
			},
			radio: { margin: "2px 0 0", flex: "none", accentColor: "var(--dsw-static-deepseek-450, #5686fe)" },
			optionBody: { display: "flex", flexDirection: "column", gap: 3, minWidth: 0 },
			optionTitle: { fontSize: 13, fontWeight: 500, color: "var(--dsw-alias-label-primary, #e8e8e8)" },
			optionDesc: { fontSize: 12, lineHeight: 1.55, color: "var(--dsw-alias-label-tertiary, #8a8f98)" },
			row: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" },
			statusRow: { display: "flex", gap: 10, alignItems: "baseline", minWidth: 0, fontSize: 12, lineHeight: 1.5 },
			statusLabel: { flex: "0 0 150px", color: "var(--dsw-alias-label-tertiary, #8a8f98)" },
			statusValue: { flex: 1, minWidth: 0, color: "var(--dsw-alias-label-primary, #e8e8e8)", overflowWrap: "anywhere" },
			ok: { margin: 0, fontSize: 12, color: "var(--dsw-alias-state-success-primary, #5dbb76)" },
			warn: { margin: 0, fontSize: 12, color: "var(--dsw-alias-state-warn-primary, #d6a64b)" },
			err: { margin: 0, fontSize: 12, color: "var(--dsw-alias-state-error-primary, #e5484d)" },
			info: { margin: 0, fontSize: 12, color: "var(--dsw-alias-label-tertiary, #8a8f98)" },
			button: {
				font: "inherit",
				cursor: "pointer",
				background: "transparent",
				color: "var(--dsw-alias-label-secondary, #a8adb8)",
				border: "1px solid var(--dsw-alias-border-l2, #2a2d34)",
				borderRadius: 8,
				padding: "6px 14px",
				fontSize: 12
			},
			buttonPrimary: {
				font: "inherit",
				cursor: "pointer",
				background: "var(--dsw-alias-label-primary, #0f1115)",
				color: "var(--dsw-alias-bg-layer-3, #ffffff)",
				border: "1px solid transparent",
				borderRadius: 8,
				padding: "7px 16px",
				fontSize: 12,
				fontWeight: 500
			},
			buttonDisabled: { opacity: 0.4, cursor: "not-allowed" }
		};

		/** One label/value line of the detection status panel. */
		function StatusRow(props) {
			return react_jsx_runtime.jsx("div", {
				style: PS.statusRow,
				children: [
					react_jsx_runtime.jsx("span", { style: PS.statusLabel, children: props.label }),
					react_jsx_runtime.jsx("span", { style: PS.statusValue, children: props.value })
				]
			});
		}

		/**
		 * The configuration page itself. Mounted only for `view: "page"`.
		 *
		 * State flow: mount → GET /opencode-go/settings → `phase: "ready"` with
		 * the redacted `value` and the `detection` report; the radio seeds from
		 * `value.quotaSource`. Save POSTs `{ patch: { quotaSource }, expectedRevision }`;
		 * 200 refreshes detection and then reloads the canonical value/revision,
		 * 409 shows a reload hint, 503 explains the missing settings descriptor.
		 */
		function SettingsPage(props) {
			const t = translateFor(props);
			const [state, setState] = react.useState({ phase: "loading", revision: 0, value: {}, detection: null, error: null });
			const [choice, setChoice] = react.useState("opencode-go");
			const [busy, setBusy] = react.useState({ save: false, reload: false });
			const [message, setMessage] = react.useState(null);
			// The reload callback must not re-subscribe when the slot hands a new
			// `t` function on every render, so it reads the current translator from
			// a ref instead of the closure.
			const tRef = react.useRef(t);
			tRef.current = t;

			const reload = react.useCallback(async (announce) => {
				const tt = tRef.current;
				try {
					const res = await callApi("GET", SETTINGS_PATH);
					const payload = res.payload;
					if (res.status === 200 && payload !== null) {
						const value = payload.value && typeof payload.value === "object" ? payload.value : {};
						setState({
							phase: "ready",
							revision: typeof payload.revision === "number" ? payload.revision : 0,
							value: value,
							detection: payload.detection && typeof payload.detection === "object" ? payload.detection : null,
							error: null
						});
						setChoice(normalizeSource(value.quotaSource));
						setMessage(announce === true ? { kind: "ok", text: tt("cfg.reloaded") } : null);
						return true;
					}
					const detail = (payload && (payload.error || payload.hint)) || "";
					setState((prev) => ({
						...prev,
						phase: "error",
						error: (res.status === 503 ? tt("cfg.unsupported") : tt("cfg.loadFailed", { error: "HTTP " + res.status })) + (detail === "" ? "" : "[" + detail + "]")
					}));
					return false;
				} catch (error) {
					setState((prev) => ({ ...prev, phase: "error", error: tt("cfg.loadFailed", { error: (error && error.message) || String(error) }) }));
					return false;
				}
			}, []);

			react.useEffect(() => {
				reload(false);
			}, [reload]);

			const save = async () => {
				if (busy.save) return;
				const tt = tRef.current;
				const next = normalizeSource(choice);
				const server = normalizeSource((state.value || {}).quotaSource);
				if (next === server) {
					setMessage({ kind: "info", text: tt("cfg.noChanges") });
					return;
				}
				setBusy((b) => ({ ...b, save: true }));
				setMessage(null);
				try {
					const res = await callApi("POST", SETTINGS_PATH, { patch: { quotaSource: next }, expectedRevision: state.revision });
					const payload = res.payload;
					if (res.status === 200 && payload !== null) {
						setState((prev) => ({
							...prev,
							revision: typeof payload.revision === "number" ? payload.revision : prev.revision,
							detection: payload.detection && typeof payload.detection === "object" ? payload.detection : prev.detection
						}));
						await reload(false);
						setMessage({ kind: "ok", text: tt("cfg.saved") });
					} else if (res.status === 409) {
						setMessage({ kind: "warn", text: tt("cfg.conflict") });
					} else {
						setMessage({ kind: "err", text: tt("cfg.saveFailed", { error: (payload && payload.error) || ("HTTP " + res.status) }) });
					}
				} catch (error) {
					setMessage({ kind: "err", text: tt("cfg.saveFailed", { error: (error && error.message) || String(error) }) });
				} finally {
					setBusy((b) => ({ ...b, save: false }));
				}
			};

			const onReload = async () => {
				if (busy.reload) return;
				setBusy((b) => ({ ...b, reload: true }));
				try {
					await reload(true);
				} finally {
					setBusy((b) => ({ ...b, reload: false }));
				}
			};

			if (state.phase === "loading") {
				return react_jsx_runtime.jsx("div", { style: PS.wrap, children: react_jsx_runtime.jsx("p", { style: PS.hint, children: t("cfg.loading") }) });
			}
			if (state.phase === "error") {
				return react_jsx_runtime.jsx("div", {
					style: PS.wrap,
					children: [
						react_jsx_runtime.jsx("p", { style: PS.err, children: state.error }),
						react_jsx_runtime.jsx("div", {
							style: PS.row,
							children: react_jsx_runtime.jsx("button", {
								style: busy.reload ? { ...PS.button, ...PS.buttonDisabled } : PS.button,
								disabled: busy.reload,
								onClick: onReload,
								children: t("cfg.retry")
							})
						})
					]
				});
			}

			// Everything below is a defensive read: `/opencode-go/settings` on an
			// older host, or a partial detection report, must render rather than
			// throw.
			const value = state.value || {};
			const detection = state.detection || {};
			const og = detection.opencodeGo && typeof detection.opencodeGo === "object" ? detection.opencodeGo : {};
			const account = og.account && typeof og.account === "object" ? og.account : {};
			const fallback = detection.fallback && typeof detection.fallback === "object" ? detection.fallback : null;
			const serverChoice = normalizeSource(value.quotaSource);
			const selected = normalizeSource(choice);
			const dirty = selected !== serverChoice;
			const effectiveSource = normalizeSource(asText(detection.effectiveSource) || serverChoice);
			const mode = normalizeSource(asText(detection.mode) || serverChoice);
			const version = asText(og.version);
			const accountName = asText(account.name);
			const accountRef = asText(account.ref);
			const accountText = accountName !== ""
				? accountName + (accountRef === "" ? "" : " (" + accountRef + ")")
				: accountRef !== "" ? accountRef : t("cfg.status.defaultAccount");
			const unknown = t("cfg.status.unknown");

			const statusRows = [];
			const pushStatus = (key, label, val) => statusRows.push(react_jsx_runtime.jsx(StatusRow, { label: label, value: val }, key));
			pushStatus("mode", t("cfg.status.mode"), sourceLabel(t, mode));
			pushStatus("effective", t("cfg.status.effective"), sourceLabel(t, effectiveSource));
			pushStatus("package", t("cfg.status.package"), og.detected === true ? (version === "" ? t("cfg.status.detected") : "v" + version) : t("cfg.status.notDetected"));
			pushStatus("entry", t("cfg.status.entry"), og.entryFound === true ? t("cfg.status.found") : og.entryFound === false ? t("cfg.status.notFound") : unknown);
			pushStatus("enabled", t("cfg.status.enabled"), og.enabled === true ? t("cfg.status.on") : og.enabled === false ? t("cfg.status.off") : unknown);
			pushStatus("service", t("cfg.status.service"), og.service === true ? t("cfg.status.available") : og.service === false ? t("cfg.status.unavailable") : unknown);
			if (typeof og.compatible === "boolean") {
				pushStatus("compatible", t("cfg.status.compatible"), og.compatible ? t("cfg.status.compatibleYes") : t("cfg.status.compatibleNo"));
			}
			pushStatus("account", t("cfg.status.account"), accountText);
			pushStatus("fallback", t("cfg.status.fallback"), fallback === null
				? t("cfg.status.none")
				: reasonLabel(t, fallback.reason) + (asText(fallback.message) === "" ? "" : " · " + asText(fallback.message)));

			const optionRows = SOURCES.map((src) => react_jsx_runtime.jsx("label", {
				style: selected === src ? { ...PS.option, ...PS.optionActive } : PS.option,
				children: [
					react_jsx_runtime.jsx("input", {
						type: "radio",
						name: "ocg-quota-source",
						checked: selected === src,
						disabled: busy.save || busy.reload,
						style: PS.radio,
						onChange: () => {
							setChoice(src);
							setMessage(null);
						}
					}),
					react_jsx_runtime.jsx("span", {
						style: PS.optionBody,
						children: [
							react_jsx_runtime.jsx("span", { style: PS.optionTitle, children: t(src === "builtin" ? "cfg.option.builtin" : "cfg.option.opencode-go") }),
							react_jsx_runtime.jsx("span", { style: PS.optionDesc, children: t(src === "builtin" ? "cfg.option.builtin.desc" : "cfg.option.opencode-go.desc") })
						]
					})
				]
			}, src));

			const messageStyle = message === null
				? PS.info
				: message.kind === "ok" ? PS.ok : message.kind === "warn" ? PS.warn : message.kind === "err" ? PS.err : PS.info;
			const disabled = busy.save || busy.reload;

			return react_jsx_runtime.jsx("div", {
				style: PS.wrap,
				children: [
					// ---- source choice ----
					react_jsx_runtime.jsx("section", {
						style: PS.card,
						children: [
							react_jsx_runtime.jsx("div", { style: PS.title, children: t("cfg.title") }),
							react_jsx_runtime.jsx("p", { style: PS.hint, children: t("cfg.lead") }),
							react_jsx_runtime.jsx("div", {
								style: { display: "flex", flexDirection: "column", gap: 8 },
								children: optionRows
							})
						]
					}),
					// ---- detection / status panel ----
					react_jsx_runtime.jsx("section", {
						style: PS.card,
						children: [
							react_jsx_runtime.jsx("div", { style: PS.title, children: t("cfg.status.title") }),
							og.detected === true ? null : react_jsx_runtime.jsx("p", { style: PS.hint, children: t("cfg.status.hint.missing") }),
							react_jsx_runtime.jsx("div", {
								style: { display: "flex", flexDirection: "column", gap: 6 },
								children: statusRows
							})
						]
					}),
					// ---- actions and messages ----
					react_jsx_runtime.jsx("section", {
						style: PS.card,
						children: [
							react_jsx_runtime.jsx("div", {
								style: PS.row,
								children: [
									react_jsx_runtime.jsx("button", {
										style: disabled ? { ...PS.buttonPrimary, ...PS.buttonDisabled } : PS.buttonPrimary,
										disabled: disabled,
										onClick: save,
										children: busy.save ? t("cfg.saving") : t("cfg.save")
									}),
									react_jsx_runtime.jsx("button", {
										style: disabled ? { ...PS.button, ...PS.buttonDisabled } : PS.button,
										disabled: disabled,
										onClick: onReload,
										children: busy.reload ? t("cfg.reloading") : t("cfg.reload")
									}),
									dirty ? react_jsx_runtime.jsx("span", { style: PS.warn, children: t("cfg.unsaved") }) : null,
									react_jsx_runtime.jsx("span", {
										style: { ...PS.hint, marginLeft: "auto" },
										children: t("cfg.revision", { n: state.revision })
									})
								]
							}),
							message === null ? null : react_jsx_runtime.jsx("p", { style: messageStyle, children: message.text })
						]
					})
				]
			});
		}

		/** One-line description the panel may render as the bundle's summary. */
		const SUMMARY = "OpenCode GO 额度来源:优先 dsh-opencode-go 当前账号(失败自动回退到 DSH 内置提供商),或固定使用内置提供商。";

		/**
		 * The `plugins.bundle.config` occupant.
		 *
		 * The `view` branch is a component boundary on purpose: {@link SettingsPage}
		 * opens with `useState`/`useEffect`, so the summary — rendered as a plain
		 * string by the panel — must not pass through a hook-bearing parent.
		 *
		 * @param {{ view?: string, t?: Function }} props - owner props; `view` is
		 * `"summary"` or `"page"` (the bundle-level cell only asks for `"page"`,
		 * but the same shape is reused by summary cells).
		 * @returns {string|object} the one-liner, or the configuration page.
		 */
		function BundleConfig(props) {
			if (props !== null && props !== undefined && props.view === "summary") {
				try {
					return translateFor(props)("cfg.summary");
				} catch (_error) {
					return SUMMARY;
				}
			}
			return react_jsx_runtime.jsx(SettingsPage, props && typeof props.t === "function" ? { t: props.t } : {});
		}

		// ── cordis plugin entry ──
		const inject = ["slots", "locale"];

		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-opencode-go-usage: dictionaries");
			const selectionStore = createSelectionStore();
			if (typeof ctx.inject === "function") {
				ctx.inject(["sessions", "modelDirectories"], (scope) => {
					scope.effect(() => selectionStore.connect(scope), "dsh-opencode-go-usage: model selection");
				});
			} else if (ctx.sessions && ctx.modelDirectories) {
				ctx.effect(() => selectionStore.connect(ctx), "dsh-opencode-go-usage: model selection");
			}
			function ConnectedHeaderWidget(props) {
				const selection = react.useSyncExternalStore(selectionStore.subscribe, selectionStore.getSnapshot, selectionStore.getSnapshot);
				const key = selection === undefined ? "legacy" : selection === null ? "none" : JSON.stringify([selection.sessionId, selection.provider, selection.model]);
				return react_jsx_runtime.jsx(HeaderWidget, { ...props, selection }, key);
			}
			const registerHeaderWidget = () => ctx.slots.register({
				name: "conversation.session.header.utilities",
				id: PACKAGE_NAME,
				order: -10,
				label: "OpenCode GO",
				locale: NS
			}, ConnectedHeaderWidget);
			function ConnectedWidget(props) {
				const selection = react.useSyncExternalStore(selectionStore.subscribe, selectionStore.getSnapshot, selectionStore.getSnapshot);
				// Remount on selection changes so old data and in-flight reads cannot cross providers.
				const key = selection === undefined ? "legacy" : selection === null ? "none" : JSON.stringify([selection.sessionId, selection.provider, selection.model]);
				return react_jsx_runtime.jsx(Widget, { ...props, selection }, key);
			}
			const registerWidget = () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: PACKAGE_NAME,
				order: 0,
				label: "OpenCode GO",
				locale: NS
			}, ConnectedWidget);
			const registerConfig = () => ctx.slots.register({
				name: "plugins.bundle.config",
				key: CONFIG_KEY,
				locale: NS
			}, BundleConfig);
			// The settings page is additive: a host that predates the Plugins
			// panel (or a slots service without `inject`) must lose only this
			// page, never the widget. `inject` waits for the panel to declare the
			// slot, so an absent slot simply never fires; the fallback branch is
			// wrapped because an unknown slot name may throw there.
			const registerConfigSafely = () => {
				try {
					registerConfig();
				} catch (_error) {
					// no plugins.bundle.config slot in this composition
				}
			};
			if (typeof ctx.slots.inject === "function") {
				ctx.slots.inject("conversation.session.header.utilities", registerHeaderWidget);
				// `inject` waits for the Plugins panel to declare the slot, so this
				// bundle loads in either order. A key mismatch would not error — the
				// section would simply not render — hence CONFIG_KEY === PACKAGE_NAME.
				try {
					ctx.slots.inject("plugins.bundle.config", registerConfigSafely);
				} catch (_error) {
					// older slots service: the widget alone still works
				}
			} else {
				ctx.effect(registerWidget, "dsh-opencode-go-usage: widget registration");
				ctx.effect(registerConfigSafely, "dsh-opencode-go-usage: settings page registration");
			}
		}

		exports.apply = apply;
		exports.inject = inject;
		exports.CONFIG_KEY = CONFIG_KEY;
		exports.SUMMARY = SUMMARY;
		exports.Widget = Widget;
		exports.HeaderWidget = HeaderWidget;
			exports.createSelectionStore = createSelectionStore;
		exports.BundleConfig = BundleConfig;
		exports.SettingsPage = SettingsPage;
		return module.exports;
	}
});
