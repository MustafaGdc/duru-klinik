import { readFileSync } from 'node:fs'
import { content, units, doctors } from './data.js'
const icons = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url)))
export const icon = (name, size = 20) =>
  `<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`
export const file = (page, lang) =>
  page + (lang === 'en' ? '-en' : '') + '.html'
export function components(page, lang) {
  const { t, pages, services } = content(lang)
  const url = (id) => file(id, lang)
  const name = (id) => pages[id][0]
  const brand = `<a class="brand" href="${url('index')}"><img width="40" height="40" alt="" src="assets/mark.svg">Duru<span>Klinik</span></a>`
  const current = units.includes(page) ? 'birimler' : page
  const nav = ['index', 'birimler', 'doktorlar', 'iletisim']
    .map(
      (id) =>
        `<a href="${url(id)}" ${current === id ? 'aria-current="' + (page === id ? 'page' : 'true') + '"' : ''}>${name(id)}</a>`,
    )
    .join('')
  const book = (i = '', cls = '') =>
    `<button class="btn primary ${cls}" data-book="${i}">${icon('calendar-days')}${t('Randevu Al', 'Book a Visit')}</button>`
  const language = `<details class="languages"><summary aria-label="${t('TR dil seçimi', 'EN choose language')}">${icon('globe', 18)}${lang.toUpperCase()}${icon('chevron-down', 15)}</summary><div><a href="${file(page, 'tr')}" lang="tr" hreflang="tr">Türkçe ${t(icon('check', 16), '')}</a><a href="${file(page, 'en')}" lang="en" hreflang="en">English ${t('', icon('check', 16))}</a></div></details>`
  const header = `<a class="skip" href="#main">${t('İçeriğe geç', 'Skip to content')}</a>
 <header><div class="wrap top">${brand}<nav id="nav" aria-label="${t('Ana menü', 'Main navigation')}">${nav}${book('', 'mobile-only')}</nav>
 ${language}${book(units.includes(page) ? units.indexOf(page) : '', 'top-book')}<button id="toggle" aria-expanded="false" aria-controls="nav" aria-label="${t('Menü', 'Menu')}">${icon('menu', 26)}${icon('x', 26)}</button></div></header>`
  const note = t(
    'Öğrenci projesidir. Klinik ve hekimler kurgusaldır.',
    'Student project. The clinic and doctors are fictional.',
  )
  const footer = `<footer><div class="wrap"><div class="foot">${brand}<nav aria-label="${t('Alt menü', 'Footer')}">${nav}</nav><a class="round" aria-label="${t('Başa dön', 'Back to top')}" href="#top">${icon('arrow-up')}</a></div><div class="legal"><span>© 2026 Duru Klinik</span><span>${note}</span></div></div></footer>`
  const crumb = (id) =>
    `<div class="crumb"><a href="${url('index')}">${name('index')}</a>${icon('chevron-right', 16)}${id ? `<a href="${url(id)}">${name(id)}</a>${icon('chevron-right', 16)}` : ''}<span>${name(page)}</span></div>`
  const heading = () =>
    `<div class="wrap intro">${crumb()}<h1>${name(page)}</h1><p>${pages[page][1]}</p></div>`
  const person = (i) => t(i === 2 ? 'Dt. ' : 'Dr. ', 'Dr. ') + doctors[i]
  const portrait = (i) =>
    `<img src="assets/dr${i}.webp" width="480" height="600" alt="${person(i)}" loading="lazy">`
  const cards = () =>
    `<div class="cards">${services.map(([title], i) => `<a class="card c${i}" href="${url(units[i])}"><h3>${title}</h3><span class="round">${icon('arrow-up-right', 21)}</span><img alt="" width="520" height="520" loading="lazy" src="assets/unit${i}.webp"></a>`).join('')}</div>`
  const doctor = (i) =>
    `<article class="doctor">${portrait(i)}<div><h3>${person(i)}</h3><p>${services[i][2]}</p>${book(i)}</div></article>`
  const details = (rows) =>
    rows
      .map(
        ([title, text]) =>
          `<details class="row"><summary>${title}${icon('plus')}${icon('minus')}</summary><p>${text}</p></details>`,
      )
      .join('')
  const link = (id, label) =>
    `<a class="more" href="${url(id)}">${label}${icon('arrow-right')}</a>`
  return {
    page,
    t,
    pages,
    services,
    url,
    name,
    header,
    footer,
    book,
    crumb,
    heading,
    person,
    portrait,
    cards,
    doctor,
    details,
    link,
  }
}
