/** Ink Stamp Button — Brajesh Kumar, MIT; one module, no runtime dependencies. */
export class InkStampButton extends HTMLElement {
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#count=0;#animation;#burst;
 constructor(){super();this.#form=this.attachInternals();const s=this.attachShadow({mode:'open'});
 s.innerHTML=`<style>
 :host{display:inline-block;font:14px/1.3 system-ui,sans-serif;color:#171719;max-width:100%;--red:#d72b26}*{box-sizing:border-box}
 .wrap{display:grid;justify-items:center;gap:5px}.machine{width:160px;height:117px;position:relative;isolation:isolate;display:grid;place-items:center}
 button{appearance:none;position:relative;border:0;background:none;width:134px;height:90px;cursor:pointer;padding:0;color:#171719;z-index:2}
 .base{position:absolute;left:0;right:0;bottom:0;height:33px;border:3px solid #171719;background:#fff9e9;box-shadow:3px 3px #171719;transform:skew(-6deg);display:grid;place-items:center;font:850 13px system-ui}
 .shaft{position:absolute;width:13px;height:38px;background:repeating-linear-gradient(90deg,#171719 0 2px,#eee3ca 2px 5px);border:2px solid #171719;left:calc(50% - 6px);top:15px}
 .stamp{position:absolute;top:0;left:18px;right:18px;height:44px;transform:rotate(-6deg);display:grid;place-items:center;filter:drop-shadow(3px 3px #171719);transition:transform .16s;transform-origin:50% 100%}
 .stamp svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
 .stamp span{position:relative;color:#fff;border:0;text-shadow:2px 2px #171719;font:1000 25px/1 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.07em;transform:skew(-10deg)}
 button:active .stamp{transform:translateY(17px) rotate(0deg) scaleY(.84)}button:focus-visible{outline:3px solid var(--red);outline-offset:5px;border-radius:3px}
 .impact{position:absolute;inset:0;z-index:1;opacity:0;pointer-events:none}.impact svg{width:100%;height:100%}.impact path{stroke:#171719;stroke-width:2;fill:none}
 output{font:700 11px monospace;letter-spacing:.08em;color:#685b50}
 button:disabled{opacity:.5;cursor:default}
 @media(prefers-reduced-motion:reduce){.stamp{transition:none!important}}
 </style><div class="wrap"><div class="machine"><span class="impact" aria-hidden="true"><svg viewBox="0 0 160 117"><path d="m7 82 20-5m-16-9 24 5M142 82l-21-5m17-11-20 4M48 14l8 13m54-13-8 13M33 99l-12 9m107-9 12 10"/></svg></span><button type="button"><span class="base"><span class="label">Activate</span></span><span class="shaft" aria-hidden="true"></span><span class="stamp" aria-hidden="true"><svg viewBox="0 0 100 44"><path d="M6 10 25 8 31 1 42 8 64 2 70 9 91 6 92 17 99 21 90 32 94 42 71 37 56 43 43 36 14 42 12 32 1 24Z" fill="#d72b26" stroke="#171719" stroke-width="3" stroke-linejoin="bevel"/></svg><span>BAM!</span></span></button></div><output aria-live="polite">0 activations</output></div>`;
 s.querySelector('button').onclick=()=>{if(this.#count>=999)return;this.#count++;this.#paint();if(!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#animation?.cancel();this.#burst?.cancel();this.#animation=s.querySelector('.stamp').animate([{transform:'rotate(-6deg) translateY(0)'},{transform:'rotate(0) translateY(30px) scaleY(.78)',offset:.38},{transform:'translateY(-7px) rotate(-9deg)',offset:.65},{transform:'rotate(-6deg) translateY(0)'}],{duration:450,easing:'cubic-bezier(.2,.7,.3,1)'});this.#burst=s.querySelector('.impact').animate([{opacity:0,transform:'scale(.8)'},{opacity:1,offset:.38},{opacity:0,transform:'scale(1.15)'}],{duration:440});}this.dispatchEvent(new CustomEvent('ink-activate',{detail:{count:this.#count},bubbles:true,composed:true}));this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))};
 }
 connectedCallback(){this.#paint()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#count}set value(v){if(Number.isInteger(v)&&v>=0&&v<=999){this.#count=v;this.#paint()}}formResetCallback(){this.value=0}formDisabledCallback(d){this.#paint(d)}formStateRestoreCallback(v){this.value=Number(v)}
 #paint(disabled=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,b=s.querySelector('button');b.disabled=disabled||this.#count===999;b.setAttribute('aria-label',this.getAttribute('label')||'Activate');s.querySelector('.label').textContent=this.getAttribute('label')||'Activate';s.querySelector('output').textContent=this.#count+(this.#count===1?' activation':' activations');this.#form.setFormValue(String(this.#count))}
}
if(!customElements.get('ink-stamp-button'))customElements.define('ink-stamp-button',InkStampButton);
