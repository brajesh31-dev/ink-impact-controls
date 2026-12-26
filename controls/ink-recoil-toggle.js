/** Ink Recoil Toggle — Brajesh Kumar, MIT; one file, no dependencies. */
export class InkRecoilToggle extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','checked','label'];#form;#on=false;#default=false;#ready=false;#anim;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;max-width:100%;color:#191919;font:14px system-ui,sans-serif}*{box-sizing:border-box}
 .frame{display:grid;justify-items:center;gap:7px}
 button{width:145px;height:84px;position:relative;overflow:hidden;border:3px solid #171719;box-shadow:3px 3px #171719;border-radius:2px;background:#fff8e7;cursor:pointer;isolation:isolate;padding:0}
 .speedlines{position:absolute;inset:0;background:repeating-conic-gradient(from -12deg,transparent 0deg 12deg,#171719 12deg 13deg,transparent 13deg 24deg);mask:radial-gradient(circle,transparent 0 32%,#000 85%);opacity:.14;transition:opacity .3s}
 .panel{position:absolute;inset:12px 10px;display:grid;place-items:center;transform:skew(-9deg) translateY(0);background:#ffe247;border:3px solid #171719;box-shadow:4px 4px #171719;transition:transform .25s cubic-bezier(.2,1,.3,1),background .2s}
 .word{font:1000 31px/.8 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.09em;transform:rotate(-8deg);text-shadow:2px 2px #fff7db}
 button[aria-pressed=true]{background:#ffe0d7}button[aria-pressed=true] .speedlines{opacity:.4}button[aria-pressed=true] .panel{background:#dc352f;transform:skew(-9deg) translateY(5px);box-shadow:1px 1px #171719}button[aria-pressed=true] .word{color:white;text-shadow:2px 2px #171719}
 button:focus-visible{outline:3px solid #d72b26;outline-offset:5px}button:disabled{opacity:.5;cursor:default}
 output{font:700 11px monospace;letter-spacing:.08em;color:#685b50}
 @media(prefers-reduced-motion:reduce){.panel,.speedlines{transition:none!important}}
 </style><div class="frame"><button type="button" aria-pressed="false"><i class="speedlines" aria-hidden="true"></i><span class="panel" aria-hidden="true"><span class="word">POW</span></span></button><output aria-live="polite"></output></div>`;s.querySelector('button').onclick=()=>{this.#on=!this.#on;this.#paint(true);this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('checked');this.#on=this.#default;this.#ready=true}this.#paint(false)}
 attributeChangedCallback(name){if(name==='checked'){this.#default=this.hasAttribute('checked');this.#on=this.#default}if(this.shadowRoot)this.#paint(false)}
 get checked(){return this.#on}set checked(v){this.#on=!!v;this.#paint(false)}get value(){return this.#on?'on':'off'}set value(v){this.checked=v==='on'||v===true}
 formDisabledCallback(d){this.#paint(false,d)}formResetCallback(){this.checked=this.#default}formStateRestoreCallback(v){this.value=v}
 #paint(animate,disabled=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,b=s.querySelector('button');b.disabled=disabled;b.setAttribute('aria-pressed',String(this.#on));b.setAttribute('aria-label',this.getAttribute('label')||'Power preference');s.querySelector('.word').textContent=this.#on?'POW!':'POP';s.querySelector('output').textContent=this.#on?'Engaged':'Released';this.#form.setFormValue(this.value);if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#anim?.cancel();this.#anim=s.querySelector('.word').animate(this.#on?[{transform:'rotate(-8deg) scale(1)'},{transform:'rotate(3deg) scale(1.26,.78)',offset:.42},{transform:'rotate(-12deg) scale(.91,1.15)',offset:.75},{transform:'rotate(-8deg) scale(1)'}]:[{transform:'rotate(-8deg) scale(1)'},{transform:'rotate(8deg) scale(.85,1.12)'},{transform:'rotate(-8deg) scale(1)'}],{duration:320,easing:'ease-out'})}}
}
if(!customElements.get('ink-recoil-toggle'))customElements.define('ink-recoil-toggle',InkRecoilToggle);
