type Management = {
  source: string;
  ms: string;
  en: string;
  zh: string;
};

const kualaMuda = 'https://webpdt.kedah.gov.my/lokasi-pelancongan-2/';
const yan = 'https://pbt.kedah.gov.my/index.php/rekreasi-mdy/';
const islands = 'https://www.lsank.gov.my/aktiviti/operasi-pemantauan-dan-rondaan-sumber-air-terapung-pulau-telur-pulau-bidan-pulau-songsong/';
const forestry = 'https://www.forestry.gov.my/';
const geopark = 'https://pbt.kedah.gov.my/wp-content/uploads/2024/05/LAPORAN-TAHUNAN-MDY-2023.pdf#page=6';

export const management: Partial<Record<string, Management>> = {
  'sungai-batu': {
    source: 'https://www.heritage.gov.my/en/component/content/article/tapak-arkeologi-sungai-batu.html?Itemid=982&catid=17%3Ainfo-jwn',
    ms: 'Jabatan Warisan Negara ialah rujukan untuk waktu dan urusan lawatan. Universiti Sains Malaysia menjalankan penyelidikan arkeologi di tapak ini.',
    en: 'The National Heritage Department publishes hours and visitor information. Universiti Sains Malaysia conducts archaeological research at the site.',
    zh: '马来西亚国家遗产局发布遗址的开放时间与参观信息，马来西亚理科大学在此开展考古研究。'
  },
  'tanjung-dawai': {
    source: 'https://pbt.kedah.gov.my/index.php/2024/11/12/lawatan-kerja-yb-exco-pelancongan-kebudayaan-keusahawanan-negeri-kedah/',
    ms: 'Majlis Perbandaran Sungai Petani Kedah (MPSPK) ialah pihak berkuasa tempatan bagi kawasan pekan. Perjalanan bot diatur terus dengan pengusaha di jeti.',
    en: 'Sungai Petani Municipal Council (MPSPK) is the local authority for the town area. Boat crossings are arranged directly with operators at the jetty.',
    zh: '镇区属双溪大年市议会（MPSPK）辖区。乘船安排由码头的各船家负责。'
  },
  'jubli-perak-park': {
    source: 'https://pbt.kedah.gov.my/index.php/2026/08/20/kerja-kerja-naik-taraf-kemudahan-di-taman-jubli-perak/',
    ms: 'Majlis Perbandaran Sungai Petani Kedah (MPSPK) menyelenggara landskap dan menaik taraf kemudahan pejalan kaki taman.',
    en: 'Sungai Petani Municipal Council (MPSPK) maintains the park landscape and upgrades its walking facilities.',
    zh: '双溪大年市议会（MPSPK）负责公园的景观养护与步行设施改善。'
  },
  'sungai-petani-clock-tower': {
    source: kualaMuda,
    ms: 'Menara terletak dalam kawasan bandar di bawah Majlis Perbandaran Sungai Petani Kedah (MPSPK). Pejabat Daerah dan Tanah Kuala Muda menyenaraikannya sebagai mercu tanda pelancongan.',
    en: 'The tower stands in the urban area covered by Sungai Petani Municipal Council (MPSPK). The Kuala Muda District and Land Office lists it as a visitor landmark.',
    zh: '钟楼位于双溪大年市议会（MPSPK）辖区。瓜拉姆达县土地办公室将它列为当地旅游地标。'
  },
  'semeling-jetty': {
    source: 'https://pbt.kedah.gov.my/index.php/2024/10/14/tawaran-penyewaan-premis-mpspk-3/',
    ms: 'Majlis Perbandaran Sungai Petani Kedah (MPSPK) mengurus penyewaan gerai di kompleks. Pengusaha bot mengurus tempahan perjalanan masing-masing.',
    en: 'Sungai Petani Municipal Council (MPSPK) administers stall rentals at the complex. Boat operators handle their own bookings.',
    zh: '双溪大年市议会（MPSPK）负责码头综合区的摊位出租。乘船行程由各船家接受预订。'
  },
  'tsunami-gallery': {
    source: 'https://lifestyle.bernama.com/news.php?id=2569774',
    ms: 'Galeri ini diurus oleh Majlis Perbandaran Sungai Petani Kedah (MPSPK).',
    en: 'Sungai Petani Municipal Council (MPSPK) manages this gallery.',
    zh: '展览馆由双溪大年市议会（MPSPK）管理。'
  },
  'pasar-bisik-petai': {
    source: kualaMuda,
    ms: 'Pejabat Daerah dan Tanah Kuala Muda menyenaraikan pasar ini di Pekan Tikam Batu. Untuk pembelian atau waktu jualan, tanya peniaga di pasar.',
    en: 'The Kuala Muda District and Land Office lists this market in Pekan Tikam Batu. Ask the market vendors about trading times and purchases.',
    zh: '瓜拉姆达县土地办公室的旅游目录将该集市列在 Tikam Batu 镇。交易时间与农产销售可向现场摊贩询问。'
  },
  'laman-seni': {
    source: 'https://www.kedah.gov.my/wp-content/uploads/2024/10/KEDAH-TOURISM-DIRECTORY.pdf#page=19',
    ms: 'Lorong awam berada dalam kawasan Majlis Perbandaran Sungai Petani Kedah (MPSPK). Untuk memasuki premis rumah kedai, dapatkan izin penghuni atau pemilik.',
    en: 'The public lanes fall within Sungai Petani Municipal Council (MPSPK). Ask the occupier or owner before entering any shophouse premises.',
    zh: '公共巷道位于双溪大年市议会（MPSPK）辖区。店屋内部和私有空间由住户或业主决定是否开放。'
  },
  'laman-fig-suhanis': {
    source: 'https://www.kedah.gov.my/wp-content/uploads/2024/10/KEDAH-TOURISM-DIRECTORY.pdf#page=20',
    ms: 'Pengusaha Laman Fig Suhanis mengendalikan kawasan tanaman dan aktiviti ladang untuk pelawat.',
    en: 'Laman Fig Suhanis operates the growing areas and visitor activities at the farm.',
    zh: 'Laman Fig Suhanis 农场经营方负责种植区及访客活动。'
  },
  'tanjung-jaga': {
    source: yan,
    ms: 'Majlis Daerah Yan menyenaraikan pantai ini dalam panduan pelancongan daerah. Tapaknya berada dalam lingkungan Jerai Geopark.',
    en: 'Yan District Council lists this shore in its district visitor guide. The site lies within Jerai Geopark.',
    zh: '铅县议会在县旅游指南中列出这处岩岸，地点位于日莱地质公园范围内。'
  },
  'puteri-mandi': {
    source: 'https://elandskap.jln.gov.my/entiti-landskap',
    ms: 'Direktori Jabatan Landskap Negara menyenaraikan Majlis Daerah Yan sebagai pihak berkuasa tempatan. Semak akses denai dengan petugas hutan sebelum masuk.',
    en: 'The National Landscape Department lists Yan District Council as the local authority. Check trail access with forest staff before entering.',
    zh: '马来西亚国家景观局将铅县议会列为瀑布所在地的地方主管机关。进林前向林区人员询问步道通行。'
  },
  'pantai-murni': {
    source: 'https://pbt.kedah.gov.my/index.php/2025/02/23/goro-sempena-tahun-melawat-kedah-2025/',
    ms: 'Majlis Daerah Yan menyelaras kerja pengindahan dan kemudahan awam di pesisir Pantai Murni.',
    en: 'Yan District Council coordinates improvements and public amenities on the Pantai Murni waterfront.',
    zh: '铅县议会负责慕尼海滨公共设施与岸线环境改善的相关工作。'
  },
  'kampung-acheh': {
    source: yan,
    ms: 'Kampung kediaman ini terletak dalam daerah Yan. Penduduk menentukan akses ke rumah dan halaman masing-masing.',
    en: 'The residential village is in Yan district. Residents decide access to their own houses and yards.',
    zh: '这里是铅县的居住村落，住宅与庭院由各住户自行管理。'
  },
  'gunung-jerai': {
    source: forestry,
    ms: 'Jabatan Perhutanan mentadbir kawasan Hutan Simpan Gunung Jerai. Resort dan kemudahan berbayar mengurus lawatan masing-masing.',
    en: 'The Forestry Department oversees the Gunung Jerai Forest Reserve. Resorts and ticketed facilities administer their own visitor access.',
    zh: '林业部门管理日莱峰森林保护区。度假区及付费设施由各自的运营方负责接待。'
  },
  'wan-mat-saman-museum': {
    source: 'https://muziumkedah.gov.my/index.php/perkhidmatan/konservasi',
    ms: 'Unit Konservasi dan Monumen Muzium Negeri Kedah memantau batu tanda terusan di kaki Gunung Jerai. Untuk ruang pameran, ikut maklumat pelawat di lokasi.',
    en: 'Kedah State Museum’s Conservation and Monuments Unit monitors the canal marker at the mountain’s foot. Follow the museum’s posted visitor information for exhibition access.',
    zh: '吉打州博物馆的文物保护与纪念物部门负责巡查日莱峰山脚的运河界碑。展馆的参观安排请看现场公告。'
  },
  'batu-kapal': {
    source: geopark,
    ms: 'Majlis Daerah Yan memasukkan Batu Kapal dalam perancangan geotapak daerah. Ikut arahan petugas hutan untuk laluan masuk.',
    en: 'Yan District Council identifies Batu Kapal in its district geosite plans. Follow forest staff directions for trail access.',
    zh: '铅县议会将船石列入当地地质点规划。步道通行按林区人员指引。'
  },
  'skyview-jerai': {
    source: 'https://sites.google.com/view/thejeraihillresort-activities',
    ms: 'The Jerai Hill Resort mengendalikan dek kaca Jerai Sky View dan menetapkan aturan masuk ke pelantar.',
    en: 'The Jerai Hill Resort operates the Jerai Sky View glass deck and sets visitor access to the platform.',
    zh: '日莱峰玻璃观景台由 The Jerai Hill Resort 运营，平台入场安排由度假区负责。'
  },
  'bukit-h': {
    source: 'https://webpdt.kedah.gov.my/taman-jubli-emas-3-2-2-2/',
    ms: 'Pejabat Daerah dan Tanah Kuala Muda menyenaraikan titik pendakian di Mukim Pekula. Untuk akses, ikut papan arahan di titik mula dekat Taman Seri Jenaris.',
    en: 'The Kuala Muda District and Land Office lists the hike in Mukim Pekula. For access, follow signs at the trailhead near Taman Seri Jenaris.',
    zh: '瓜拉姆达县土地办公室将这条步道列在 Mukim Pekula。现场通行按 Taman Seri Jenaris 附近登山口的指示。'
  },
  'pasar-bisik-penaga': {
    source: 'https://www.mbsp.gov.my/buletin/perbandaran/kutipan-sampah/2024/zon01.pdf#page=2',
    ms: 'Majlis Bandaraya Seberang Perai (MBSP) menyenaraikan pasar dalam perkhidmatan kutipan sampahnya. Urus niaga ikan berjalan terus dengan nelayan dan peniaga.',
    en: 'Seberang Perai City Council (MBSP) lists the market in its waste collection service. Fish sales are arranged directly with fishermen and vendors.',
    zh: '威省市政厅（MBSP）将鱼市纳入垃圾收运服务。鱼获买卖由渔民和摊贩现场进行。'
  }
};

const islandManagement: Management = {
  source: islands,
  ms: 'Lembaga Sumber Air Negeri Kedah memantau kegiatan air di sekitar gugusan pulau Yan. Operator bot menetapkan tempat berlepas dan aturan pendaratan bagi setiap perjalanan.',
  en: 'The Kedah Water Resources Board monitors water activities around the Yan island chain. Boat operators arrange departure points and landing conditions for each trip.',
  zh: '吉打州水资源局巡查铅县群岛周边水上活动。每趟行程的出发码头和登陆安排由船方说明。'
};
management['pulau-bidan'] = islandManagement;
management['pulau-songsong'] = islandManagement;
management['pulau-telur'] = islandManagement;
