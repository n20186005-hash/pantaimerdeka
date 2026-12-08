import type { LocaleKey } from '../i18n/config';

type Local = Record<LocaleKey, string>;
type VisitorFacts = { hours?: Local; price?: Local; source: string };

const tr = (ms: string, en: string, zh: string): Local => ({ ms, en, zh });
const free = tr('Kemasukan percuma.', 'Free admission.', '免费入场。');
const kedah = 'https://www.experiencekedah.my/assets/TOURISM%20KEDAH%20%28BM-Eng%29_Handy%20Booklet_FULL-582025.pdf#page=7';

export const visitorFacts: Partial<Record<string, VisitorFacts>> = {
  'tanjung-dawai': {
    hours: tr('Arked: setiap hari, 09:00–20:00. Jadual bot diatur berasingan.', 'Seafood arcade: daily, 09:00–20:00. Boat times are arranged separately.', '海产商场每日 09:00–20:00。船班另向码头安排。'),
    price: tr('Asingkan bajet makanan dan hasil laut daripada tambang bot. Dapatkan harga pergi balik di jeti sebelum menaiki bot.', 'Budget separately for food, seafood purchases and boat fares. Ask the jetty operator for a return fare before boarding.', '餐饮和海产采购与船费分开预算。上船前先向码头船家问清往返票价。'),
    source: kedah
  },
  'semeling-jetty': {
    hours: tr('Kompleks jeti: setiap hari, 08:00–18:00. Tempahan bot mengikut pengusaha.', 'Jetty complex: daily, 08:00–18:00. Arrange boat trips with the operator.', '码头综合区每日 08:00–18:00。游船另向运营方预约。'),
    source: kedah
  },
  'tsunami-gallery': {
    hours: tr('Panduan Experience Kedah menyenaraikan sesi 08:00–12:00 setiap hari. Rancang lawatan pada waktu pagi.', 'Experience Kedah lists a daily 08:00–12:00 session. Plan a morning visit.', 'Experience Kedah 旅游指南列出每日 08:00–12:00 的参观时段，建议上午到访。'),
    price: free,
    source: kedah
  },
  'ladang-nipah': {
    hours: tr('11:30–17:30. Tutup pada hari Rabu.', '11:30–17:30. Closed Wednesday.', '11:30–17:30，周三休息。'),
    source: 'https://www.kedah.gov.my/wp-content/uploads/2024/10/Daerah-Yan_Brochure-Design.pdf#page=2'
  },
  'skyview-jerai': {
    hours: tr('Dek kaca: 08:00–20:00 mengikut jadual resort.', 'Glass deck: 08:00–20:00 on the resort schedule.', '玻璃观景台按度假区公布的时段开放，08:00–20:00。'),
    price: tr('RM 5 seorang. Pelindung kasut disediakan secara percuma.', 'RM 5 per person. Shoe covers are included.', '每人 RM 5，含玻璃平台用鞋套。'),
    source: 'https://sites.google.com/view/thejeraihillresort-activities/charges'
  }
};
