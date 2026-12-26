/** Ink Snap Toggle — Brajesh Kumar, MIT. Single file, no dependencies. */
export class InkSnapToggle extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = ['checked','disabled','label'];
  #internals; #on = false; #default = false; #ready = false; #animation;
  constructor() {
    super(); this.#internals = this.attachInternals();
    const s = this.attachShadow({mode:'open'});
    s.innerHTML = `<style>
      :host{display:inline-block;max-width:100%;color:#171719;font:14px/1.3 system-ui,sans-serif;vertical-align:middle;--accent:#dc352f}
      *{box-sizing:border-box}label{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;cursor:pointer;min-width:0}
      .stage{width:142px;height:64px;position:relative;display:block;isolation:isolate}
      input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:5}
      .track{position:absolute;inset:13px 0;border:3px solid #171719;border-radius:2px;background:#fdf9ed;box-shadow:3px 3px #171719;overflow:hidden}
      .raster{position:absolute;inset:0;background:radial-gradient(circle,#171719 1px,transparent 1.3px) 0 0/6px 6px;opacity:.13;clip-path:polygon(50% 0,100% 0,100% 100%,50% 100%);transition:clip-path .24s}
      .stage[data-on=true] .track{background:#ffefe8}.stage[data-on=true] .raster{clip-path:polygon(0 0,50% 0,50% 100%,0 100%)}
      .thumb{position:absolute;left:5px;top:5px;width:60px;height:52px;display:grid;place-items:center;z-index:2;transform:translateX(0);transition:transform .29s cubic-bezier(.16,1.1,.32,1);pointer-events:none}
      .stage[data-on=true] .thumb{transform:translateX(71px)}
      .word{position:absolute;inset:0;display:grid;place-items:center;transform:rotate(-9deg) skew(-8deg);filter:drop-shadow(2px 3px 0 #171719)}
      .word svg{position:absolute;width:100%;height:100%;overflow:visible}
      .word span{position:relative;font:1000 17px/.9 'Arial Black',Impact,system-ui,sans-serif;letter-spacing:-.095em;color:#171719;text-shadow:1px 1px #fff80a}
      .stage[data-on=true] .word span{color:#fff;text-shadow:1px 1px #171719}
      .stage[data-on=true] .word path{fill:#dc352f}
      .trail{position:absolute;inset:3px 1px;pointer-events:none;z-index:1;opacity:0;background:repeating-linear-gradient(0deg,transparent 0 8px,#171719 8px 9px,transparent 9px 15px);clip-path:polygon(0 20%,88% 40%,100% 50%,88% 60%,0 80%,20% 50%)}
      .stage[data-on=false] .trail{transform:scaleX(-1)}
      input:focus-visible+.track{outline:3px solid #dc352f;outline-offset:5px}
      .caption{display:grid;gap:2px;min-width:0;font-weight:800;letter-spacing:-.02em}.state{font:700 10px/1.3 monospace;letter-spacing:.09em;color:#695c58;text-transform:uppercase}
      :host([disabled]) label{opacity:.5;cursor:default}:host([disabled]) input{cursor:default}
      @media(prefers-reduced-motion:reduce){.thumb,.raster{transition:none!important}}
      @media(max-width:300px){label{gap:8px;grid-template-columns:1fr}.stage{margin:0}}
    </style><label><span class="stage" data-on="false"><input type="checkbox" role="switch"><span class="track"><i class="raster"></i></span><i class="trail" aria-hidden="true"></i><span class="thumb" aria-hidden="true"><span class="word"><svg viewBox="0 0 60 52" aria-hidden="true"><path d="M6 10 17 10 20 1 29 10 40 5 43 13 58 13 52 23 60 32 49 34 48 46 35 42 26 51 21 43 6 46 9 34 0 25 9 20Z" fill="#fde342" stroke="#171719" stroke-width="2.4" stroke-linejoin="round"/></svg><span>KLIK</span></span></span></span><span class="caption"><span class="label">Enable</span><span class="state" aria-hidden="true">Off</span></span></label>`;
    s.querySelector('input').addEventListener('change', e => { this.#on=e.target.checked; this.#render(true); this.dispatchEvent(new Event('change',{bubbles:true,composed:true})); });
  }
  connectedCallback(){if(!this.#ready){this.#default=this.hasAttribute('checked');this.#on=this.#default;this.#ready=true;}this.#render(false)}
  attributeChangedCallback(name){if(name==='checked'){this.#default=this.hasAttribute('checked');this.#on=this.#default;}if(this.shadowRoot)this.#render(false)}
  get checked(){return this.#on} set checked(v){this.#on=!!v;this.#render(false)}
  get value(){return this.#on?'on':'off'} set value(v){this.checked=v==='on'||v===true}
  formDisabledCallback(disabled){this.#render(false,disabled)}
  formResetCallback(){this.checked=this.#default}
  formStateRestoreCallback(state){this.value=state}
  #render(animate, disabled=this.hasAttribute('disabled')||this.matches(':disabled')){
    const s=this.shadowRoot, input=s.querySelector('input'), stage=s.querySelector('.stage');input.checked=this.#on;input.disabled=disabled;input.setAttribute('aria-label',this.getAttribute('label')||'Enable');stage.dataset.on=String(this.#on);
    s.querySelector('.word span').textContent=this.#on?'KLAK!':'KLIK';s.querySelector('.label').textContent=this.getAttribute('label')||'Enable';s.querySelector('.state').textContent=this.#on?'On':'Off';this.#internals.setFormValue(this.value);
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#animation?.cancel();const dir=this.#on?1:-1;this.#animation=s.querySelector('.word').animate([{transform:'rotate('+(-9-dir*16)+'deg) skew(-8deg) scale(.77,1.13)'},{transform:'rotate('+(-9+dir*8)+'deg) skew(-8deg) scale(1.18,.89)',offset:.64},{transform:'rotate(-9deg) skew(-8deg) scale(1)'}],{duration:290,easing:'cubic-bezier(.2,.7,.3,1)'});s.querySelector('.trail').animate([{opacity:.8},{opacity:0}],{duration:260});}
  }
}
if(!customElements.get('ink-snap-toggle'))customElements.define('ink-snap-toggle',InkSnapToggle);
