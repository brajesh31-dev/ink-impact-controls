/** Ink Visibility Toggle — Brajesh Kumar, MIT; reveals ordinary consumer-provided content. */
export class InkVisibilityToggle extends HTMLElement{
 static formAssociated=true;static observedAttributes=['checked','disabled','label','text'];#form;#on=false;#default=false;#ready=false;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;width:min(265px,100%);font:14px system-ui,sans-serif;color:#171719}*{box-sizing:border-box}
 .shell{display:grid;gap:8px}.window{height:60px;position:relative;border:2px solid #151515;background:#fff9e9;overflow:hidden;display:grid;place-items:center}
 .content{position:relative;padding:6px;font:800 16px system-ui;color:#151515;text-align:center;overflow-wrap:anywhere;max-width:100%}
 .shutter{position:absolute;inset:0;background:#ffe13d;display:grid;place-items:center;border-right:3px solid #151515;transform:translateX(0);transition:transform .46s cubic-bezier(.16,.8,.2,1);isolation:isolate;pointer-events:none}
 .shutter::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(-45deg,transparent 0 7px,#17171944 7px 8px,transparent 8px 14px)}
 .word{z-index:1;font:1000 26px/.8 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.08em;transform:rotate(-8deg);text-shadow:2px 2px #fff9e9}
 .window[data-open=true] .shutter{transform:translateX(94%)}.window[data-open=true] .word{transform:rotate(-8deg) scale(.7)}
 button{padding:7px 12px;font:800 13px system-ui;border:2px solid #151515;background:#fff9e9;color:#151515;box-shadow:2px 2px #151515;cursor:pointer}
 button[aria-expanded=true]{background:#ffe13d}button:focus-visible{outline:3px solid #d72b26;outline-offset:4px}button:disabled{opacity:.5;cursor:default}
 @media(prefers-reduced-motion:reduce){.shutter{transition:none!important}}
 </style><div class="shell"><button type="button" aria-expanded="false" aria-controls="hidden-content">Reveal sample</button><div class="window" data-open="false"><div class="content" id="hidden-content" hidden></div><div class="shutter" aria-hidden="true"><span class="word">SHUT</span></div></div></div>`;s.querySelector('button').onclick=()=>{this.#on=!this.#on;this.#paint();this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}
 connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('checked');this.#on=this.#default;this.#ready=true}this.#paint()}attributeChangedCallback(name){if(name==='checked'){this.#default=this.hasAttribute('checked');this.#on=this.#default}if(this.shadowRoot)this.#paint()}get value(){return this.#on?'revealed':'hidden'}set value(v){this.#on=v==='revealed';this.#paint()}formDisabledCallback(d){this.#paint(d)}formResetCallback(){this.#on=this.#default;this.#paint()}formStateRestoreCallback(v){this.value=v}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,b=s.querySelector('button'),c=s.querySelector('.content');b.disabled=d;b.setAttribute('aria-expanded',String(this.#on));b.textContent=this.#on?'Hide '+(this.getAttribute('label')||'sample'):'Reveal '+(this.getAttribute('label')||'sample');c.hidden=!this.#on;c.textContent=this.getAttribute('text')||'A real disclosure.';s.querySelector('.window').dataset.open=String(this.#on);s.querySelector('.word').textContent=this.#on?'FWIP!':'SHUT';this.#form.setFormValue(this.value)}
}
if(!customElements.get('ink-visibility-toggle'))customElements.define('ink-visibility-toggle',InkVisibilityToggle);
