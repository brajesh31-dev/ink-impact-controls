/** Ink Undo Action — Brajesh Kumar, MIT. Reversible local action state. */
export class InkUndoAction extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#form;#v='applied';#anim;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;color:#171719;font:14px system-ui,sans-serif;max-width:100%}*{box-sizing:border-box}
 .wrap{display:grid;justify-items:center;gap:8px}button{width:168px;height:65px;position:relative;border:3px solid #151515;background:#fff9ea;box-shadow:3px 3px #151515;cursor:pointer;overflow:hidden;isolation:isolate;padding:0}
 .arrow{position:absolute;left:8px;top:0;width:80px;height:60px;transform:scaleX(1);transition:transform .34s cubic-bezier(.2,.8,.3,1)}
 .arrow path{fill:none;stroke:#d72b26;stroke-width:7;stroke-linejoin:bevel;stroke-linecap:square}
 .word{position:absolute;right:6px;top:15px;transform:rotate(-10deg) skew(-8deg);font:1000 26px/.9 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.08em;color:#171719;text-shadow:2px 2px #ffe13d;transition:transform .3s}
 button[data-state=undone]{background:#ffe13d}button[data-state=undone] .arrow{transform:scaleX(-1)}button[data-state=undone] .word{transform:rotate(8deg) skew(5deg);text-shadow:2px 2px #fffbed}
 .lines{position:absolute;inset:0;opacity:0;background:repeating-linear-gradient(0deg,transparent 0 7px,#171719 7px 8px,transparent 8px 15px);clip-path:polygon(0 0,60% 44%,100% 0,80% 50%,100% 100%,60% 57%,0 100%,20% 50%);pointer-events:none}
 button:focus-visible{outline:3px solid #d72b26;outline-offset:4px}button:disabled{opacity:.5;cursor:default}output{font:700 11px monospace;color:#695b50}
 @media(prefers-reduced-motion:reduce){.arrow,.word{transition:none!important}}
 </style><div class="wrap"><button type="button" data-state="applied" aria-label="Undo last action"><i class="lines" aria-hidden="true"></i><svg class="arrow" viewBox="0 0 80 60" aria-hidden="true"><path d="M65 45C65 23 49 14 28 14H8m6-9L5 14l9 9"/></svg><span class="word" aria-hidden="true">UNDO</span></button><output aria-live="polite">Action applied</output></div>`;s.querySelector('button').onclick=()=>{this.#v=this.#v==='applied'?'undone':'applied';this.#paint(true);this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){this.#paint(false)}attributeChangedCallback(){if(this.shadowRoot)this.#paint(false)}get value(){return this.#v}set value(v){if(['applied','undone'].includes(v)){this.#v=v;this.#paint(false)}}formDisabledCallback(d){this.#paint(false,d)}formResetCallback(){this.value='applied'}formStateRestoreCallback(v){this.value=v}
 #paint(animate,d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,b=s.querySelector('button'),u=this.#v==='undone';b.disabled=d;b.dataset.state=this.#v;b.setAttribute('aria-label',u?'Redo last action':'Undo last action');s.querySelector('.word').textContent=u?'REDO':'UNDO';s.querySelector('output').textContent=u?'Action undone':'Action applied';this.#form.setFormValue(this.#v);if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#anim?.cancel();this.#anim=s.querySelector('.lines').animate([{opacity:.6},{opacity:0}],{duration:320})}}
}
if(!customElements.get('ink-undo-action'))customElements.define('ink-undo-action',InkUndoAction);
