export const languages = ['tr', 'en']
export const units = ['kardiyoloji', 'noroloji', 'dis', 'goz']
export const doctors = ['Selin Aydın', 'Mert Kaya', 'Ece Demir', 'Emre Yalçın']
export function content(lang) {
  const t = (a, b) => (lang === 'tr' ? a : b)
  const pages = {
    index: [
      t('Ana Sayfa', 'Home'),
      t(
        'Duru Klinik’te tıbbi birimleri keşfedin, hekimleri tanıyın ve örnek randevu takviminizi oluşturun.',
        'Explore departments, meet our doctors and plan a sample appointment at Duru Klinik.',
      ),
    ],
    birimler: [
      t('Tıbbi Birimler', 'Departments'),
      t(
        'Kardiyoloji, nöroloji, diş ve göz sağlığı birimlerimizi ve sundukları hizmetleri inceleyin.',
        'Browse our cardiology, neurology, dental and eye care services.',
      ),
    ],
    doktorlar: [
      t('Doktorlarımız', 'Our Doctors'),
      t(
        'Uzmanlık alanlarına göre Duru Klinik hekimlerini tanıyın ve uygun saatleri inceleyin.',
        'Meet the Duru Klinik team by specialty and check appointment times.',
      ),
    ],
    iletisim: [
      t('İletişim', 'Contact'),
      t(
        'Duru Klinik çalışma saatlerine, örnek iletişim bilgilerine ve iletişim formuna ulaşın.',
        'Find our opening hours, sample contact details and contact form.',
      ),
    ],
    404: [
      t('Sayfa bulunamadı', 'Page not found'),
      t(
        'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.',
        'This page may have moved or been removed.',
      ),
    ],
  }
  const services = [
    [
      t('Kardiyoloji', 'Cardiology'),
      t(
        'Kalp ve damar sağlığınıza yönelik muayene, tetkik ve düzenli takip hizmetleri.',
        'Consultations, tests and follow-up visits for heart and vascular health.',
      ),
      t('Kardiyoloji Uzmanı', 'Cardiologist'),
      [
        [
          t('Kalp muayenesi', 'Heart examination'),
          t(
            'Hekiminizle görüşmeniz, sağlık geçmişinizin değerlendirilmesi ve muayene için zaman ayrılır.',
            'Your visit includes time to discuss your health history and have a physical examination.',
          ),
        ],
        [
          t('Elektrokardiyografi (EKG)', 'Electrocardiogram (ECG)'),
          t(
            'Kalbin elektriksel aktivitesi kaydedilir ve sonuçlar görüşmede değerlendirilir.',
            'The heart’s electrical activity is recorded and the results are discussed during your visit.',
          ),
        ],
        [
          t('Tansiyon takibi', 'Blood pressure monitoring'),
          t(
            'Farklı saatlerde yapılan ölçümler takip görüşmesinde birlikte incelenir.',
            'Readings from different times of day are reviewed at a follow-up visit.',
          ),
        ],
      ],
    ],
    [
      t('Nöroloji', 'Neurology'),
      t(
        'Beyin ve sinir sistemiyle ilgili şikâyetler için değerlendirme ve takip.',
        'Assessment and follow-up visits for brain and nervous system concerns.',
      ),
      t('Nöroloji Uzmanı', 'Neurologist'),
      [
        [
          t('Nörolojik muayene', 'Neurological examination'),
          t(
            'Muayenede hareket, refleks ve duyu gibi işlevler değerlendirilir.',
            'The examination covers functions such as movement, reflexes and sensation.',
          ),
        ],
        [
          t('Baş ağrısı takibi', 'Headache follow-up'),
          t(
            'Görüşmede ağrının sıklığı, süresi ve günlük yaşama etkisi ele alınır.',
            'Your doctor will discuss the frequency, duration and everyday impact of headaches.',
          ),
        ],
        [
          t('Bellek değerlendirmesi', 'Memory assessment'),
          t(
            'Hekiminizle hafıza ve dikkatle ilgili değişiklikleri konuşabilirsiniz.',
            'You can discuss changes in memory and attention with your doctor.',
          ),
        ],
      ],
    ],
    [
      t('Diş Sağlığı', 'Dental Care'),
      t(
        'Diş ve diş eti muayenesinden koruyucu bakıma kadar ağız sağlığı hizmetleri.',
        'Oral care services covering teeth, gums and preventive dental care.',
      ),
      t('Diş Hekimi', 'Dentist'),
      [
        [
          t('Ağız ve diş muayenesi', 'Dental examination'),
          t(
            'Dişler ve diş etleri incelenir, bakım seçenekleri konuşulur.',
            'Your dentist examines your teeth and gums and discusses care options.',
          ),
        ],
        [
          t('Diş taşı temizliği', 'Dental cleaning'),
          t(
            'Diş yüzeylerindeki birikimlerin temizlenmesi için ayrı bir seans planlanabilir.',
            'A separate cleaning appointment can be arranged to remove deposits from tooth surfaces.',
          ),
        ],
        [
          t('Dolgu görüşmesi', 'Filling consultation'),
          t(
            'Hekiminiz işlem aşamalarını ve kullanılan malzemeleri açıklar.',
            'Your dentist explains the procedure and the materials used.',
          ),
        ],
      ],
    ],
    [
      t('Göz Sağlığı', 'Eye Care'),
      t(
        'Görme düzeyinizin ölçümü, göz muayenesi ve rutin kontrol hizmetleri.',
        'Vision testing, comprehensive eye examinations and routine check-ups.',
      ),
      t('Göz Hastalıkları Uzmanı', 'Ophthalmologist'),
      [
        [
          t('Görme testi', 'Vision testing'),
          t(
            'Farklı uzaklıklarda görme netliği ölçülür.',
            'Visual clarity is measured at different distances.',
          ),
        ],
        [
          t('Gözlük değerlendirmesi', 'Glasses assessment'),
          t(
            'Güncel ölçümleriniz ve mevcut gözlüğünüz birlikte değerlendirilir.',
            'Your current glasses are checked against the new measurements.',
          ),
        ],
        [
          t('Göz tansiyonu ölçümü', 'Eye pressure check'),
          t(
            'Göz içi basıncı ölçülür ve sonuç hekimle görüşülür.',
            'Eye pressure is measured and the result is discussed with the doctor.',
          ),
        ],
      ],
    ],
  ]
  services.forEach(([name, desc], i) => (pages[units[i]] = [name, desc]))
  return { t, pages, services }
}
