/** Panel Segmented Selector — Brajesh Kumar, MIT. */
export class InkPanelSegmentedSelector extends HTMLElement {
 static formAssociated=true;static observedAttributes=['disabled'];#form;#v='wide';
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(244px,100%);font:14px system-ui,sans-serif;color:#171717}*{box-sizing:border-box}
 fieldset{border:0;margin:0;padding:0;min-width:0}legend{font-weight:850;margin-bottom:8px}
 .rail{position:relative;display:grid;grid-template-columns:repeat(3,1fr);height:62px;border:2px solid #171717;background:#fff8e5;isolation:isolate;overflow:hidden;--i:1}
 .panel{position:absolute;top:0;bottom:0;left:calc(var(--i)*100% / 3);width:calc(100% / 3);background:repeating-linear-gradient(165deg,#092c45 0 3px,#123954 3px 5px);transform:skewX(-10deg) scaleX(.88);transition:left .34s cubic-bezier(.16,1,.3,1);pointer-events:none;display:grid;place-items:end center;padding-bottom:4px}
 .panel b{color:#fff8d9;font:900 13px/.9 Impact,system-ui,sans-serif;transform:skewX(10deg) rotate(-7deg)}
 label{position:relative;display:grid;place-items:center;z-index:1;font-weight:850;padding-bottom:12px;border-right:1px solid #17171742;cursor:pointer}label:last-child{border:0}
 label:has(:checked){color:white;text-shadow:1px 1px #171717}input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
 label:has(:focus-visible){outline:3px solid #e34a32;outline-offset:-4px}output{display:block;font:700 12px monospace;margin-top:8px;color:#524a40}
 :host([disabled]) .rail{opacity:.55}@media(prefers-reduced-motion:reduce){.panel{transition:none}}
 </style><fieldset><legend>Panel width</legend><div class="rail"><span class="panel" aria-hidden="true"><b>SWISH!</b></span>${['compact','wide','full'].map(x=>`<label><input type="radio" name="width" value="${x}">${x[0].toUpperCase()+x.slice(1)}</label>`).join('')}</div><output aria-live="polite">Wide</output></fieldset>`;for(const i of s.querySelectorAll('input'))i.onchange=()=>{if(i.checked){this.value=i.value;this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v}set value(v){if(['compact','wide','full'].includes(v)){this.#v=v;this.#paint()}}formResetCallback(){this.value='wide'}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot;for(let i of s.querySelectorAll('input')){i.checked=i.value===this.value;i.disabled=d}s.querySelector('.rail').style.setProperty('--i',['compact','wide','full'].indexOf(this.value));s.querySelector('output').textContent=this.value;this.#form.setFormValue(this.value)}
}
if(!customElements.get('ink-panel-segmented-selector'))customElements.define('ink-panel-segmented-selector',InkPanelSegmentedSelector);
