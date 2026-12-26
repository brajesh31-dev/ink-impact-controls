/** Ink Sound Preference — Brajesh Kumar, MIT. Visual-only switch; no audio resource. */
export class InkSoundPreference extends HTMLElement{
 static formAssociated=true;static observedAttributes=['checked','disabled','label'];#form;#on=false;#default=false;#ready=false;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;max-width:100%;font:14px system-ui,sans-serif;color:#171719}*{box-sizing:border-box}
 label{display:flex;align-items:center;gap:10px;cursor:pointer}.panel{width:105px;height:64px;position:relative;flex:none;border:3px solid #151515;background:#fff8ea;box-shadow:3px 3px #151515;overflow:hidden;isolation:isolate}
 input{position:absolute;inset:0;width:100%;height:100%;opacity:0;margin:0;z-index:5;cursor:pointer}
 .waves{position:absolute;left:7px;top:8px;width:42px;height:42px;transform:scaleX(.22);transform-origin:left center;transition:transform .3s cubic-bezier(.2,1,.3,1);opacity:.45}
 .waves path{fill:none;stroke:#151515;stroke-width:3;stroke-linecap:round}
 .word{position:absolute;right:7px;top:13px;font:1000 23px/.85 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.08em;color:#171719;transform:rotate(-8deg) skew(-5deg);transition:transform .3s,color .24s;z-index:2;text-shadow:1px 1px #fff9e8}
 .strip{position:absolute;inset:0;background:#ffe33e;clip-path:polygon(0 0,0 0,0 100%,0 100%);transition:clip-path .3s}
 .panel[data-on=true] .strip{clip-path:polygon(0 0,88% 0,100% 100%,0 100%)}.panel[data-on=true] .waves{transform:scaleX(1);opacity:1}.panel[data-on=true] .word{transform:translateX(0) rotate(-12deg) scale(1.13);color:#d72b26}
 .panel[data-on=false] .word{transform:translateX(-16px) rotate(3deg) scale(.85)}
 input:focus-visible~.word{text-decoration:underline}.panel:focus-within{outline:3px solid #d72b26;outline-offset:4px}
 .label{font-weight:800}.state{display:block;font:700 10px monospace;color:#695b50;margin-top:3px;text-transform:uppercase}
 :host([disabled]) label{opacity:.5;cursor:default}@media(prefers-reduced-motion:reduce){.waves,.word,.strip{transition:none!important}}
 </style><label><span class="panel" data-on="false"><input type="checkbox" role="switch"><i class="strip" aria-hidden="true"></i><svg class="waves" viewBox="0 0 42 42" aria-hidden="true"><path d="M4 17h8l8-7v22l-8-7H4Zm21-4q8 8 0 16m5-21q13 13 0 26"/></svg><span class="word" aria-hidden="true">SHH</span></span><span><span class="label">Sound preference</span><span class="state" aria-hidden="true">Off</span></span></label>`;s.querySelector('input').onchange=e=>{this.#on=e.target.checked;this.#paint();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('checked');this.#on=this.#default;this.#ready=true}this.#paint()}attributeChangedCallback(name){if(name==='checked'){this.#default=this.hasAttribute('checked');this.#on=this.#default}if(this.shadowRoot)this.#paint()}get checked(){return this.#on}set checked(v){this.#on=!!v;this.#paint()}get value(){return this.#on?'sound':'quiet'}set value(v){this.checked=v==='sound'}formDisabledCallback(d){this.#paint(d)}formResetCallback(){this.checked=this.#default}formStateRestoreCallback(v){this.value=v}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input');i.checked=this.#on;i.disabled=d;i.setAttribute('aria-label',this.getAttribute('label')||'Sound preference');s.querySelector('.label').textContent=this.getAttribute('label')||'Sound preference';s.querySelector('.panel').dataset.on=String(this.#on);s.querySelector('.word').textContent=this.#on?'ON!':'SHH';s.querySelector('.state').textContent=this.#on?'On':'Off';this.#form.setFormValue(this.value)}
}
if(!customElements.get('ink-sound-preference'))customElements.define('ink-sound-preference',InkSoundPreference);
