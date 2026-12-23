import { h as e, hydrate as t, render as n } from "preact";
import r from "ask-for-promise";
// src/dim.js
function i() {
	let e = {}, t = {};
	return {
		set: function(n, ...r) {
			let i = document.createTextNode(""), a = document.createTextNode(""), o = n({
				start: i,
				end: a
			}, ...r);
			if (!i.parentNode || !a.parentNode) throw Error("dim.set: callback must attach both \"start\" and \"end\" markers to the DOM");
			let s = document.createRange();
			s.setStartAfter(i), s.setEndBefore(a);
			let c = {
				isEmpty() {
					return !i.isConnected || !a.isConnected || (s.setStartAfter(i), s.setEndBefore(a), s.collapsed);
				},
				getContext() {
					return i.isConnected && a.isConnected ? s.commonAncestorContainer : null;
				},
				destroy() {
					i.isConnected && i.parentNode.removeChild(i), a.isConnected && a.parentNode.removeChild(a);
				}
			};
			o && (t[o] = c), e[Object.keys(e).length] = c;
		},
		get: function(n) {
			if (typeof n == "string" || Array.isArray(n)) return typeof n == "string" && n.includes(",") && (n = n.split(",").map((e) => e.trim())), Array.isArray(n) ? n.map((n) => t[n] || e[n]) : t[n] || e[n];
		},
		reset: function() {
			let n = /* @__PURE__ */ new Set();
			for (let t of Object.values(e)) n.add(t);
			for (let e of Object.values(t)) n.add(e);
			for (let e of n) e.destroy();
			for (let t of Object.keys(e)) delete e[t];
			for (let e of Object.keys(t)) delete t[e];
		},
		aliases: function() {
			return Object.keys(t);
		}
	};
}
// src/main.js
function a(a = {}) {
	let o = {}, s = /* @__PURE__ */ new Set(), c = {}, l = i();
	function u(e) {
		if (e === void 0) {
			let e = 0;
			for (let t of Object.keys(o)) u(t), e++;
			return e;
		}
		if (Array.isArray(e)) {
			let t = 0;
			for (let n of e) typeof n == "string" && o[n] && (u(n), t++);
			return t;
		}
		if (typeof e != "string") return console.error("Error: destroy() expects a string alias or an array of strings"), !1;
		let t = o[e];
		return t ? (n(null, t.mountSpan), t.mountSpan.parentNode && t.mountSpan.parentNode.removeChild(t.mountSpan), delete o[e], !0) : !1;
	}
	return {
		set: function(e, ...t) {
			let n = null, r = null;
			l.set((t, ...i) => {
				r = t;
				let a = e(t, ...i);
				return typeof a == "string" && (n = a), a;
			}, ...t), n && (s.add(n), c[n] = r);
		},
		publish: function(i, s, l = {}, d = {}) {
			let f = r();
			if (!s) return console.error("Error: Component is undefined"), f.done(!1), f.promise;
			if (!i || typeof i != "string") return console.error("Error: Alias is missing or invalid"), f.done(!1), f.promise;
			let p = c[i];
			if (!p || !p.start.isConnected || !p.end.isConnected) return console.error(`Error: Region "${i}" was not defined or its markers are orphaned. Call html.set(...) first.`), f.done(!1), f.promise;
			o[i] && u(i);
			let m = [], h = p.start.nextSibling;
			for (; h && h !== p.end;) m.push(h), h = h.nextSibling;
			let g, _ = !1;
			if (m.length === 0) g = document.createElement("span"), g.style.display = "contents", p.end.parentNode.insertBefore(g, p.end), _ = !1;
			else if (m.length === 1 && m[0].nodeType === 1) g = m[0], _ = !0;
			else {
				let e = document.createElement("span");
				e.style.display = "contents", p.end.parentNode.insertBefore(e, p.end), m.forEach((t) => e.appendChild(t)), g = e, _ = !0;
			}
			let v = {
				app: null,
				mountSpan: g,
				setupUpdates: {}
			};
			o[i] = v;
			let y = {
				dependencies: a,
				data: l,
				setupUpdates: (e) => {
					v.setupUpdates = e;
				}
			}, b = r();
			return _ ? t(e(s, y), g) : n(e(s, y), g), setTimeout(() => b.done(), 0), b.onComplete(() => f.done(v.setupUpdates)), f.promise;
		},
		destroy: u,
		has: function(e) {
			return !!o[e];
		},
		getApp: function(e) {
			let t = o[e];
			return t ? t.setupUpdates : (console.error(`App with alias: "${e}" was not found.`), !1);
		},
		isEmpty: function(e) {
			if (!e || typeof e != "string") {
				console.error("Error: Alias is missing or invalid");
				return;
			}
			let t = l.get(e);
			if (!t) console.error(`Region "${e}" was not defined. Call html.set(...) first.`);
			else return t.isEmpty();
		},
		list: function() {
			return Array.from(s);
		},
		reset: function() {
			for (let e of Object.keys(o)) u(e);
			s.clear();
			for (let e of Object.keys(c)) delete c[e];
			l.reset();
		}
	};
}
export { a as default };
