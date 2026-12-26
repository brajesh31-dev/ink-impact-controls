/** Ink Slash Range — Brajesh Kumar, MIT. Self-contained with no external assets. */
export class InkSlashRange extends HTMLElement {
 static formAssociated=true;static observedAttributes=['disabled','label','value'];#form;#v=40;#default=40;#ready=false;#anim;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
   :host{display:inline-block;width:min(320px,100%);font:14px/1.3 system-ui,sans-serif;color:#131315;--red:#d72b26}*{box-sizing:border-box}
   label{display:grid;gap:8px;font-weight:800;letter-spacing:-.02em}.stage{position:relative;height:68px;isolation:isolate;--p:40}
   .track{position:absolute;left:14px;right:14px;top:31px;height:13px;border:2px solid #171719;background:#fff9e9;box-shadow:2px 2px #171719;overflow:hidden}
   .fill{position:absolute;left:0;top:0;bottom:0;width:calc(var(--p)*1%);background:#dc352f;transform-origin:left;transition:width .08s;clip-path:polygon(0 0,100% 0,calc(100% - 5px) 100%,0 100%)}
   .hash{position:absolute;inset:0;background:repeating-linear-gradient(125deg,transparent 0 10px,#17171933 10px 12px,transparent 12px 17px);pointer-events:none}
   .travel{position:absolute;left:14px;right:14px;top:0;height:65px;pointer-events:none}
   .head{position:absolute;left:calc(var(--p)*1%);top:10px;width:53px;height:48px;transform:translateX(-50%);display:grid;place-items:center;z-index:2}
   .head svg{position:absolute;width:100%;height:100%;overflow:visible;filter:drop-shadow(2px 2px #171719)}
   .text{z-index:1;color:#171719;font:1000 16px/.85 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.08em;transform:rotate(-10deg) skew(-5deg);text-shadow:1px 1px #fff9e9}
   .slash{position:absolute;height:33px;width:86px;top:10px;left:calc(var(--p)*1%);transform:translateX(-80%);opacity:0;background:repeating-linear-gradient(0deg,transparent 0 5px,#161616 5px 6px,transparent 6px 10px);clip-path:polygon(0 10%,100% 42%,100% 58%,0 90%,31% 50%);pointer-events:none}
   input{position:absolute;left:0;right:0;top:14px;width:100%;height:45px;margin:0;opacity:0;cursor:ew-resize;z-index:5;accent-color:#d72b26}
   .stage:focus-within .track{outline:3px solid #d72b26;outline-offset:5px}
   .footer{display:flex;justify-content:space-between;align-items:center;font:700 10px monospace;color:#716153;letter-spacing:.06em}
   output{font:1000 22px/1 Impact,'Arial Black',system-ui,sans-serif;color:#171719;letter-spacing:-.03em}
   :host([disabled]){opacity:.5}:host([disabled]) input{cursor:default}@media(prefers-reduced-motion:reduce){.fill{transition:none!important}}
 </style><label><span class="label">Intensity</span><span class="stage"><span class="track"><span class="fill"></span><i class="hash"></i></span><span class="travel"><i class="slash" aria-hidden="true"></i><span class="head" aria-hidden="true"><svg viewBox="0 0 53 48"><path d="M7 11 19 10 24 1 31 10 44 6 43 16 51 25 44 30 48 43 34 39 26 47 19 37 6 40 9 29 1 22Z" fill="#ffe13d" stroke="#171719" stroke-width="2.6" stroke-linejoin="round"/></svg><span class="text">ZIP!</span></span></span><input type="range" min="0" max="100" step="1" value="40"></span><span class="footer"><span>0</span><output>40</output><span>100</span></span></label>`;
 let input=s.querySelector('input');input.oninput=e=>{let old=this.#v;this.#v=+input.value;this.#paint(true,this.#v>=old?1:-1);this.dispatchEvent(new Event('input',{bubbles:true,composed:true}))};input.onchange=()=>this.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
 }
 connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('value')?this.#clamp(Number(this.getAttribute('value'))):40;this.#v=this.#default;this.#ready=true}this.#paint(false)}
 attributeChangedCallback(name){if(name==='value'){this.#default=this.hasAttribute('value')?this.#clamp(Number(this.getAttribute('value'))):40;this.#v=this.#default}if(this.shadowRoot)this.#paint(false)}
 #clamp(v){return Number.isFinite(v)?Math.max(0,Math.min(100,Math.round(v))):40}
 get value(){return this.#v}set value(v){this.#v=this.#clamp(v);this.#paint(false)}
 formDisabledCallback(d){this.#paint(false,1,d)}formResetCallback(){this.value=this.#default}formStateRestoreCallback(v){this.value=Number(v)}
 #paint(animate,dir=1,disabled=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input'),v=this.#v;i.value=v;i.disabled=disabled;i.setAttribute('aria-label',this.getAttribute('label')||'Intensity');s.querySelector('.label').textContent=this.getAttribute('label')||'Intensity';s.querySelector('.stage').style.setProperty('--p',v);s.querySelector('output').textContent=v;s.querySelector('.text').textContent=v===0?'STOP':v===100?'MAX!':'ZIP!';this.#form.setFormValue(String(v));if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#anim?.cancel();this.#anim=s.querySelector('.text').animate([{transform:'rotate('+(-10-dir*15)+'deg) scale(.8,1.14)'},{transform:'rotate(-10deg) scale(1)'}],{duration:130,easing:'ease-out'});s.querySelector('.slash').animate([{opacity:.85,transform:'translateX('+(dir===1?'-80%':'-20%')+') scaleX('+dir+')'},{opacity:0,transform:'translateX('+(dir===1?'-80%':'-20%')+') scaleX('+dir+')'}],{duration:150})}}
}
if(!customElements.get('ink-slash-range'))customElements.define('ink-slash-range',InkSlashRange);
