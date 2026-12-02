import { createRequire } from 'module';

createRequire(import.meta.url);

// src/components/styles/sortable-tables.scss
var sortable_tables_default = '@charset "UTF-8";\nth.sortable-th {\n  cursor: pointer;\n  user-select: none;\n  white-space: nowrap;\n}\n\nth.sortable-th::after {\n  content: "\u2195";\n  display: inline-block;\n  margin-left: 0.35em;\n  font-size: 0.8em;\n  color: var(--gray);\n}\n\nth.sortable-th[aria-sort=ascending]::after {\n  content: "\u25B2";\n  color: var(--secondary);\n}\n\nth.sortable-th[aria-sort=descending]::after {\n  content: "\u25BC";\n  color: var(--secondary);\n}\n\nth.sortable-th:focus-visible {\n  outline: 2px solid var(--secondary);\n  outline-offset: -2px;\n}';

// src/components/scripts/sortable-tables.inline.ts
var sortable_tables_inline_default = 'var v=/^\\d{4}-\\d{2}-\\d{2}(?:[T ]\\d{2}:\\d{2}(?::\\d{2}(?:\\.\\d+)?)?(?:Z|[+-]\\d{2}:?\\d{2})?)?$/,x=/^[-+]?\\d[\\d,]*(?:\\.\\d+)?%?$|^[-+]?\\.\\d+%?$/;function S(t){let n=t.map(e=>e.trim()).filter(e=>e!=="");return n.length===0?"text":n.every(e=>v.test(e)&&!Number.isNaN(Date.parse(e)))?"date":n.every(e=>x.test(e))?"number":"text"}function T(t,n){let e=t.trim();return e===""?null:n==="date"?Date.parse(e):n==="number"?parseFloat(e.replace(/[,%+]/g,"")):e}function K(t,n,e,o){if(t===null||n===null)return t===n?0:t===null?1:-1;let s=e==="text"?String(t).localeCompare(String(n),void 0,{numeric:!0,sensitivity:"base"}):t-n;return o==="descending"?-s:s}function g(t,n){let e=t.map((l,i)=>i);if(n==="none")return e;let o=S(t),s=t.map(l=>T(l,o));return e.sort((l,i)=>K(s[l]??null,s[i]??null,o,n)||l-i)}var E={none:"ascending",ascending:"descending",descending:"none"};function D(t){let n=[],e=t.querySelectorAll(".table-container > table:not(.bases-table)");for(let o of e){let s=o.tHead?.rows[0],l=o.tBodies[0];if(!s||!l||o.dataset.sortable==="true")continue;let i=[...s.cells].filter(r=>r.tagName==="TH");if(i.length===0)continue;let p=[...l.rows],m=null,d="none";for(let r of i)r.classList.add("sortable-th"),r.tabIndex=0,r.setAttribute("aria-sort","none");let b=r=>{d=r===m?E[d]:"ascending",m=d==="none"?null:r;for(let c of i)c.setAttribute("aria-sort",c===m?d:"none");let a=r.cellIndex,u=p.map(c=>c.cells[a]?.textContent??"");l.append(...g(u,d).map(c=>p[c]))},f=r=>{let a=r.target,u=a.closest("th");!u||!i.includes(u)||a.closest("a")||b(u)},y=r=>{if(r.key!=="Enter"&&r.key!==" ")return;let a=r.target;i.includes(a)&&(r.preventDefault(),b(a))};s.addEventListener("click",f),s.addEventListener("keydown",y),o.dataset.sortable="true",n.push(()=>{s.removeEventListener("click",f),s.removeEventListener("keydown",y),delete o.dataset.sortable})}return()=>n.forEach(o=>o())}document.addEventListener("nav",()=>{let t=D(document);window.addCleanup?.(t)});\n';

// src/components/SortableTables.tsx
var SortableTables_default = (() => {
  const Component = () => null;
  Component.css = sortable_tables_default;
  Component.afterDOMLoaded = sortable_tables_inline_default;
  return Component;
});

export { SortableTables_default as SortableTables };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map