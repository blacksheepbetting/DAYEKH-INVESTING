/* Shared rendering. Content lives in config.js and properties.js. No dependencies. */
const site = window.SITE;
const properties = window.PROPERTIES;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const money = value => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
const price = p => p.price == null ? 'Contact for price' : `${money(p.price)}${p.type === 'rent' ? ' <small>/ month</small>' : ''}`;
const specs = p => {
  const items = [];
  if (p.kind === 'land') items.push('Land');
  if (p.beds != null) items.push(`${escapeHTML(p.beds)} beds`);
  if (p.baths != null) items.push(`${escapeHTML(p.baths)} baths`);
  if (p.sqft != null) items.push(`Approx. ${Number(p.sqft).toLocaleString('en-US')} sq ft`);
  return `<div class="specs">${items.length ? items.map(text => `<span>${text}</span>`).join('') : '<span>Contact for property details</span>'}</div>`;
};
const safeImage = value => /^(assets\/|https:\/\/)/.test(value) ? escapeHTML(value) : 'assets/properties/inverness-01.jpg';
const card = p => `<article class="property-card"><a class="card-image" href="property.html?id=${encodeURIComponent(p.id)}" aria-label="View ${escapeHTML(p.address)}"><img src="${safeImage(p.image)}" alt="${escapeHTML(p.alt)}" loading="lazy" width="600" height="400"><span class="badge">For ${p.type === 'rent' ? 'rent' : 'sale'}</span></a><div class="card-body"><p class="price">${price(p)}</p><h3><a href="property.html?id=${encodeURIComponent(p.id)}">${escapeHTML(p.address)}</a></h3><p class="location">${escapeHTML(p.city)}</p>${specs(p)}</div></article>`;
document.querySelectorAll('[data-brand]').forEach(el => el.textContent = site.name);
document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {const open = menu.getAttribute('aria-expanded') !== 'true';menu.setAttribute('aria-expanded', String(open));document.getElementById('navigation').classList.toggle('open', open);});
document.addEventListener('keydown', e => {if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true'){menu.click();menu.focus();}});
function contactMarkup(subject = 'Property inquiry') {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) ? `<p><a href="mailto:${escapeHTML(site.email)}?subject=${encodeURIComponent(subject)}">${escapeHTML(site.email)}</a></p>` : '';
  const phone = /^[+\d\s().-]+$/.test(site.phone) ? `<p><a href="tel:${escapeHTML(site.phone.replace(/[^+\d]/g,''))}">${escapeHTML(site.phone)}</a></p>` : '';
  return email + phone || '<p>Contact management for details.</p>';
}
document.querySelectorAll('[data-contact]').forEach(el => el.innerHTML = contactMarkup());
const params = new URLSearchParams(location.search);
const filter = ['sale','rent'].includes(params.get('type')) ? params.get('type') : 'all';
document.querySelectorAll('[data-filter]').forEach(el => {if(el.dataset.filter === filter) el.setAttribute('aria-current','page');});
document.querySelectorAll('[data-properties]').forEach(el => {const matches = properties.filter(p => el.dataset.properties === 'featured' ? p.featured : filter === 'all' || p.type === filter);el.innerHTML = matches.length ? matches.map(card).join('') : '<p>No homes available in this category right now. Please check back soon.</p>';const count = document.getElementById('result-count');if(count) count.textContent = `${matches.length} ${matches.length === 1 ? 'property' : 'properties'} · Contact for availability`;});
const detail = document.getElementById('property-detail');
if (detail) {
  const p = properties.find(p => p.id === params.get('id'));
  if (!p) {
    detail.innerHTML = '<h1 style="margin-top:40px">Property not found.</h1><p>This property link may be outdated. Explore our current listings.</p><a class="button" href="properties.html">Browse properties</a>';
  } else {
    document.title = `${p.address} | ${site.name}`;
    document.querySelector('meta[name="description"]').content = `${p.address}, ${p.city}. ${p.description}`;
    const photos = p.gallery || [{src:p.image, alt:p.alt}];
    detail.innerHTML = `
      <div class="detail-heading">
        <div><span class="badge">${p.kind === 'land' ? 'Land for sale' : 'For ' + (p.type === 'rent' ? 'rent' : 'sale')}</span>
        <h1>${escapeHTML(p.address)}</h1><p>${escapeHTML(p.city)}</p></div>
        <p class="price">${price(p)}</p>
      </div>
      <img class="detail-image" src="${safeImage(p.image)}" alt="${escapeHTML(p.alt)}">
      <div class="detail-grid">
        <section>${specs(p)}<h2>A closer look</h2><p>${escapeHTML(p.description)}</p>
          ${p.features.length ? `<h3>Property highlights</h3><ul>${p.features.map(f => `<li>${escapeHTML(f)}</li>`).join('')}</ul>` : ''}
          ${p.terms ? `<h3>Application &amp; leasing</h3><p>${escapeHTML(p.terms)}</p>` : ''}
          ${p.notes ? `<p class="form-note">${escapeHTML(p.notes)}</p>` : ''}
          <a class="text-link" href="faq.html#${p.type === 'rent' ? 'renting' : 'buying'}">${p.type === 'rent' ? 'Rental' : 'Buyer'} questions →</a>
        </section>
        <aside class="contact-box"><p class="eyebrow">LET’S TALK ABOUT YOUR NEXT STEP</p>
          <h2>${p.type === 'rent' ? 'Ask about this rental' : 'Ask about this property'}</h2>
          <p>Contact Pedro to confirm availability, details, and a showing.</p>
          ${contactMarkup('Inquiry: ' + p.address)}
          <p>Office hours: ${escapeHTML(site.officeHours)}<br><small>Confirm office days and time zone with Pedro.</small></p>
          <p class="form-note">Prices and property information are supplied by management. Confirm current terms before applying or making an offer.</p>
        </aside>
      </div>
      <section class="gallery-section"><h2>Explore the property</h2>
        <p>${photos.length} ${photos.length === 1 ? 'image' : 'images'} · Select an image to view it in full.</p>
        <div class="photo-gallery">${photos.map((photo,i) => `<a href="${safeImage(photo.src)}" target="_blank" rel="noopener" aria-label="Open image ${i+1} of ${escapeHTML(p.address)} in a new tab"><img src="${safeImage(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy"><span>View image ${i+1} ↗</span></a>`).join('')}</div>
      </section>`;
  }
}
function realHTTPS(value){try{const u = new URL(value);return u.protocol === 'https:' && u.hostname !== 'example.com' && !u.hostname.endsWith('.example.com');}catch{return false;}}
document.querySelectorAll('[data-portal]').forEach(el => {const url = site.portal[el.dataset.portal];if(realHTTPS(url)){el.href=url;el.target='_blank';el.rel='noopener noreferrer';}else{el.addEventListener('click',e=>{e.preventDefault();const status=document.getElementById('portal-status');status.textContent='Online resident services are not connected yet. Call Pedro at ' + site.phone + ' or email ' + site.email + ' for assistance.';status.focus();});}});
const form = document.getElementById('lead-form');
if(form){const live = realHTTPS(site.leadEndpoint);const submit = form.querySelector('button');if(live){document.getElementById('form-mode').textContent='Your information will be sent to our inquiry service so we can follow up.';submit.textContent='Send property inquiry';}form.addEventListener('submit',async e=>{e.preventDefault();const status=document.getElementById('form-status');if(!live){status.textContent='Preview complete. Nothing was sent or saved. Please call Pedro at 317-966-8722 or email comercialtripoluscallc@gmail.com to submit your inquiry.';status.focus();return;}submit.disabled=true;status.textContent='Sending your inquiry…';try{const response=await fetch(site.leadEndpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Request failed');status.textContent='Thank you. Your inquiry was sent successfully.';form.reset();}catch{status.textContent='We couldn’t send your inquiry. Your entries are still here. Please try again or contact management directly.';}finally{submit.disabled=false;status.focus();}});}
const emergency = document.getElementById('emergency-contact');
if (emergency && /^[+\d\s().-]+$/.test(site.emergencyMaintenancePhone || '')) {
  const phone = site.emergencyMaintenancePhone.replace(/[^+\d]/g,'');
  emergency.innerHTML = `<strong>Emergency maintenance:</strong> <a href="tel:${escapeHTML(phone)}">${escapeHTML(site.emergencyMaintenancePhone)}</a>`;
} else if (emergency) {
  const phone = site.phone.replace(/[^+\d]/g,'');
  emergency.innerHTML = `<strong>Urgent contact:</strong> <a href="tel:${escapeHTML(phone)}">${escapeHTML(site.phone)}</a> during office hours. A dedicated 24/7 number can be added in assets/config.js.`;
}
const maintenanceForm = document.querySelector('[data-maintenance-form]');
if (maintenanceForm) {
  const live = realHTTPS(site.maintenanceEndpoint);
  const submit = maintenanceForm.querySelector('button');
  if (live) { document.getElementById('maintenance-mode').textContent = 'Your request will be sent to the maintenance service.'; submit.textContent = 'Send maintenance request'; }
  maintenanceForm.addEventListener('submit', async e => {
    e.preventDefault();
    const status = document.getElementById('maintenance-status');
    if (!live) { status.textContent = 'Preview complete. Nothing was sent or saved. Call Pedro at 317-966-8722 for help, or connect a maintenance service in assets/config.js.'; status.focus(); return; }
    submit.disabled = true; status.textContent = 'Sending your request…';
    try { const response = await fetch(site.maintenanceEndpoint, {method:'POST', body:new FormData(maintenanceForm), headers:{Accept:'application/json'}}); if (!response.ok) throw new Error('Request failed'); status.textContent = 'Your maintenance request was sent. Management will follow up using the contact information provided.'; maintenanceForm.reset(); }
    catch { status.textContent = 'We couldn’t send the request. Your entries are still here. Please call Pedro directly.'; }
    finally { submit.disabled = false; status.focus(); }
  });
}

