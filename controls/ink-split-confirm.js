/** Ink Split Confirm — Brajesh Kumar, MIT. No external resources. */
export class InkSplitConfirm extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled','label'];#form;#v='unset';#anim;
 constructor(){super();this.#form=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:inline-block;max-width:100%;font:14px system-ui,sans-serif;color:#151515}*{box-sizing:border-box}fieldset{border:0;margin:0;padding:0;min-width:0}legend{font-weight:800;margin-bottom:7px}
 .split{width:210px;max-width:100%;height:70px;position:relative;isolation:isolate;border:3px solid #151515;box-shadow:3px 3px #151515;display:grid;grid-template-columns:1fr 1fr;background:#fff9e9;overflow:hidden}
 .split::before{content:'';position:absolute;inset:0;opacity:.18;background:radial-gradient(circle,#171719 1px,transparent 1.3px) 0 0/7px 7px;pointer-events:none}
 label{position:relative;z-index:2;display:grid;place-items:center;cursor:pointer;font:1000 25px/.9 Impact,'Arial Black',system-ui,sans-serif;letter-spacing:-.06em;color:#151515}
 input{width:100%;height:100%;position:absolute;inset:0;margin:0;opacity:0;cursor:pointer;z-index:3}
 label .word{pointer-events:none;transform:rotate(-8deg) skew(-5deg);transition:transform .24s,color .24s;text-shadow:1px 1px #fffbed}
 label:has(input:checked) .word{color:#fff;text-shadow:2px 2px #171719;transform:rotate(-9deg) skew(-6deg) scale(1.17)}
 label:has(input:focus-visible){outline:3px solid #d72b26;outline-offset:-5px}
 .impact{position:absolute;inset:0;pointer-events:none;background:#d72b26;clip-path:polygon(0 0,45% 0,53% 100%,0 100%);opacity:0;transition:clip-path .32s,opacity .25s}
 .split[data-value=yes] .impact{opacity:1;clip-path:polygon(0 0,45% 0,53% 100%,0 100%)}.split[data-value=no] .impact{opacity:1;clip-path:polygon(45% 0,100% 0,100% 100%,53% 100%);background:#151515}
 .divider{position:absolute;top:-12px;left:49%;height:95px;background:#151515;width:3px;transform:rotate(-13deg);z-index:1}
 output{display:block;margin-top:9px;font:700 11px monospace;color:#695b50}
 :host([disabled]) .split{opacity:.5} @media(prefers-reduced-motion:reduce){.word,.impact{transition:none!important}}
 </style><fieldset><legend>Confirm choice</legend><div class="split" data-value="unset"><i class="impact" aria-hidden="true"></i><i class="divider" aria-hidden="true"></i><label><input type="radio" name="decision" value="yes"><span class="word">YES!</span></label><label><input type="radio" name="decision" value="no"><span class="word">NO!</span></label></div><output aria-live="polite">Not selected</output></fieldset>`;for(let i of s.querySelectorAll('input'))i.onchange=()=>{if(i.checked){this.#v=i.value;this.#paint(true);this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}}}
 connectedCallback(){this.#paint(false)}attributeChangedCallback(){if(this.shadowRoot)this.#paint(false)}get value(){return this.#v}set value(v){if(['unset','yes','no'].includes(v)){this.#v=v;this.#paint(false)}}formDisabledCallback(d){this.#paint(false,d)}formResetCallback(){this.value='unset'}formStateRestoreCallback(v){this.value=v}
 #paint(animate,disabled=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,v=this.value;s.querySelector('legend').textContent=this.getAttribute('label')||'Confirm choice';s.querySelector('.split').dataset.value=v;for(let i of s.querySelectorAll('input')){i.checked=i.value===v;i.disabled=disabled}s.querySelector('output').textContent=v==='unset'?'Not selected':v==='yes'?'Yes selected':'No selected';this.#form.setFormValue(v);if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){this.#anim?.cancel();this.#anim=s.querySelector('input:checked + .word').animate([{transform:'rotate(-14deg) scale(.7,1.3)'},{transform:'rotate(-4deg) scale(1.3,.9)',offset:.65},{transform:'rotate(-9deg) skew(-6deg) scale(1.17)'}],{duration:270,easing:'ease-out'})}}
}
if(!customElements.get('ink-split-confirm'))customElements.define('ink-split-confirm',InkSplitConfirm);
