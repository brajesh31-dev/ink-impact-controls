/** Option Chips — Brajesh Kumar, MIT. */
export class InkOptionChips extends HTMLElement {
 static formAssociated=true;static observedAttributes=['disabled'];#form;#v=['ink'];#keys=['ink','tone','paper'];
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(254px,100%);font:14px system-ui,sans-serif;color:#181717}*{box-sizing:border-box}fieldset{border:0;margin:0;padding:0;min-width:0}legend{font-weight:850;margin-bottom:9px}
 .row{display:flex;flex-wrap:wrap;gap:7px}label{position:relative;display:flex;align-items:center;gap:5px;min-height:45px;border:2px solid #181717;background:#fff8e5;box-shadow:2px 2px #181717;padding:7px 8px;cursor:pointer;font-weight:800;overflow:hidden}
 .seal{width:21px;height:21px;display:grid;place-items:center;font:900 11px/.85 Impact,system-ui,sans-serif;letter-spacing:-.06em;color:#181717;transform:rotate(-18deg) translateY(-34px);transition:transform .23s cubic-bezier(.15,1.4,.4,1);background:#f7c543;border:1px solid #181717;border-radius:50%;pointer-events:none}
 label:has(:checked){background:#181717;color:#fff8e5}label:has(:checked) .seal{transform:rotate(-9deg) translateY(0)}input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2}
 label:has(:focus-visible){outline:3px solid #d43c2d;outline-offset:3px}output{display:block;margin-top:9px;color:#524a40;font:700 12px monospace}:host([disabled]) .row{opacity:.55}
 @media(prefers-reduced-motion:reduce){.seal{transition:none}}
 </style><fieldset><legend>Layer filters</legend><div class="row">${this.#keys.map(v=>`<label><input type="checkbox" value="${v}"><span>${v[0].toUpperCase()+v.slice(1)}</span><span aria-hidden="true" class="seal">TK!</span></label>`).join('')}</div><output aria-live="polite"></output></fieldset>`;for(const i of s.querySelectorAll('input'))i.onchange=()=>{this.value=[...s.querySelectorAll('input:checked')].map(x=>x.value).join(',');this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v.join(',')}set value(v){let selections=String(v??'').split(',');this.#v=this.#keys.filter(x=>selections.includes(x));this.#paint()}formResetCallback(){this.value='ink'}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot;for(let i of s.querySelectorAll('input')){i.checked=this.#v.includes(i.value);i.disabled=d}s.querySelector('output').textContent=this.#v.length+' selected';this.#form.setFormValue(this.value)}
}
if(!customElements.get('ink-option-chips'))customElements.define('ink-option-chips',InkOptionChips);
