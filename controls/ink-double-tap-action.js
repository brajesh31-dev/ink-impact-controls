/** Ink Double Tap Action — Brajesh Kumar, MIT; one file. */
export class InkDoubleTapAction extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#count=0;#armed=false;#timer=0;#anim;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;max-width:100%;font:14px system-ui,sans-serif;color:#171719}*{box-sizing:border-box}
 .wrap{display:grid;gap:6px;justify-items:center}
 button{width:172px;height:78px;position:relative;cursor:pointer;border:3px solid #171719;background:#fff9e9;box-shadow:3px 3px #171719;overflow:hidden;isolation:isolate;padding:0}
 .beat{position:absolute;width:65px;height:51px;top:9px;left:14px;display:grid;place-items:center;transform:rotate(-8deg);filter:drop-shadow(2px 2px #171719);transition:transform .25s,opacity .25s}
 .beat.two{left:auto;right:14px;transform:rotate(8deg) scale(.78);opacity:.45}
 .beat svg{position:absolute;width:100%;height:100%;overflow:visible}.beat span{position:relative;font:1000 19px/.9 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.07em}
 button[data-state=armed] .beat.one{transform:rotate(-13deg) scale(.85);opacity:.55}
 button[data-state=armed] .beat.two{transform:rotate(6deg) scale(1.1);opacity:1}
 button[data-state=done] .beat{opacity:1;transform:rotate(-5deg) scale(1.05)}button[data-state=done]{background:#fbe1d8}
 .bar{position:absolute;bottom:3px;left:6px;right:6px;text-align:center;font:700 10px monospace;color:#171719}
 button:focus-visible{outline:3px solid #d72b26;outline-offset:5px}button:disabled{opacity:.5;cursor:default}
 output{font:700 11px monospace;color:#695b50}
 @media(prefers-reduced-motion:reduce){.beat{transition:none!important}}
 </style><div class="wrap"><button type="button" data-state="idle" aria-label="Activate with two presses"><span class="beat one" aria-hidden="true"><svg viewBox="0 0 65 51"><path d="M7 9 23 8 30 1 39 10 58 6 56 19 64 27 54 35 58 48 41 44 30 50 24 39 7 44 10 29 1 22Z" fill="#ffe247" stroke="#171719" stroke-width="2"/></svg><span>TAP</span></span><span class="beat two" aria-hidden="true"><svg viewBox="0 0 65 51"><path d="M7 9 23 8 30 1 39 10 58 6 56 19 64 27 54 35 58 48 41 44 30 50 24 39 7 44 10 29 1 22Z" fill="#d72b26" stroke="#171719" stroke-width="2"/></svg><span style="color:white">BAM!</span></span><span class="bar">Two presses</span></button><output aria-live="polite">0 activations</output></div>`;s.querySelector('button').onclick=()=>{let b=s.querySelector('button');if(this.#armed){this.#armed=false;clearTimeout(this.#timer);this.#count++;b.dataset.state='done';b.querySelector('.bar').textContent='Activated';this.#paint();if(!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#anim?.cancel();this.#anim=s.querySelector('.beat.two').animate([{transform:'rotate(12deg) scale(.75)'},{transform:'rotate(-8deg) scale(1.28)',offset:.55},{transform:'rotate(-5deg) scale(1.05)'}],{duration:260})}this.dispatchEvent(new Event('change',{bubbles:true,composed:true}));this.dispatchEvent(new CustomEvent('ink-activate',{detail:{count:this.#count},bubbles:true,composed:true}))}else{this.#armed=true;b.dataset.state='armed';b.querySelector('.bar').textContent='Press again now';this.#timer=setTimeout(()=>this.#resetArm(),900)}}}
 connectedCallback(){this.#paint()}disconnectedCallback(){this.#resetArm()}attributeChangedCallback(){if(this.shadowRoot)this.#paint()}get value(){return this.#count}set value(v){if(Number.isInteger(v)&&v>=0&&v<=999){this.#count=v;this.#paint()}}formResetCallback(){this.#resetArm();this.value=0}formStateRestoreCallback(v){this.value=Number(v)}formDisabledCallback(d){if(d)this.#resetArm();this.#paint(d)}
 #resetArm(){clearTimeout(this.#timer);this.#armed=false;let b=this.shadowRoot.querySelector('button');b.dataset.state='idle';b.querySelector('.bar').textContent='Two presses'}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,b=s.querySelector('button');b.disabled=d||this.#count===999;b.setAttribute('aria-label',this.getAttribute('label')||'Activate with two presses');s.querySelector('output').textContent=this.#count+' activations';this.#form.setFormValue(String(this.#count))}
}
if(!customElements.get('ink-double-tap-action'))customElements.define('ink-double-tap-action',InkDoubleTapAction);
