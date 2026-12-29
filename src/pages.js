import { units } from './data.js'
import { icon } from './ui.js'

function home(c) {
  const { t, book, url, person, services, name, cards, link, details } = c
  const slides = [
    [
      t('Akıllı Klinik', 'Smart Clinic'),
      t('Sağlığınız için', 'Here for you,'),
      t('yanınızdayız.', 'for your health.'),
      t(
        'Uzman doktorlarımız ve dijital randevu sistemiyle sağlığınıza zaman ayırmak artık daha kolay.',
        'Meet our specialists and plan your next visit online. Making time for your health just got easier.',
      ),
    ],
    [
      name('birimler'),
      t('Kalbinizin', 'A visit for'),
      t('ritmini tanıyın.', 'your heart.'),
      services[0][1],
    ],
    [
      name('birimler'),
      t('Göz sağlığınıza', 'Make time for'),
      t('zaman ayırın.', 'your vision.'),
      services[3][1],
    ],
  ]
  const art = `<div class="orbit"><svg viewBox="0 0 600 450" class="pulse" aria-hidden="true"><path d="M-14 214h45l12-19 18 59 22-117 22 90 15-29 12 16h288l15-25 15 47 24-121 22 105 17-39 13 33h100" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`
  const badge = `<a class="badge" href="${url('doktorlar')}"><i>${icon('stethoscope', 24)}</i><span><strong>${person(0)}</strong><small>${services[0][2]}</small></span></a>`
  return `<section class="hero" aria-label="${t('Klinik tanıtımı', 'Clinic highlights')}"><div class="wrap stage">
 <div class="slides" aria-live="polite">${slides
   .map(([label, line, em, desc], i) => {
     const id = i === 1 ? 0 : 3
     return `<div class="slide" ${i ? 'hidden' : ''}>
 <div class="copy"><div class="eyebrow">${icon('activity', 22)}${label}</div>
 <h1>${line}<br><span>${em}</span></h1><p>${desc}</p>
 <div class="actions">${book(i ? id : '')}<a class="btn secondary" href="${url(i ? units[id] : 'doktorlar')}">${i ? t('Birimi İncele', 'Explore') : name('doktorlar')}${icon('arrow-right', 19)}</a></div></div>
 <div class="visual">${art}${i ? `<img class="model" src="assets/unit${id}.webp" alt="" width="520" height="520" loading="lazy">` : `<img class="hero-dr" width="850" height="1150" src="assets/selin.webp" alt="${person(0)}" fetchpriority="high">${badge}`}</div></div>`
   })
   .join('')}</div>
 <div class="controls"><button class="round" data-step="-1" aria-label="${t('Önceki slayt', 'Previous slide')}">${icon('arrow-left')}</button><button class="round" data-step="1" aria-label="${t('Sonraki slayt', 'Next slide')}">${icon('arrow-right')}</button><span class="dots" aria-hidden="true"><b class="on"></b><b></b><b></b></span></div>
 </div></section>
 <section class="wrap section"><div class="section-title"><h2>${t('Tıbbi Birimlerimiz', 'Our Departments')}</h2>${link('birimler', t('Tüm Birimler', 'All Departments'))}</div>${cards()}</section>
 <section class="wrap faq"><div><h2>${t('Sık Sorulan Sorular', 'Common Questions')}</h2>${link('iletisim', t('Bize Ulaşın', 'Contact Us'))}</div><div>${details(
   [
     [
       t('Nasıl randevu oluşturabilirim?', 'How can I book a visit?'),
       t(
         'Randevu Al butonuyla birim, tarih ve saat seçin. Bu eğitim projesinde randevu yalnızca ekranda gösterilir ve gerçek bir kayıt oluşturulmaz.',
         'Select Book a Visit, then choose a department, date and time. Appointments are only displayed on screen in this student project.',
       ),
     ],
     [
       t('Doktorumu seçebilir miyim?', 'Can I choose my doctor?'),
       t(
         'Doktorlarımız sayfasında istediğiniz hekimin kartından randevu ekranını açabilirsiniz. Birim otomatik seçilir.',
         'On the Our Doctors page, open the booking form from your preferred doctor’s card. Their department is selected automatically.',
       ),
     ],
     [
       t('Klinik hangi saatlerde açık?', 'What are your opening hours?'),
       t(
         'Hafta içi 09.00–18.00, cumartesi 09.00–14.00 saatleri arasında açığız. Pazar günleri kapalıyız.',
         'We are open Monday to Friday from 09:00 to 18:00 and Saturday from 09:00 to 14:00. We are closed on Sundays.',
       ),
     ],
   ],
 )}</div></section>`
}
export function render(c, contact) {
  const {
    t,
    page,
    pages,
    url,
    services,
    heading,
    crumb,
    name,
    doctor,
    book,
    details,
    link,
  } = c
  if (page === 'index') return home(c)
  if (page === 'iletisim') return contact(c)
  if (page === '404')
    return `<section class="missing"><strong>404</strong><h1>${name(page)}</h1><p>${pages[page][1]}</p><a class="btn primary" href="${url('index')}">${icon('arrow-left')}${t('Ana Sayfaya Dön', 'Back to Home')}</a></section>`
  if (page === 'doktorlar')
    return (
      heading() +
      `<section class="wrap cards team"><h2 class="sr">${t('Hekim listesi', 'Physician directory')}</h2>${units.map((_, i) => doctor(i)).join('')}</section>`
    )
  if (page === 'birimler')
    return (
      heading() +
      `<div class="wrap directory">${services.map(([title, desc], i) => `<article class="c${i}"><img src="assets/unit${i}.webp" width="520" height="520" alt=""><div><h2><a href="${url(units[i])}">${title}</a></h2><p>${desc}</p>${link(units[i], t('Birimi İncele', 'View Department'))}</div></article>`).join('')}</div>`
    )
  const i = units.indexOf(page)
  const [title, desc, , rows] = services[i]
  return `<div class="wrap">${crumb('birimler')}<section class="detail c${i}"><div><h1>${title}</h1><p>${desc}</p>${book(i)}</div><img width="520" height="520" src="assets/unit${i}.webp" alt=""></section>
 <div class="info"><section><h2>${t('Birim Hizmetleri', 'Services')}</h2>${details(rows)}</section><section><h2>${t('Birim Doktoru', 'Your Specialist')}</h2>${doctor(i)}</section></div></div>`
}
