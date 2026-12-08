const directory = 'https://www.kedah.gov.my/wp-content/uploads/2024/10/KEDAH-TOURISM-DIRECTORY.pdf';

export const additionalPhotos: Partial<Record<string, { file: string; source: string; ms: string; en: string; zh: string }>> = {
  'tsunami-gallery': {
    file: 'tsunami-gallery-interior', source: `${directory}#page=21`,
    ms: 'Ruang pameran Galeri Tsunami Kota Kuala Muda',
    en: 'Exhibition room inside Kota Kuala Muda Tsunami Gallery',
    zh: '瓜拉姆达海啸展览馆内部展厅'
  },
  'bujang-valley-museum': {
    file: 'bujang-valley-candi', source: `${directory}#page=19`,
    ms: 'Tinggalan candi di kawasan Muzium Arkeologi Lembah Bujang',
    en: 'Temple remains at the Bujang Valley Archaeological Museum',
    zh: '布央谷考古博物馆户外的古庙遗迹'
  },
  'semeling-jetty': {
    file: 'semeling-jetty-kiln', source: `${directory}#page=18`,
    ms: 'Struktur bata berbentuk kubah di Kompleks Jeti Semeling',
    en: 'Domed brick structure at the Semeling Jetty Complex',
    zh: '士美岭码头综合区的砖砌圆顶结构'
  }
};
