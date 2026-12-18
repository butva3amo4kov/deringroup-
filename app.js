document.addEventListener('click', e => {
 const button=e.target.closest('button');
 if(!button)return;
 const toggle=(node, attr, control=button)=>{const open=node.getAttribute(attr)!=='true';node.setAttribute(attr,String(open));control.setAttribute('aria-expanded',String(open));return open;};
 if(button.matches('.single-menu-trigger')){const nav=document.getElementById('header-sections');nav.hidden=!nav.hidden;button.setAttribute('aria-expanded',String(!nav.hidden));}
 if(button.matches('.mobile-disclosure-trigger'))toggle(button.closest('.mobile-disclosure'),'data-expanded');
 if(button.matches('.single-search-trigger,.single-search-close')){const box=button.closest('.single-header-search');const trigger=box.querySelector('.single-search-trigger');const open=toggle(box,'data-expanded',trigger);box.classList.toggle('is-open',open);document.getElementById('header-search-field').classList.toggle('copy-search-open',open);if(open)box.querySelector('input').focus();}
 if(button.matches('.email-copy-button,.counterparty-copy')){const value=button.matches('.email-copy-button')?'partner@deringroup.ru':button.closest('.company-counterparty').querySelector('dl').innerText;navigator.clipboard?.writeText(value).then(()=>{const status=button.parentElement.parentElement.querySelector('[role=status]')||button.parentElement.querySelector('[role=status]');if(status)status.textContent='Скопировано';}).catch(()=>{});}
 const card=button.closest('.shipment-card');
 const carousel=button.closest('.shipments-carousel');
 if(card&&carousel){const img=card.querySelector('img'); const dialog=carousel.querySelector('dialog')||document.querySelector('.shipment-viewer');const preview=dialog?.querySelector('img');if(preview){preview.src=img.src;preview.alt=img.alt;dialog.showModal();}else window.open(img.src,'_blank','noopener');}
 if(button.matches('[aria-label="Закрыть просмотр"]'))button.closest('dialog')?.close();
 if(carousel&&/^(Предыдущая|Следующая) поставка$/.test(button.getAttribute('aria-label')||'')){const slides=[...carousel.querySelectorAll('.shipment-slide')];const index=slides.findIndex(x=>x.classList.contains('is-active'));const next=(index+(button.getAttribute('aria-label').startsWith('Следующая')?1:-1)+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle('is-active',i===next);const b=s.querySelector('.shipment-card');b.tabIndex=i===next?0:-1;b.classList.toggle('shipment-card--active',i===next);});slides[next]?.scrollIntoView({block:'nearest',inline:'center'});}
});
