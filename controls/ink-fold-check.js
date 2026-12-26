/** Ink Fold Check — Brajesh Kumar, MIT; one module, no runtime dependencies. */
export class InkFoldCheck extends HTMLElement{
 static formAssociated=true;static observedAttributes=['checked','disabled','label'];#form;#checked=false;#default=false;#ready=false;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;color:#171719;font:14px system-ui,sans-serif;max-width:100%}*{box-sizing:border-box}
 label{display:flex;align-items:center;gap:14px;cursor:pointer}.fold{width:102px;height:70px;position:relative;perspective:260px;isolation:isolate;flex:none}
 input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:8}
 .base{position:absolute;inset:7px 3px;background:#fffbed;border:3px solid #171719;box-shadow:3px 3px #171719;display:grid;place-items:center;overflow:hidden}
 .base::before{content:'';position:absolute;inset:0;background:radial-gradient(circle,#171719 1px,transparent 1.4px) 0 0/6px 6px;opacity:.13}
 .base b{font:1000 23px/.85 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.07em;color:#d72b26;transform:rotate(-9deg);text-shadow:1px 1px #171719;position:relative}
 .flap{position:absolute;inset:7px 3px;background:#ffe247;border:3px solid #171719;display:grid;place-items:center;transform-origin:3px center;transform:rotateY(0deg);transition:transform .46s cubic-bezier(.2,.7,.3,1);backface-visibility:hidden;box-shadow:2px 2px #171719;z-index:2}
 .flap::after{content:'';position:absolute;right:-2px;top:-2px;width:21px;height:21px;background:linear-gradient(45deg,#fdf7ed 48%,#171719 49% 53%,transparent 54%);clip-path:polygon(0 0,100% 100%,100% 0);filter:drop-shadow(-1px 1px #171719)}
 .flap span{font:1000 18px/.9 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.06em;transform:rotate(-4deg)}
 .fold[data-checked=true] .flap{transform:rotateY(-168deg)}
 input:focus-visible+.base{outline:3px solid #d72b26;outline-offset:5px}
 .caption{font-weight:800}.state{display:block;margin-top:3px;color:#685b50;font:700 10px monospace;text-transform:uppercase;letter-spacing:.06em}:host([disabled]) label{opacity:.5;cursor:default}
 @media(prefers-reduced-motion:reduce){.flap{transition:none!important}}
 </style><label><span class="fold" data-checked="false"><input type="checkbox"><span class="base" aria-hidden="true"><b>CHK!</b></span><span class="flap" aria-hidden="true"><span>FLIP</span></span></span><span class="caption"><span class="title">Remember choice</span><span class="state" aria-hidden="true">Unchecked</span></span></label>`;s.querySelector('input').onchange=e=>{this.#checked=e.target.checked;this.#paint();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('checked');this.#checked=this.#default;this.#ready=true;}this.#paint()}
 attributeChangedCallback(name){if(name==='checked'){this.#default=this.hasAttribute('checked');this.#checked=this.#default}if(this.shadowRoot)this.#paint()}
 get checked(){return this.#checked}set checked(v){this.#checked=!!v;this.#paint()}get value(){return this.#checked?'checked':'unchecked'}set value(v){this.checked=v==='checked'||v===true}
 formDisabledCallback(d){this.#paint(d)}formResetCallback(){this.checked=this.#default}formStateRestoreCallback(v){this.value=v}
 #paint(disabled=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input');i.checked=this.#checked;i.disabled=disabled;i.setAttribute('aria-label',this.getAttribute('label')||'Remember choice');s.querySelector('.fold').dataset.checked=String(this.#checked);s.querySelector('.title').textContent=this.getAttribute('label')||'Remember choice';s.querySelector('.state').textContent=this.#checked?'Checked':'Unchecked';this.#form.setFormValue(this.value)}
}
if(!customElements.get('ink-fold-check'))customElements.define('ink-fold-check',InkFoldCheck);
