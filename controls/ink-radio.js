/** Ink Radio — Brajesh Kumar, MIT. Single file, native radios, moving stamp. */
export class InkRadio extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#v='a';
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(240px,100%);font:14px system-ui,sans-serif;color:#151515}*{box-sizing:border-box}fieldset{border:0;margin:0;padding:0;min-width:0}legend{font-weight:800;margin-bottom:7px}.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));position:relative;border:2px solid #151515;box-shadow:3px 3px #151515;background:#fff8e9;height:76px;overflow:hidden;isolation:isolate;--pos:0}
 .stamp{position:absolute;left:calc(var(--pos)*100% / 3);width:calc(100% / 3);top:3px;bottom:3px;background:#dc352f;clip-path:polygon(5% 9%,25% 1%,40% 12%,55% 4%,70% 12%,94% 2%,100% 24%,90% 50%,98% 76%,86% 97%,65% 90%,51% 99%,34% 89%,10% 97%,0 74%,8% 50%,0 20%);transition:left .28s cubic-bezier(.2,1,.3,1);z-index:1;display:grid;place-items:end center;padding-bottom:6px}
 .stamp b{font:1000 14px/.85 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.06em;color:#fff;transform:rotate(-9deg);text-shadow:1px 1px #151515}
 label{position:relative;z-index:2;display:grid;place-items:center;padding-bottom:13px;cursor:pointer;border-right:1px solid #15151533;font:1000 25px/.9 Impact,system-ui,sans-serif}label:last-child{border:0}
 input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;cursor:pointer;z-index:3}
 label:has(input:checked){color:#fff;text-shadow:1px 1px #151515}label:has(input:focus-visible){outline:3px solid #d72b26;outline-offset:-4px}
 output{display:block;margin-top:8px;font:700 11px monospace;color:#695b50}
 :host([disabled]) .choices{opacity:.5}
 @media(prefers-reduced-motion:reduce){.stamp{transition:none!important}}
 </style><fieldset><legend>Choose option</legend><div class="choices"><span class="stamp" aria-hidden="true"><b>CHK!</b></span>${['a','b','c'].map(x=>`<label><input type="radio" name="options" value="${x}">${x.toUpperCase()}</label>`).join('')}</div><output aria-live="polite">Option A</output></fieldset>`;for(let i of s.querySelectorAll('input'))i.onchange=()=>{if(i.checked){this.value=i.value;this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}}
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#v}set value(v){if(['a','b','c'].includes(v)){this.#v=v;this.#paint()}}formDisabledCallback(d){this.#paint(d)}formResetCallback(){this.value='a'}formStateRestoreCallback(v){this.value=v}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,v=this.value;for(let i of s.querySelectorAll('input')){i.checked=i.value===v;i.disabled=d}s.querySelector('legend').textContent=this.getAttribute('label')||'Choose option';s.querySelector('.choices').style.setProperty('--pos',['a','b','c'].indexOf(v));s.querySelector('output').textContent='Option '+v.toUpperCase();this.#form.setFormValue(v)}
}
if(!customElements.get('ink-radio'))customElements.define('ink-radio',InkRadio);
