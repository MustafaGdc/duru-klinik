const $ = (selector) => document.querySelector(selector)
const t = (tr, en) => (document.documentElement.lang === 'tr' ? tr : en)
const menu = $('#toggle'),
  nav = $('#nav'),
  langs = $('.languages')
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
  if (open) langs.open = false
}
menu.onclick = () => {
  toggle(!nav.classList.contains('open'))
  if (nav.classList.contains('open'))
    nav.querySelector('a').focus({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  if (!langs.contains(e.target)) langs.open = false
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggle(false)
})
document.addEventListener('focusin', (e) => {
  if (!langs.contains(e.target)) langs.open = false
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggle(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return
  if (langs.open) {
    langs.open = false
    langs.querySelector('summary').focus()
  } else if (nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
matchMedia('(min-width: 1000px)').onchange = () => toggle(false)
let current = 0
const slides = document.querySelectorAll('.slide'),
  dots = document.querySelectorAll('.dots b')
for (const btn of document.querySelectorAll('[data-step]'))
  btn.onclick = () => {
    slides[current].hidden = true
    dots[current].classList.remove('on')
    current =
      (current + Number(btn.dataset.step) + slides.length) % slides.length
    slides[current].hidden = false
    dots[current].classList.add('on')
  }

const dialog = $('dialog'),
  form = $('#booking')
const { unit, day } = form.elements
const fmt = new Intl.DateTimeFormat(t('tr-TR', 'en-GB'), {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
for (let i = 1; i <= 14; i++) {
  const date = new Date()
  date.setDate(date.getDate() + i)
  if (date.getDay() === 0) continue
  const opt = new Option(fmt.format(date), String(i))
  opt.dataset.short = date.getDay() === 6 ? 'yes' : 'no'
  day.add(opt)
}
function update() {
  $('fieldset').disabled = !day.value
  $('#booking button').disabled = !(
    day.value &&
    unit.value &&
    form.elements.time?.value
  )
}
day.onchange = () => {
  const slots = ['09:00', '10:30', '11:30', '13:00', '15:30', '17:00']
  $('.times').innerHTML = slots
    .slice(0, day.selectedOptions[0].dataset.short === 'yes' ? 4 : 6)
    .map(
      (s) =>
        `<label><input type="radio" name="time" value="${s}" required><span>${s}</span></label>`,
    )
    .join('')
  update()
}
form.addEventListener('change', update)
for (const btn of document.querySelectorAll('[data-book]'))
  btn.onclick = () => {
    if (nav.classList.contains('open')) {
      toggle(false)
      menu.focus()
    }
    form.reset()
    unit.value = btn.dataset.book
    day.onchange()
    form.hidden = false
    $('.result').hidden = true
    dialog.showModal()
  }
for (const btn of document.querySelectorAll('.close'))
  btn.onclick = () => dialog.close()
form.onsubmit = (e) => {
  e.preventDefault()
  $('.result p').textContent = [
    unit.selectedOptions[0].text,
    day.selectedOptions[0].text,
    form.elements.time.value,
  ].join(' • ')
  form.hidden = true
  $('.result').hidden = false
  $('.result h3').focus()
}

const contact = $('#contact')
if (contact) {
  const messages = [
    t('En az iki karakter girin.', 'Enter at least two characters.'),
    t('Geçerli bir e-posta adresi girin.', 'Enter a valid email address.'),
    t('En az 10 karakter yazın.', 'Enter at least 10 characters.'),
    t('Lütfen kutuyu işaretleyin.', 'Please check the box.'),
  ]
  const fields = [...contact.querySelectorAll('input,textarea')]
  function validate(el, i) {
    const valid =
      el.validity.valid &&
      (el.type === 'checkbox' || el.value.trim().length >= el.minLength)
    el.setAttribute('aria-invalid', !valid)
    $('#err' + (i + 1)).textContent = valid ? '' : messages[i]
    return valid
  }
  const status = $('[role=status]')
  contact.oninput = (e) => {
    status.textContent = ''
    if (e.target.getAttribute('aria-invalid') === 'true')
      validate(e.target, fields.indexOf(e.target))
  }
  contact.onsubmit = async (e) => {
    e.preventDefault()
    const invalid = fields.filter((el, i) => !validate(el, i))
    if (invalid.length) {
      invalid[0].focus()
      return
    }
    const submit = contact.querySelector('button')
    submit.disabled = true
    try {
      if (location.protocol !== 'file:') {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(contact))),
        })
        if (!response.ok) throw Error()
      }
      contact.reset()
      status.textContent = t(
        'Form doğrulandı. Deneme mesajınız kaydedilmedi.',
        'Form validated. Your sample message was not saved.',
      )
    } catch {
      status.textContent = t(
        'Gönderilemedi. Lütfen tekrar deneyin.',
        'Unable to submit. Please try again.',
      )
    } finally {
      submit.disabled = false
    }
  }
}
