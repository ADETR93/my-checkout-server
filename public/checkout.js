(function(){
"use strict";
var R=document.getElementById("sc-root");if(!R)return;
var API=R.dataset.api||"",STORE=R.dataset.store||"",COUNTRY=R.dataset.country||"GB",SHOP=R.dataset.shop||"";

/* ── CSS ── */
var st=document.createElement("style");
st.textContent=`
/* hide shopify theme chrome on checkout page */
.template-page.template-suffix-checkout #shopify-section-header,
.template-page.template-suffix-checkout #shopify-section-footer,
.template-page.template-suffix-checkout .announcement-bar,
.template-page.template-suffix-checkout header,
.template-page.template-suffix-checkout footer,
.template-page.template-suffix-checkout .shopify-section--header,
.template-page.template-suffix-checkout .shopify-section--footer,
.template-page.template-suffix-checkout .section-header,
.template-page.template-suffix-checkout .section-footer{display:none!important}
.template-page.template-suffix-checkout main,.template-page.template-suffix-checkout .main-content,.template-page.template-suffix-checkout .page-width,.template-page.template-suffix-checkout [class*="page-width"],.template-page.template-suffix-checkout .shopify-section{max-width:100%!important;width:100%!important;padding-left:0!important;padding-right:0!important;margin:0!important}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
#sc-root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#333;line-height:1.5;-webkit-font-smoothing:antialiased;max-width:100vw!important;width:100vw!important;position:relative!important;left:50%!important;transform:translateX(-50%)!important;margin-left:0!important;margin-right:0!important;padding:0!important}
#sc-root *{box-sizing:border-box}
.sc-wrap{max-width:1100px;margin:0 auto;display:flex;flex-wrap:nowrap;min-height:100vh}
/* header */
.sc-hdr{width:100%;display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:1px solid #e5e5e5;background:#fff}
.sc-hdr-left{font-size:18px;font-weight:700;color:#1a1a1a}
.sc-hdr-right{display:flex;align-items:center;gap:10px;font-size:14px;color:#555}
.sc-hdr-right svg{flex-shrink:0}
/* columns */
.sc-left{flex:0 0 58%;max-width:58%;padding:24px 32px 40px;background:#fff}
.sc-right{flex:0 0 42%;max-width:42%;padding:24px 32px 40px;background:#fafafa;border-left:1px solid #e5e5e5}
/* express checkout */
.sc-express{margin-bottom:24px}
.sc-express-title{font-size:14px;font-weight:600;color:#333;margin-bottom:12px}
.sc-express-btns{display:flex;gap:8px;flex-wrap:wrap}
.sc-express-btns>div{flex:1;min-width:0}
.sc-express-or{display:flex;align-items:center;gap:12px;margin:20px 0;color:#888;font-size:13px}
.sc-express-or::before,.sc-express-or::after{content:"";flex:1;height:1px;background:#ddd}
#sc-express-mount{min-height:44px}
/* numbered sections */
.sc-sec{margin-bottom:24px}
.sc-sec-hdr{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.sc-num{width:24px;height:24px;border-radius:50%;background:#1a1a1a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
.sc-sec-title{font-size:16px;font-weight:600;color:#1a1a1a}
/* form fields */
.sc-field{margin-bottom:12px}
.sc-field label{display:block;font-size:13px;font-weight:500;color:#555;margin-bottom:4px}
.sc-field input,.sc-field select{width:100%;padding:10px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;color:#333;background:#fff;outline:none;transition:border .2s}
.sc-field input:focus,.sc-field select:focus{border-color:#1a1a1a}
.sc-row{display:flex;gap:12px}
.sc-row .sc-field{flex:1}
/* shipping method */
.sc-ship-box{border:1px solid #d1d5db;border-radius:6px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;background:#f9fafb}
.sc-ship-box span:first-child{font-size:14px;color:#333}
.sc-ship-box span:last-child{font-size:14px;font-weight:600;color:#1a1a1a}
/* payment */
.sc-pay-secure{display:flex;align-items:center;gap:6px;font-size:13px;color:#555;margin-bottom:14px}
.sc-cc-opt{border:2px solid #1a1a1a;border-radius:8px;padding:14px 16px;margin-bottom:12px}
.sc-cc-top{display:flex;align-items:center;justify-content:space-between}
.sc-cc-left{display:flex;align-items:center;gap:8px}
.sc-cc-radio{width:18px;height:18px;border-radius:50%;border:2px solid #1a1a1a;display:flex;align-items:center;justify-content:center}
.sc-cc-radio-dot{width:10px;height:10px;border-radius:50%;background:#1a1a1a}
.sc-cc-label{font-size:14px;font-weight:500;color:#333}
.sc-cc-brands{display:flex;gap:4px;align-items:center}
.sc-cc-brands img,.sc-cc-brands svg{height:24px}
.sc-cc-fields{margin-top:14px;padding-top:14px;border-top:1px solid #eee}
.sc-cc-fields .sc-field{margin-bottom:10px}
#sc-card-num,#sc-card-exp,#sc-card-cvc{padding:10px 12px;border:1px solid #d1d5db;border-radius:6px;background:#fff;min-height:42px}
/* billing */
.sc-bill-title{font-size:14px;font-weight:600;color:#333;margin-bottom:10px}
.sc-bill-opt{border:1px solid #d1d5db;border-radius:8px;overflow:hidden;margin-bottom:12px}
.sc-bill-row{padding:12px 16px;display:flex;align-items:center;gap:10px;cursor:pointer;transition:background .15s}
.sc-bill-row:first-child{border-bottom:1px solid #d1d5db}
.sc-bill-row.active{background:#f3f4f6}
.sc-bill-row input[type=radio]{accent-color:#1a1a1a;width:16px;height:16px}
.sc-bill-row label{font-size:14px;color:#333;cursor:pointer}
.sc-bill-fields{display:none;padding:0 16px 16px}
.sc-bill-fields.show{display:block}
/* pay button */
.sc-pay-btn{width:100%;padding:16px;background:#1a1a1a;color:#fff;border:none;border-radius:8px;font-size:16px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:opacity .2s;margin-top:8px}
.sc-pay-btn:hover{opacity:.9}
.sc-pay-btn:disabled{opacity:.5;cursor:not-allowed}
.sc-pay-note{text-align:center;font-size:12px;color:#888;margin-top:12px;line-height:1.6}
/* errors */
.sc-err{background:#fef2f2;border:1px solid #fca5a5;color:#b91c1c;padding:10px 14px;border-radius:6px;font-size:13px;margin-bottom:14px;display:none}
/* order summary sidebar */
.sc-os-title{font-size:18px;font-weight:700;color:#1a1a1a;margin-bottom:16px}
.sc-items{margin-bottom:20px}
.sc-item{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid #eee;align-items:center}
.sc-item:last-child{border-bottom:none}
.sc-item-img{width:64px;height:64px;border-radius:8px;border:1px solid #e5e5e5;object-fit:cover;position:relative;background:#f5f5f5;overflow:hidden;flex-shrink:0}
.sc-item-img img{width:100%;height:100%;object-fit:cover}
.sc-item-badge{position:absolute;top:-6px;right:-6px;background:#555;color:#fff;font-size:11px;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600}
.sc-item-info{flex:1;min-width:0}
.sc-item-name{font-size:14px;font-weight:500;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sc-item-var{font-size:12px;color:#888}
.sc-item-price{font-size:14px;font-weight:600;color:#1a1a1a;text-align:right;white-space:nowrap}
/* totals */
.sc-totals{border-top:1px solid #e5e5e5;padding-top:14px}
.sc-total-row{display:flex;justify-content:space-between;padding:4px 0;font-size:14px;color:#555}
.sc-total-row.final{font-size:18px;font-weight:700;color:#1a1a1a;padding-top:12px;margin-top:8px;border-top:1px solid #e5e5e5}
/* trust badges */
.sc-trust{margin-top:24px;display:flex;flex-direction:column;gap:10px}
.sc-trust-item{display:flex;align-items:center;gap:10px;font-size:13px;color:#555}
.sc-trust-icon{width:28px;height:28px;border-radius:50%;background:#e6f4ea;display:flex;align-items:center;justify-content:center;flex-shrink:0}
/* footer */
.sc-footer{width:100%;border-top:1px solid #e5e5e5;padding:16px 24px;background:#fafafa;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px}
.sc-footer a{font-size:12px;color:#888;text-decoration:underline}
.sc-footer a:hover{color:#555}
/* done overlay */
.sc-done{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(255,255,255,.95);z-index:9999;justify-content:center;align-items:center;flex-direction:column;text-align:center;padding:20px}
.sc-done h2{font-size:28px;color:#1a1a1a;margin-bottom:8px}
.sc-done p{font-size:16px;color:#555}
.sc-done.show{display:flex}
/* empty */
.sc-empty{text-align:center;padding:60px 20px;font-size:16px;color:#888}
/* responsive */
@media(max-width:768px){
 .sc-wrap{flex-direction:column;flex-wrap:wrap}
 .sc-left,.sc-right{flex:1 1 100%!important;max-width:100%!important;padding:20px 16px}
 .sc-right{border-left:none;border-top:1px solid #e5e5e5}
 .sc-row{flex-direction:column;gap:0}
 .sc-hdr{padding:12px 16px}
}
`;
document.head.appendChild(st);

/* ── SVG icons ── */
var LOCK_GREEN='<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="#16a34a"/><path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="#16a34a" stroke-width="1.5" fill="none"/></svg>';
var LOCK_WHITE='<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="#fff"/><path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="#fff" stroke-width="1.5" fill="none"/></svg>';
var BAG_ICON='<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M6 6V4.5a3 3 0 016 0V6" stroke="#555" stroke-width="1.3"/><rect x="3" y="6" width="12" height="10" rx="1.5" stroke="#555" stroke-width="1.3" fill="none"/></svg>';
var CHECK_GREEN='<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="8" fill="#16a34a"/><path d="M5 8.2l2 2 4-4.4" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var SHIELD_ICON='<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1L2 3.5V6.5C2 9.5 4 12 7 13c3-1 5-3.5 5-6.5V3.5L7 1z" stroke="#555" stroke-width="1.2" fill="none"/></svg>';
var VISA_SVG='<svg width="36" height="24" viewBox="0 0 36 24" fill="none"><rect width="36" height="24" rx="3" fill="#f0f0f0"/><path d="M14.5 15.5h-2.2l1.4-8.5h2.2l-1.4 8.5zm5.6-8.3c-.4-.2-1.1-.3-2-.3-2.2 0-3.7 1.1-3.7 2.8 0 1.2 1.1 1.9 2 2.3.9.4 1.2.7 1.2 1.1 0 .6-.7.9-1.4.9-.9 0-1.4-.1-2.2-.5l-.3-.1-.3 2c.5.3 1.5.5 2.5.5 2.3 0 3.8-1.1 3.8-2.9 0-1-.6-1.7-1.9-2.3-.8-.4-1.3-.7-1.3-1.1 0-.4.4-.8 1.3-.8.7 0 1.3.1 1.7.3l.2.1.4-1.9zm5.5.2h-1.7c-.5 0-.9.2-1.1.7l-3.1 7.4h2.2l.4-1.2h2.7l.3 1.2h2l-1.7-8.1zm-2.6 5.2l1.1-3 .6 3h-1.7zM12.1 7l-2 5.8-.2-1.1c-.4-1.3-1.6-2.8-2.9-3.5l1.9 7.3h2.2l3.3-8.5h-2.3z" fill="#1a1f71"/><path d="M8.3 7H5l0 .2c2.6.7 4.4 2.3 5.1 4.2L9.4 7.7c-.1-.5-.5-.7-1.1-.7z" fill="#f9a533"/></svg>';
var MC_SVG='<svg width="36" height="24" viewBox="0 0 36 24" fill="none"><rect width="36" height="24" rx="3" fill="#f0f0f0"/><circle cx="14" cy="12" r="6" fill="#eb001b"/><circle cx="22" cy="12" r="6" fill="#f79e1b"/><path d="M18 7.5a6 6 0 010 9 6 6 0 000-9z" fill="#ff5f00"/></svg>';
var AMEX_SVG='<svg width="36" height="24" viewBox="0 0 36 24" fill="none"><rect width="36" height="24" rx="3" fill="#2e77bc"/><text x="18" y="14" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff" font-family="Arial">AMEX</text></svg>';

/* ── HTML ── */
R.innerHTML=`
<div class="sc-wrap">
 <div class="sc-hdr">
  <div class="sc-hdr-left">${SHOP||"Store"}</div>
  <div class="sc-hdr-right">${LOCK_GREEN}<span>Secure checkout</span>${BAG_ICON}</div>
 </div>
 <div class="sc-left">
  <!-- Express checkout -->
  <div class="sc-express">
   <div class="sc-express-title">Express checkout</div>
   <div id="sc-express-mount"></div>
   <div class="sc-express-or">OR</div>
  </div>
  <div id="sc-err" class="sc-err"></div>
  <!-- 1 Contact -->
  <div class="sc-sec">
   <div class="sc-sec-hdr"><div class="sc-num">1</div><div class="sc-sec-title">Contact</div></div>
   <div class="sc-field"><label>Email</label><input type="email" id="sc-email" placeholder="Email address" autocomplete="email"></div>
  </div>
  <!-- 2 Delivery -->
  <div class="sc-sec">
   <div class="sc-sec-hdr"><div class="sc-num">2</div><div class="sc-sec-title">Delivery</div></div>
   <div class="sc-field"><label>Country / Region</label><select id="sc-country" autocomplete="country"></select></div>
   <div class="sc-row">
    <div class="sc-field"><label>First name</label><input id="sc-first" placeholder="First name" autocomplete="given-name"></div>
    <div class="sc-field"><label>Last name</label><input id="sc-last" placeholder="Last name" autocomplete="family-name"></div>
   </div>
   <div class="sc-field"><label>Address</label><input id="sc-addr" placeholder="Address" autocomplete="address-line1"></div>
   <div class="sc-field"><label>Apartment, suite, etc. (optional)</label><input id="sc-addr2" placeholder="Apartment, suite, etc." autocomplete="address-line2"></div>
   <div class="sc-row">
    <div class="sc-field"><label>City</label><input id="sc-city" placeholder="City" autocomplete="address-level2"></div>
    <div class="sc-field"><label>Postal code</label><input id="sc-zip" placeholder="Postal code" autocomplete="postal-code"></div>
   </div>
   <div class="sc-field"><label>Phone (optional)</label><input id="sc-phone" type="tel" placeholder="Phone" autocomplete="tel"></div>
  </div>
  <!-- 3 Shipping method -->
  <div class="sc-sec">
   <div class="sc-sec-hdr"><div class="sc-num">3</div><div class="sc-sec-title">Shipping method</div></div>
   <div class="sc-ship-box"><span>Free shipping</span><span>Free</span></div>
  </div>
  <!-- 4 Payment -->
  <div class="sc-sec">
   <div class="sc-sec-hdr"><div class="sc-num">4</div><div class="sc-sec-title">Payment</div></div>
   <div class="sc-pay-secure">${SHIELD_ICON} All transactions are secure and encrypted</div>
   <div class="sc-cc-opt">
    <div class="sc-cc-top">
     <div class="sc-cc-left"><div class="sc-cc-radio"><div class="sc-cc-radio-dot"></div></div><span class="sc-cc-label">Credit card</span></div>
     <div class="sc-cc-brands">${VISA_SVG}${MC_SVG}${AMEX_SVG}</div>
    </div>
    <div class="sc-cc-fields">
     <div class="sc-field"><label>Card number</label><div id="sc-card-num"></div></div>
     <div class="sc-row">
      <div class="sc-field"><label>Expiration date</label><div id="sc-card-exp"></div></div>
      <div class="sc-field"><label>Security code</label><div id="sc-card-cvc"></div></div>
     </div>
    </div>
   </div>
   <!-- billing -->
   <div class="sc-bill-title">Billing address</div>
   <div class="sc-bill-opt">
    <div class="sc-bill-row active" data-v="same"><input type="radio" name="sc-bill" id="sc-bill-same" checked><label for="sc-bill-same">Same as shipping address</label></div>
    <div class="sc-bill-row" data-v="diff"><input type="radio" name="sc-bill" id="sc-bill-diff"><label for="sc-bill-diff">Use a different billing address</label></div>
   </div>
   <div id="sc-bill-fields" class="sc-bill-fields">
    <div class="sc-field"><label>Country / Region</label><select id="sc-bcountry" autocomplete="country"></select></div>
    <div class="sc-row">
     <div class="sc-field"><label>First name</label><input id="sc-bfirst" placeholder="First name"></div>
     <div class="sc-field"><label>Last name</label><input id="sc-blast" placeholder="Last name"></div>
    </div>
    <div class="sc-field"><label>Address</label><input id="sc-baddr" placeholder="Address"></div>
    <div class="sc-field"><label>Apartment, suite, etc. (optional)</label><input id="sc-baddr2" placeholder="Apartment, suite, etc."></div>
    <div class="sc-row">
     <div class="sc-field"><label>City</label><input id="sc-bcity" placeholder="City"></div>
     <div class="sc-field"><label>Postal code</label><input id="sc-bzip" placeholder="Postal code"></div>
    </div>
   </div>
  </div>
  <button class="sc-pay-btn" id="sc-pay">${LOCK_WHITE} Pay now</button>
  <p class="sc-pay-note">Your payment is processed securely by Stripe.<br>We never see or store your card details.</p>
 </div>
 <!-- Right: Order Summary -->
 <div class="sc-right">
  <div class="sc-os-title">Order summary</div>
  <div id="sc-items" class="sc-items"></div>
  <div id="sc-totals" class="sc-totals"></div>
  <div class="sc-trust">
   <div class="sc-trust-item"><div class="sc-trust-icon">${CHECK_GREEN}</div><span>SSL encrypted checkout</span></div>
   <div class="sc-trust-item"><div class="sc-trust-icon">${CHECK_GREEN}</div><span>Payments secured by Stripe</span></div>
   <div class="sc-trust-item"><div class="sc-trust-icon">${CHECK_GREEN}</div><span>Your data is protected</span></div>
  </div>
 </div>
 <div class="sc-footer">
  <a href="/policies/privacy-policy">Privacy policy</a>
  <a href="/policies/refund-policy">Refund policy</a>
  <a href="/policies/terms-of-service">Terms of service</a>
  <a href="/policies/shipping-policy">Shipping policy</a>
  <a href="/pages/contact">Contact</a>
 </div>
</div>
<div class="sc-done" id="sc-done"><h2>Thank you for your order!</h2><p>You will receive a confirmation email shortly.</p></div>
<div class="sc-empty" id="sc-empty" style="display:none"><p>Your cart is empty.</p></div>
`;

/* ── State ── */
var cart=[],cfg=null,fmt={cur:"GBP",loc:"en-GB"},sJ=null,sK="",els=null,pe=null,cE=null,cC=null,exE=null,exEl=null,BN=false,lI=null;

/* ── Helpers ── */
function $(v,c){c=c||fmt.cur;return(v/100).toLocaleString(fmt.loc,{style:"currency",currency:c})}
function sE(m){var e=document.getElementById("sc-err");if(e){e.textContent=m;e.style.display="block";e.scrollIntoView({behavior:"smooth",block:"center"})}}
function cE2(){var e=document.getElementById("sc-err");if(e)e.style.display="none"}
function sO(pi){try{sessionStorage.setItem("sc_order",JSON.stringify({id:pi,items:cart,total:tM()}))}catch(e){}}
function sD(){var d=document.getElementById("sc-done");if(d)d.classList.add("show")}
function sC(){return 0}/* always free */
function tM(){var s=0;cart.forEach(function(i){s+=i.price*i.qty});return s+sC()}
function rT(){var el=document.getElementById("sc-totals");if(!el)return;var sub=0;cart.forEach(function(i){sub+=i.price*i.qty});
el.innerHTML='<div class="sc-total-row"><span>Subtotal</span><span>'+$(sub)+'</span></div><div class="sc-total-row"><span>Shipping</span><span>Free</span></div><div class="sc-total-row final"><span>Total</span><span>'+$(sub)+'</span></div>'}
function rI(){var el=document.getElementById("sc-items");if(!el)return;el.innerHTML="";
cart.forEach(function(i){var d=document.createElement("div");d.className="sc-item";
var imgUrl=i.image||"";
d.innerHTML='<div class="sc-item-img">'+(imgUrl?'<img src="'+imgUrl+'" alt="">':'')+'<div class="sc-item-badge">'+i.qty+'</div></div><div class="sc-item-info"><div class="sc-item-name">'+i.title+'</div>'+(i.variant?'<div class="sc-item-var">'+i.variant+'</div>':'')+'</div><div class="sc-item-price">'+$(i.price*i.qty)+'</div>';
el.appendChild(d)})}
function sEm(){document.getElementById("sc-empty").style.display="block";
var l=document.querySelector(".sc-left");if(l)l.style.display="none";
var r=document.querySelector(".sc-right");if(r)r.style.display="none"}
function fC(sel,def){if(!sel)return;var cs=["GB","US","CA","AU","IE","NZ","DE","FR","ES","IT","NL","BE","AT","CH","SE","NO","DK","FI","PT","PL","CZ","RO","HU","BG","HR","SI","SK","LT","LV","EE","MT","CY","LU","GR","JP","KR","SG","HK","MY","PH","TH","IN","AE","SA","ZA","BR","MX","AR","CL","CO"];
var nm={"GB":"United Kingdom","US":"United States","CA":"Canada","AU":"Australia","IE":"Ireland","NZ":"New Zealand","DE":"Germany","FR":"France","ES":"Spain","IT":"Italy","NL":"Netherlands","BE":"Belgium","AT":"Austria","CH":"Switzerland","SE":"Sweden","NO":"Norway","DK":"Denmark","FI":"Finland","PT":"Portugal","PL":"Poland","CZ":"Czech Republic","RO":"Romania","HU":"Hungary","BG":"Bulgaria","HR":"Croatia","SI":"Slovenia","SK":"Slovakia","LT":"Lithuania","LV":"Latvia","EE":"Estonia","MT":"Malta","CY":"Cyprus","LU":"Luxembourg","GR":"Greece","JP":"Japan","KR":"South Korea","SG":"Singapore","HK":"Hong Kong","MY":"Malaysia","PH":"Philippines","TH":"Thailand","IN":"India","AE":"United Arab Emirates","SA":"Saudi Arabia","ZA":"South Africa","BR":"Brazil","MX":"Mexico","AR":"Argentina","CL":"Chile","CO":"Colombia"};
cs.forEach(function(c){var o=document.createElement("option");o.value=c;o.textContent=nm[c]||c;if(c===def)o.selected=true;sel.appendChild(o)})}

/* ── Stripe ── */
function lSJ(cb){if(sJ)return cb();if(document.querySelector('script[src*="js.stripe.com"]'))return setTimeout(function(){if(window.Stripe)cb()},200);
var s=document.createElement("script");s.src="https://js.stripe.com/v3/";s.onload=cb;document.head.appendChild(s)}
function iE(){if(!sJ)return;els=sJ.elements();
var style={base:{fontSize:"14px",color:"#333","::placeholder":{color:"#aaa"}},invalid:{color:"#b91c1c"}};
pe=els.create("cardNumber",{style:style});pe.mount("#sc-card-num");
cE=els.create("cardExpiry",{style:style});cE.mount("#sc-card-exp");
cC=els.create("cardCvc",{style:style});cC.mount("#sc-card-cvc")}
function iEx(){if(!sJ||!cart.length)return;
var amt=tM();if(amt<1)return;
try{exE=sJ.elements({mode:"payment",amount:amt,currency:fmt.cur.toLowerCase(),paymentMethodTypes:["card"]});
exEl=exE.create("expressCheckout",{buttonType:{applePay:"buy",googlePay:"buy"}});
exEl.on("ready",function(e){if(!e.availablePaymentMethods)document.querySelector(".sc-express").style.display="none"});
exEl.on("confirm",function(){handlePay(true)});
exEl.mount("#sc-express-mount")}catch(e){document.querySelector(".sc-express").style.display="none"}}

/* ── Config ── */
function aC(c){if(!c)return;cfg=c;if(c.stripe_pk)sK=c.stripe_pk;if(c.currency){fmt.cur=c.currency;fmt.loc=c.locale||fmt.loc}}
function lC(cb){var ck="sc_cfg_"+STORE;try{var c=JSON.parse(localStorage.getItem(ck));if(c&&Date.now()-c._t<36e5){aC(c);return cb()}}catch(e){}
fetch(API+"/config?store="+STORE).then(function(r){return r.json()}).then(function(d){d._t=Date.now();try{localStorage.setItem(ck,JSON.stringify(d))}catch(e){}aC(d);cb()}).catch(function(){cb()})}

/* ── Lead capture ── */
var ldT=null;
function sLd(){var em=(document.getElementById("sc-email")||{}).value;if(!em||!em.includes("@"))return;
fetch(API+"/lead",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:em,store:STORE,items:cart,total:tM()})}).catch(function(){})}
function schL(){clearTimeout(ldT);ldT=setTimeout(sLd,5e3)}

/* ── Billing toggle ── */
function bD(){var rows=document.querySelectorAll(".sc-bill-row");var bf=document.getElementById("sc-bill-fields");
rows.forEach(function(r){r.addEventListener("click",function(){rows.forEach(function(x){x.classList.remove("active");x.querySelector("input").checked=false});
r.classList.add("active");r.querySelector("input").checked=true;
if(r.dataset.v==="diff"){bf.classList.add("show")}else{bf.classList.remove("show")}})})}

/* ── Payment ── */
function handlePay(isExpress){
 var btn=document.getElementById("sc-pay");
 if(!isExpress){btn.disabled=true;btn.innerHTML=LOCK_WHITE+' Processing...';}
 cE2();
 var em=(document.getElementById("sc-email")||{}).value||"";
 if(!em){sE("Please enter your email.");if(!isExpress){btn.disabled=false;btn.innerHTML=LOCK_WHITE+' Pay now';}return}
 var fn=(document.getElementById("sc-first")||{}).value||"";
 var ln=(document.getElementById("sc-last")||{}).value||"";
 var a1=(document.getElementById("sc-addr")||{}).value||"";
 var ci=(document.getElementById("sc-city")||{}).value||"";
 var zp=(document.getElementById("sc-zip")||{}).value||"";
 var co=(document.getElementById("sc-country")||{}).value||COUNTRY;
 var ph=(document.getElementById("sc-phone")||{}).value||"";
 if(!fn||!ln||!a1||!ci||!zp){sE("Please fill in all required delivery fields.");if(!isExpress){btn.disabled=false;btn.innerHTML=LOCK_WHITE+' Pay now';}return}

 var bd={email:em,name:fn+" "+ln,address:{line1:a1,line2:(document.getElementById("sc-addr2")||{}).value||"",city:ci,postal_code:zp,country:co},phone:ph,items:cart.map(function(i){return{title:i.title,qty:i.qty,price:i.price,variant_id:i.variant_id||""}}),store:STORE,currency:fmt.cur};

 /* billing */
 var bSame=document.getElementById("sc-bill-same");
 if(bSame&&!bSame.checked){bd.billing={name:((document.getElementById("sc-bfirst")||{}).value||"")+" "+((document.getElementById("sc-blast")||{}).value||""),address:{line1:(document.getElementById("sc-baddr")||{}).value||"",line2:(document.getElementById("sc-baddr2")||{}).value||"",city:(document.getElementById("sc-bcity")||{}).value||"",postal_code:(document.getElementById("sc-bzip")||{}).value||"",country:(document.getElementById("sc-bcountry")||{}).value||co}}}

 fetch(API+"/create-payment-intent",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(bd)})
 .then(function(r){return r.json()})
 .then(function(d){
  if(d.error){sE(d.error);if(!isExpress){btn.disabled=false;btn.innerHTML=LOCK_WHITE+' Pay now';}return}
  lI=d;sO(d.id);
  if(isExpress){
   exE.submit({clientSecret:d.clientSecret}).then(function(r){if(r.error){sE(r.error.message)}else{sD()}})
  }else{
   sJ.confirmCardPayment(d.clientSecret,{payment_method:{card:pe,billing_details:{name:bd.billing?bd.billing.name:bd.name,email:em,address:bd.billing?bd.billing.address:bd.address}},return_url:window.location.href}).then(function(r){
    if(r.error){sE(r.error.message);btn.disabled=false;btn.innerHTML=LOCK_WHITE+' Pay now'}
    else if(r.paymentIntent&&r.paymentIntent.status==="succeeded"){sD()}
    else if(r.paymentIntent&&r.paymentIntent.status==="requires_action"){/* 3DS handled by Stripe */}
    else{btn.disabled=false;btn.innerHTML=LOCK_WHITE+' Pay now'}
   })}
 }).catch(function(e){sE("Something went wrong. Please try again.");if(!isExpress){btn.disabled=false;btn.innerHTML=LOCK_WHITE+' Pay now';}})}

/* ── Return from 3DS ── */
function chkReturn(){var u=new URLSearchParams(window.location.search);var pi=u.get("payment_intent");var cs=u.get("payment_intent_client_secret");
if(pi&&cs&&sJ){sJ.retrievePaymentIntent(cs).then(function(r){if(r.paymentIntent&&r.paymentIntent.status==="succeeded")sD()})}}

/* ── Init ── */
function init(){
 var params=new URLSearchParams(window.location.search);
 var bnId=params.get("buy_now"),bnQty=parseInt(params.get("qty"))||1,bnHandle=params.get("handle");

 fC(document.getElementById("sc-country"),COUNTRY);
 fC(document.getElementById("sc-bcountry"),COUNTRY);
 bD();

 lC(function(){
  if(bnId&&bnHandle){
   BN=true;
   fetch("/products/"+bnHandle+".js").then(function(r){return r.json()}).then(function(p){
    var v=null;p.variants.forEach(function(x){if(String(x.id)===String(bnId))v=x});
    if(!v&&p.variants.length)v=p.variants[0];
    if(!v){sEm();return}
    cart=[{title:p.title,price:v.price,qty:bnQty,image:p.images&&p.images[0]?p.images[0]:p.featured_image,variant:v.title!=="Default Title"?v.title:"",variant_id:v.id}];
    rI();rT();startStripe()
   }).catch(function(){sEm()})
  }else{
   fetch("/cart.js").then(function(r){return r.json()}).then(function(c){
    if(!c.items||!c.items.length){sEm();return}
    cart=c.items.map(function(i){return{title:i.title,price:i.price,qty:i.quantity,image:i.image,variant:i.variant_title||"",variant_id:i.variant_id}});
    rI();rT();startStripe()
   }).catch(function(){sEm()})
  }
 });

 var emI=document.getElementById("sc-email");if(emI)emI.addEventListener("input",schL);
 document.getElementById("sc-pay").addEventListener("click",function(){handlePay(false)});
}

function startStripe(){
 if(!sK){sE("Payment system is not configured.");return}
 lSJ(function(){sJ=window.Stripe(sK);iE();iEx();chkReturn()})}

init();
})();
