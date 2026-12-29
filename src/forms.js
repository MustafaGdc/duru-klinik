import { icon } from './ui.js'
export function appointment({ t, services, person }) {
  return `<dialog aria-labelledby="appointment"><button class="round close" aria-label="${t('Kapat', 'Close')}">${icon('x')}</button>
 <h2 id="appointment">${t('Randevu Al', 'Book a Visit')}</h2>
 <form id="booking"><p>${t('Örnek takvim • Gerçek randevu oluşturulmaz.', 'Sample calendar • No real visit will be booked.')}</p>
 <label>${t('Birim ve doktor', 'Department and doctor')}<select name="unit" required><option value="">${t('Birim seçin', 'Choose a department')}</option>${services.map(([title], i) => `<option value="${i}">${title} · ${person(i)}</option>`).join('')}</select></label>
 <label>${t('Tarih', 'Date')}<select name="day" required><option value="">${t('Tarih seçin', 'Select date')}</option></select></label>
 <fieldset disabled><legend>${t('Saat', 'Time')}</legend><div class="times"></div></fieldset>
 <button type="submit" disabled class="btn primary">${icon('calendar-check')}${t('Randevuyu Onayla', 'Confirm Visit')}</button></form>
 <section class="result" hidden><h3 tabindex="-1">${t('Örnek randevunuz hazır', 'Your sample visit is ready')}</h3><p></p><p>${t('Bu işlem bir denemedir. Randevu kaydedilmedi.', 'This is a demo. No appointment was saved.')}</p><button class="btn primary close">${t('Tamam', 'Done')}</button></section></dialog>`
}
export function contact({ t, crumb, name }) {
  const rows = [
    [
      'map-pin',
      t('Adres', 'Address'),
      t(
        'Duru Mahallesi, Işık Sokak No. 12<br>Çankaya, Ankara',
        '12 Işık Street, Duru District<br>Çankaya, Ankara',
      ),
    ],
    [
      'clock-3',
      t('Çalışma saatleri', 'Opening hours'),
      t(
        'Hafta içi 09.00–18.00<br>Cumartesi 09.00–14.00',
        'Weekdays 09:00–18:00<br>Saturday 09:00–14:00',
      ),
    ],
    ['mail', t('E-posta', 'Email'), 'merhaba@duruklinik.example'],
  ]
  return `<div class="wrap">${crumb()}<div class="contact"><section><h1>${name('iletisim')}</h1>
 <p>${t('Duru Klinik için örnek iletişim bilgileri', 'Sample contact information for Duru Klinik')}</p>
 ${rows.map(([symbol, title, body]) => `<div class="item"><i>${icon(symbol, 23)}</i><div><h2>${title}</h2><p>${body}</p></div></div>`).join('')}</section>
 <section class="panel"><h2>${t('Bize Yazın', 'Write to Us')}</h2>
 <p>${t('Bu bir deneme formudur. Lütfen yalnızca örnek bilgiler kullanın. Mesajlar kaydedilmez.', 'This is a demo. Please use sample details only. Messages are not stored.')}</p>
 <form id="contact" novalidate autocomplete="off">
 <label>${t('Ad soyad', 'Full name')}<input type="text" name="fullname" minlength="2" maxlength="80" required placeholder="${t('Örnek Kullanıcı', 'Alex Example')}" aria-describedby="err1"><small id="err1"></small></label>
 <label>${t('E-posta', 'Email')}<input type="email" name="email" required maxlength="120" placeholder="demo@example.com" aria-describedby="err2"><small id="err2"></small></label>
 <label>${t('Mesaj', 'Message')}<textarea rows="4" minlength="10" name="message" required maxlength="1000" placeholder="${t('Mesajınızı yazın…', 'Write your message…')}" aria-describedby="err3"></textarea><small id="err3"></small></label>
 <div><label class="consent"><input name="demo" type="checkbox" required aria-describedby="err4">${t('Yalnızca örnek bilgiler girdim.', 'I only used sample details.')}</label><small id="err4"></small></div>
 <button type="submit" class="btn primary">${t('Mesajı Gönder', 'Send Message')}${icon('arrow-right')}</button>
 <div role="status"></div></form></section></div></div>`
}
