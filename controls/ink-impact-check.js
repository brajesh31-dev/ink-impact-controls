/** Ink Impact Check — Brajesh Kumar, MIT. Standalone native form control. */
export class InkImpactCheck extends HTMLElement {
  static formAssociated=true;static observedAttributes=['checked','disabled','label'];#internals;#checked=false;#default=false;#ready=false;#anim;
  constructor(){super();this.#internals=this.attachInternals();let s=this.attachShadow({mode:'open'});
    s.innerHTML=`<style>
      :host{display:inline-block;max-width:100%;color:#161616;font:14px/1.3 system-ui,sans-serif;--red:#d72b26}*{box-sizing:border-box}
      label{display:flex;gap:13px;align-items:center;cursor:pointer}.box{width:68px;height:68px;position:relative;flex:none;isolation:isolate}
      input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:4}
      .paper{position:absolute;inset:12px;border:3px solid #161616;background:#fffbed;box-shadow:3px 3px #121212;display:grid;place-items:center;transform:rotate(-2deg)}
      .mark{position:absolute;inset:0;opacity:0;transition:opacity .17s;z-index:2;pointer-events:none}
      .mark svg{width:100%;height:100%;overflow:visible}
      .mark path{fill:none;stroke:#d72b26;stroke-width:8;stroke-linecap:square;stroke-linejoin:bevel;stroke-dasharray:70;stroke-dashoffset:70;transition:stroke-dashoffset .28s cubic-bezier(.1,.55,.3,1)}
      .sfx{position:absolute;right:-8px;top:1px;transform:rotate(-16deg) scale(.55);opacity:0;z-index:3;color:#d72b26;font:1000 17px/.8 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.07em;-webkit-text-stroke:1px #151515;text-shadow:1px 1px #fffbed;transition:transform .25s,opacity .2s;pointer-events:none}
      .box[data-checked=true] .mark{opacity:1}.box[data-checked=true] .mark path{stroke-dashoffset:0}.box[data-checked=true] .sfx{opacity:1;transform:rotate(-14deg) scale(1)}
      .box[data-checked=true] .paper{background:#fff4d0}
      .burst{position:absolute;inset:-6px;z-index:1;opacity:0;pointer-events:none}
      .burst svg{width:100%;height:100%;overflow:visible}.burst path{stroke:#161616;stroke-width:1.7;fill:none}
      input:focus-visible+.paper{outline:3px solid #d72b26;outline-offset:5px}
      .words{font-weight:800;letter-spacing:-.02em}.words small{display:block;font:700 10px monospace;letter-spacing:.08em;color:#716153;margin-top:4px}
      :host([disabled]) label{opacity:.5;cursor:default}
      @media(prefers-reduced-motion:reduce){.mark,.mark path,.sfx{transition:none!important}}
    </style><label><span class="box" data-checked="false"><input type="checkbox"><span class="paper"></span><span class="mark" aria-hidden="true"><svg viewBox="0 0 68 68"><path d="M14 35 27 49 55 17"/></svg></span><span class="burst" aria-hidden="true"><svg viewBox="0 0 80 80"><path d="m5 22 10 5m-9 14 10-2M24 7l4 11m15-14-2 12m20-2-8 9m20 5-12 5m13 16-13-3M24 70l4-10m16 15-1-14"/></svg></span><span class="sfx" aria-hidden="true">CHK!</span></span><span class="words"><span class="label">Mark complete</span><small aria-hidden="true">Unchecked</small></span></label>`;
    s.querySelector('input').onchange=e=>{this.#checked=e.target.checked;this.#paint(true);this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}
  }
  connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('checked');this.#checked=this.#default;this.#ready=true;}this.#paint(false)}
  attributeChangedCallback(name){if(name==='checked'){this.#default=this.hasAttribute('checked');this.#checked=this.#default}if(this.shadowRoot)this.#paint(false)}
  get checked(){return this.#checked}set checked(v){this.#checked=!!v;this.#paint(false)}get value(){return this.#checked?'checked':'unchecked'}set value(v){this.checked=v==='checked'||v===true}
  formDisabledCallback(d){this.#paint(false,d)}formResetCallback(){this.checked=this.#default}formStateRestoreCallback(v){this.value=v}
  #paint(animate,disabled=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('input'),box=s.querySelector('.box');i.checked=this.#checked;i.disabled=disabled;i.setAttribute('aria-label',this.getAttribute('label')||'Mark complete');box.dataset.checked=String(this.#checked);s.querySelector('.label').textContent=this.getAttribute('label')||'Mark complete';s.querySelector('small').textContent=this.#checked?'Checked':'Unchecked';this.#internals.setFormValue(this.value);if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#anim?.cancel();this.#anim=s.querySelector('.paper').animate(this.#checked?[{transform:'rotate(-2deg) scale(1)'},{transform:'rotate(-6deg) scale(.89)',offset:.3},{transform:'rotate(3deg) scale(1.08)',offset:.7},{transform:'rotate(-2deg) scale(1)'}]:[{transform:'rotate(-2deg) scale(1)'},{transform:'rotate(5deg) scale(.91)'},{transform:'rotate(-2deg) scale(1)'}],{duration:260});if(this.#checked)s.querySelector('.burst').animate([{opacity:1,transform:'scale(.6)'},{opacity:.7},{opacity:0,transform:'scale(1.2)'}],{duration:320});}}
}
if(!customElements.get('ink-impact-check'))customElements.define('ink-impact-check',InkImpactCheck);
