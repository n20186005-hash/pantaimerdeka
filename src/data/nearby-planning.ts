import type { LocaleKey } from '../i18n/config';
import type { visitCopy } from './nearby-visit-copy';

type Planning = {
  kind: keyof typeof visitCopy.en.kinds;
  duration: string;
  window: keyof typeof visitCopy.en.windows;
  fee: keyof typeof visitCopy.en.fees;
  related: string[];
  text: Record<LocaleKey, { arrival: string; plan: string; question: string; answer: string }>;
};

export const planning: Record<string, Planning> = {
  "sungai-batu": {
    "kind": "archaeology",
    "duration": "45–75",
    "window": "museum",
    "fee": "ticket",
    "related": [
      "bujang-valley-museum",
      "semeling-jetty"
    ],
    "text": {
      "ms": {
        "arrival": "Petak ekskavasi Sungai Batu Kedah Tua di jalan Semeling–Merbok; ikut papan tanda tapak, kemudian berjalan antara petak yang dibuka.",
        "plan": "Jika masa terhad, pilih petak yang menunjukkan kesan peleburan besi dan baca papan penerangan sebelum memeriksa bata dari luar penghadang.",
        "question": "Perlu masuk ke petak untuk melihat bata dengan jelas?",
        "answer": "Tidak. Gunakan tepi laluan dan bandingkan bentuk bata dengan pelan di papan penerangan."
      },
      "en": {
        "arrival": "Sungai Batu Kedah Tua excavation entrance on the Semeling–Merbok road; follow the site signs and walk between the open excavation plots.",
        "plan": "On a short visit, start with the plot that explains iron smelting. Read the sign before examining the bricks from outside the barrier.",
        "question": "Do I need to enter the excavation to see the bricks?",
        "answer": "No. Stay on the visitor path and compare the outlines of the brickwork with the interpretation plan."
      },
      "zh": {
        "arrival": "走士美岭至 Merbok 公路，认准 Sungai Batu Kedah Tua 发掘区入口，再步行往开放的探方。",
        "plan": "时间有限，先找介绍古代冶铁的探方。看过展板后，再从围栏外辨认砖体。",
        "question": "要走进探方才能看清楚砖块吗？",
        "answer": "不用。沿访客步道看砖砌轮廓，再和说明牌上的平面图对照。"
      }
    }
  },
  "tanjung-dawai": {
    "kind": "town",
    "duration": "45–90",
    "window": "market",
    "fee": "shop",
    "related": [
      "semeling-jetty",
      "segantang-garam"
    ],
    "text": {
      "ms": {
        "arrival": "Arked Tanjung Dawai, 08400 Merbok; jadikan arked titik mula jika tiba melalui jalan darat, atau berjalan ke sana dari jeti penumpang.",
        "plan": "Untuk perjalanan singkat, utamakan arked hasil laut dan satu persinggahan di tepi air. Tambah makan tengah hari jika tidak mengejar bot pulang.",
        "question": "Bolehkah pulang melalui jalan darat selepas tiba dengan bot?",
        "answer": "Boleh jika anda aturkan kenderaan dari arked melalui Merbok; urus lebih awal sebelum meninggalkan jeti."
      },
      "en": {
        "arrival": "Arked Tanjung Dawai, 08400 Merbok; start at the arcade if travelling by road, or walk over from the passenger jetty.",
        "plan": "On a short visit, allow time for the seafood arcade and one waterfront stop. Add lunch if you are not rushing for the return boat.",
        "question": "Can I return by road after arriving by boat?",
        "answer": "Yes, if you arrange a car from the arcade via Merbok. Make that arrangement before leaving the jetty."
      },
      "zh": {
        "arrival": "陆路到访用 08400 Merbok 的 Arked Tanjung Dawai 海产商场作为起点；搭船到访可从客运码头走过去。",
        "plan": "短停先逛海产商场，再到河边看渔船。回程船不赶时间，再安排一顿午饭。",
        "question": "搭船过来以后可以走陆路回去吗？",
        "answer": "可以提前约车，从海产商场经 Merbok 走陆路。离开码头前就安排好回程。"
      }
    }
  },
  "jubli-perak-park": {
    "kind": "park",
    "duration": "30–60",
    "window": "daylight",
    "fee": "public",
    "related": [
      "sungai-petani-clock-tower",
      "laman-seni"
    ],
    "text": {
      "ms": {
        "arrival": "Jalan Sungai Layar, berhampiran masjid; pilih pin taman dan mula berjalan dari laluan joging.",
        "plan": "Datang sebelum panas tengah hari. Untuk lawatan bersama anak, pilih satu pusingan pendek berhampiran taman permainan.",
        "question": "Di mana hendak berpatah balik jika tidak mahu berjalan satu pusingan penuh?",
        "answer": "Jadikan taman permainan sebagai penanda; undur melalui laluan yang sama sebelum menyambung ke jalan bandar."
      },
      "en": {
        "arrival": "Jalan Sungai Layar, beside the mosque; choose the park pin and start from the jogging path.",
        "plan": "Come before the midday heat. With children, start with a short loop around the playground.",
        "question": "Where should I turn back if I do not want to finish the full loop?",
        "answer": "Use the playground as your turnaround landmark and retrace the same path before returning to the street."
      },
      "zh": {
        "arrival": "选择 Jalan Sungai Layar 清真寺旁的公园定位，从慢跑道开始步行。",
        "plan": "避开正午炎热时段。带孩子可先绕游乐场附近走一小圈，再决定要不要走更远。",
        "question": "不走完整圈，在哪里折返方便？",
        "answer": "以儿童游乐场为标志，沿进园时的同一条步道返回街上。"
      }
    }
  },
  "the-carnival": {
    "kind": "waterpark",
    "duration": "",
    "window": "closed",
    "fee": "closed",
    "related": [
      "jubli-perak-park",
      "sungai-petani-clock-tower"
    ],
    "text": {
      "ms": {
        "arrival": "Penyenaraian ialah bekas taman air di kawasan Cinta Sayang Resort, Sungai Petani.",
        "plan": "Gantikan persinggahan keluarga dengan Taman Jubli Perak. Jika mahu kekal di pusat lama, gabungkan menara jam dengan lorong mural.",
        "question": "Masih boleh memilih laluan permainan atau membeli tiket di sini?",
        "answer": "Taman air ditutup secara kekal. Gunakan cadangan lawatan lama di bawah sebagai rekod dan aturkan aktiviti keluarga di tempat lain."
      },
      "en": {
        "arrival": "The map marks the former water park in the Cinta Sayang Resort area, Sungai Petani.",
        "plan": "Use Taman Jubli Perak as a substitute family stop. For an old-town outing, pair the clock tower with the mural lanes.",
        "question": "Can I still buy tickets or choose a play area?",
        "answer": "The water park is permanently closed. The former itinerary below is kept as a record. Plan your family outing elsewhere."
      },
      "zh": {
        "arrival": "地图标的是双溪大年 Cinta Sayang 度假区内原水上乐园的位置。",
        "plan": "家庭行程可改去银禧公园。想在旧城走走，可把钟楼与壁画巷排在一起。",
        "question": "现在还能买票或进入戏水区吗？",
        "answer": "水上乐园已永久关闭。下方保留的是原有游览资料，请另选家庭活动地点。"
      }
    }
  },
  "bujang-valley-museum": {
    "kind": "museum",
    "duration": "60–90",
    "window": "museum",
    "fee": "ticket",
    "related": [
      "sungai-batu",
      "semeling-jetty"
    ],
    "text": {
      "ms": {
        "arrival": "Pintu muzium Bukit Batu Pahat, 08400 Merbok. Jika menggunakan bas ke Merbok, rancang kenderaan untuk sambungan terakhir ke muzium.",
        "plan": "Bahagikan lawatan antara galeri dan tinggalan candi luar. Buat lawatan galeri dahulu ketika hujan atau cuaca panas.",
        "question": "Apa satu perkara yang boleh dibandingkan antara galeri dan tapak luar?",
        "answer": "Cari penerangan tentang kegunaan candi di galeri, kemudian lihat bentuk dan lapisan batu pada asas candi di luar."
      },
      "en": {
        "arrival": "Bukit Batu Pahat museum entrance, 08400 Merbok. If taking the bus toward Merbok, plan transport for the last leg to the museum.",
        "plan": "Split time between the galleries and outdoor temple remains. Start indoors in rainy or hot weather.",
        "question": "What can I compare between the gallery and outdoor site?",
        "answer": "Read about temple functions inside, then compare the outline and stone courses of the foundations outdoors."
      },
      "zh": {
        "arrival": "导航到 08400 Merbok 的 Bukit Batu Pahat 博物馆入口。搭巴士到 Merbok 镇后，再安排最后一段接驳交通。",
        "plan": "给展厅和户外古庙遗址各留时间。遇到烈日或下雨，先逛室内展厅。",
        "question": "馆内与户外有什么能对照看？",
        "answer": "先读古庙用途的说明，再到户外观察基座轮廓与砌石层次。"
      }
    }
  },
  "sungai-petani-clock-tower": {
    "kind": "landmark",
    "duration": "15–30",
    "window": "daylight",
    "fee": "public",
    "related": [
      "laman-seni",
      "jubli-perak-park"
    ],
    "text": {
      "ms": {
        "arrival": "Jalan Ibrahim, pusat lama Sungai Petani. Jika datang dengan KTM, gunakan stesen Sungai Petani sebagai titik mula berjalan.",
        "plan": "Datang ketika fasad terang untuk membaca butiran muka jam. Simpan lebih masa jika mahu menyusuri rumah kedai dan mural.",
        "question": "Bolehkah saya melihat menara tanpa menyeberang jalan besar?",
        "answer": "Boleh, pilih kaki lima yang menghadap muka jam. Gunakan lintasan hanya jika mahu membandingkan sudut dari seberang."
      },
      "en": {
        "arrival": "Jalan Ibrahim in old Sungai Petani. If arriving by KTM, use Sungai Petani station as the start of your walk.",
        "plan": "Visit when the frontage is well lit to read the clock face. Allow extra time for the shophouses and mural lanes.",
        "question": "Can I see the tower without crossing the main road?",
        "answer": "Yes, use the pavement with a view of the clock face. Cross at a marked crossing if you want a different angle."
      },
      "zh": {
        "arrival": "钟楼在双溪大年旧城的依布拉欣路。乘 KTM 到双溪大年站后，可把车站当作步行起点。",
        "plan": "挑塔身受光时看钟面。若要继续逛店屋和壁画巷，把时间另外留出来。",
        "question": "不穿过主街也能看见钟楼吗？",
        "answer": "可以在看得见钟面的街侧人行道观赏。想换到对面取景，再走划线过街点。"
      }
    }
  },
  "semeling-jetty": {
    "kind": "jetty",
    "duration": "30–60",
    "window": "market",
    "fee": "boat",
    "related": [
      "sungai-batu",
      "tanjung-dawai"
    ],
    "text": {
      "ms": {
        "arrival": "Kompleks Jeti Semeling, Kampung Nakhoda Busu, Sungai Layar Ujong; aturkan kenderaan balik ke Sungai Petani sebelum bertolak jika tiada kereta.",
        "plan": "Peruntukkan masa berasingan untuk tebing dan pameran. Jika menempah bot, bina jadual lawatan mengikut waktu berkumpul di jeti.",
        "question": "Bagaimana menyusun lawatan dengan anak kecil tanpa menaiki bot?",
        "answer": "Lihat kubah bata dan sungai dari kawasan awam kompleks. Pilih laluan darat dan elakkan kawasan menaiki bot."
      },
      "en": {
        "arrival": "Semeling Jetty Complex, Kampung Nakhoda Busu, Sungai Layar Ujong; arrange your ride back to Sungai Petani before departing if you do not have a car.",
        "plan": "Give the riverfront and exhibition separate time. If booking a boat, schedule the rest of the visit around its meeting time.",
        "question": "How can I visit with small children without taking a boat?",
        "answer": "View the brick dome and river from the public part of the complex. Use land paths and stay clear of the embarkation area."
      },
      "zh": {
        "arrival": "前往 Sungai Layar Ujong 的 Kampung Nakhoda Busu 士美岭码头综合区。没自驾的话，出发前约好回双溪大年的交通。",
        "plan": "码头岸边和红树林展览分别留时间。订船后，以码头集合时间倒排其他安排。",
        "question": "带幼儿又不坐船，可以怎么逛？",
        "answer": "从综合区公共部分看砖砌圆顶和河景。走陆上步道，避开乘船作业区。"
      }
    }
  },
  "tupah-forest": {
    "kind": "forest",
    "duration": "",
    "window": "closed",
    "fee": "closed",
    "related": [
      "bujang-valley-museum",
      "sungai-batu"
    ],
    "text": {
      "ms": {
        "arrival": "Pintu rekreasi Tupah dicapai melalui jalan Merbok–Lembah Bujang. Ketika ditutup, teruskan ke pintu muzium di Bukit Batu Pahat.",
        "plan": "Simpan laluan Tupah untuk selepas pembukaan semula. Pada hari penutupan, lawati galeri dan candi Lembah Bujang.",
        "question": "Boleh masuk dari tebing lain ketika pintu tutup?",
        "answer": "Tunggu pembukaan rasmi. Lawatan ganti terdekat ialah muzium arkeologi di Merbok."
      },
      "en": {
        "arrival": "The Tupah recreation entrance is reached via the Merbok–Lembah Bujang road. During closure, continue to the museum entrance at Bukit Batu Pahat.",
        "plan": "Save the Tupah route for after reopening. During closure, visit the Bujang Valley galleries and temple remains.",
        "question": "Can I use a different riverbank entrance during closure?",
        "answer": "Wait for official reopening. The archaeology museum in Merbok makes a nearby substitute."
      },
      "zh": {
        "arrival": "都巴森林游憩入口通往 Merbok–Lembah Bujang 公路。关闭期间可继续前往 Bukit Batu Pahat 的博物馆入口。",
        "plan": "把都巴溪游览留到重新开放后。关闭期间可改看布央谷博物馆和户外古庙。",
        "question": "入口关闭时可以从别处绕进溪边吗？",
        "answer": "请等正式重新开放。附近可替换的一站是 Merbok 的考古博物馆。"
      }
    }
  },
  "tsunami-gallery": {
    "kind": "museum",
    "duration": "30–60",
    "window": "museum",
    "fee": "ticket",
    "related": [
      "tanjung-dawai",
      "semeling-jetty"
    ],
    "text": {
      "ms": {
        "arrival": "Galeri di Kampung Kepala Jalan, Kota Kuala Muda. Gunakan pin galeri sebagai titik turun dan berjalan ke dataran selepas pameran.",
        "plan": "Mulakan pada waktu pagi untuk membaca kronologi dan melihat foto. Beri masa tambahan untuk dataran dan perahu peringatan.",
        "question": "Apakah yang wajar dibincangkan jika membawa anak belajar tentang tsunami?",
        "answer": "Mulakan dengan garis masa 26 Disember 2004. Selepas melihat perahu peringatan, bincangkan cara penduduk pesisir bersedia menghadapi bencana."
      },
      "en": {
        "arrival": "The gallery is in Kampung Kepala Jalan, Kota Kuala Muda. Use its pin for drop-off and walk to the square after the exhibition.",
        "plan": "Start in the morning to read the timeline and look at the photographs. Leave extra time for the square and memorial boats.",
        "question": "How can I explain the tsunami to children during the visit?",
        "answer": "Start with the timeline for 26 December 2004. After seeing the memorial boats, talk about how coastal communities prepare for disasters."
      },
      "zh": {
        "arrival": "展馆在瓜拉姆达 Kampung Kepala Jalan。以展馆定位下车，看完展览再步行到广场。",
        "plan": "上午先读展厅时间线与照片，另留一点时间看广场和纪念渔船。",
        "question": "带孩子来了解海啸，可以从哪里讲起？",
        "answer": "先看 2004 年 12 月 26 日的时间线，再借广场上的纪念渔船，和孩子谈谈沿海社区怎样防灾。"
      }
    }
  },
  "segantang-garam": {
    "kind": "stay",
    "duration": "",
    "window": "reservation",
    "fee": "booking",
    "related": [
      "semeling-jetty",
      "tanjung-dawai"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan titik daftar masuk yang diberi PPK Merbok; simpan pin Kuala Segantang Garam sebagai rujukan kawasan.",
        "plan": "Aturkan ketibaan pada waktu terang untuk mengenal kedudukan chalet dan pelantar sebelum membawa keluar peralatan memancing.",
        "question": "Boleh singgah memancing tanpa menempah chalet?",
        "answer": "Tanya PPK Merbok tentang akses pelantar untuk pelawat harian. Urusan chalet dan kebenaran menggunakan pelantar dibuat dengan pengusaha."
      },
      "en": {
        "arrival": "Use the check-in point supplied by PPK Merbok and keep the Kuala Segantang Garam pin as an area reference.",
        "plan": "Arrive in daylight to learn the layout of the chalets and deck before unpacking fishing equipment.",
        "question": "Can I fish without booking a chalet?",
        "answer": "Ask PPK Merbok about deck access for day visitors. Chalet booking and permission to use the deck are arranged with the operator."
      },
      "zh": {
        "arrival": "按 PPK Merbok 提供的入住点前往，把 Kuala Segantang Garam 定位作为区域参考。",
        "plan": "尽量在白天抵达。先认清木屋和平台的位置，再取出钓具。",
        "question": "不住木屋也能来钓鱼吗？",
        "answer": "先向 PPK Merbok 问清平台是否接待一日访客。木屋预订和平台使用均由经营方安排。"
      }
    }
  },
  "pasar-bisik-petai": {
    "kind": "market",
    "duration": "20–40",
    "window": "market",
    "fee": "shop",
    "related": [
      "bukit-h",
      "laman-fig-suhanis"
    ],
    "text": {
      "ms": {
        "arrival": "Pekan Tikam Batu, Mukim Pekula; pilih pin pasar petai sebelum masuk ke pekan.",
        "plan": "Mulakan ketika gerai aktif. Tanya penjual cara memilih dan menyimpan petai sebelum membeli.",
        "question": "Apa yang patut dibawa jika mahu membeli untuk perjalanan jauh?",
        "answer": "Bawa beg guna semula dan asingkan petai daripada beg pakaian."
      },
      "en": {
        "arrival": "Pekan Tikam Batu, Mukim Pekula; save the petai market pin before entering town.",
        "plan": "Start while stalls are active. Ask vendors how to choose and store petai before buying.",
        "question": "What should I bring if buying for a long journey?",
        "answer": "Bring a reusable bag and pack petai separately from clothing."
      },
      "zh": {
        "arrival": "前往 Mukim Pekula 的 Tikam Batu 镇，进镇前先保存臭豆集市定位。",
        "plan": "趁摊贩做生意时逛。购买前可问摊主怎样挑选和保存臭豆。",
        "question": "买完还要坐很久的车，要带什么？",
        "answer": "带可重复使用的袋子，把臭豆与衣物分开收纳。"
      }
    }
  },
  "laman-seni": {
    "kind": "street",
    "duration": "30–45",
    "window": "daylight",
    "fee": "public",
    "related": [
      "sungai-petani-clock-tower",
      "jubli-perak-park"
    ],
    "text": {
      "ms": {
        "arrival": "Mulakan di Jalan Ibrahim dari arah menara jam dan sambung ke lorong mural yang terbuka.",
        "plan": "Lawat pada waktu terang. Ambil satu foto seluruh lorong dahulu, kemudian satu foto mural yang menarik perhatian.",
        "question": "Di mana boleh berhenti jika lorong sibuk dengan penghantaran?",
        "answer": "Beralih ke kaki lima jalan utama dan kembali selepas laluan kosong."
      },
      "en": {
        "arrival": "Start on Jalan Ibrahim by the clock tower and continue to an open mural lane.",
        "plan": "Go in daylight. Capture the whole lane first, then a mural that catches your eye.",
        "question": "Where can I wait if the alley is busy with deliveries?",
        "answer": "Return to the main-street pavement and come back once the lane is clear."
      },
      "zh": {
        "arrival": "从依布拉欣路钟楼一侧出发，再走进开放的壁画巷。",
        "plan": "白天来更方便看画。先拍一张巷道全景，再近看最吸引你的一幅。",
        "question": "遇到店家卸货，可以在哪里等？",
        "answer": "先退到主街人行道，等巷道腾出后再进去。"
      }
    }
  },
  "laman-fig-suhanis": {
    "kind": "farm",
    "duration": "30–60",
    "window": "market",
    "fee": "booking",
    "related": [
      "semeling-jetty",
      "sungai-batu"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan pintu lawatan Laman Fig Suhanis di Semeling; atur perjalanan pulang jika tidak memandu.",
        "plan": "Jadikan tanaman strawberi dan buah tin sebagai dua hentian pendek supaya ada masa untuk bertanya di kaunter.",
        "question": "Apa yang boleh dibuat jika buah belum sedia dipetik?",
        "answer": "Lihat petak tanaman dari lorong pelawat dan tanya hasil lain yang boleh dibeli."
      },
      "en": {
        "arrival": "Use the Laman Fig Suhanis visitor entrance in Semeling. Arrange a return ride if you are not driving.",
        "plan": "Make the strawberry and fig beds two short stops and leave time for a question at the counter.",
        "question": "What can I do if the fruit is not ready to pick?",
        "answer": "View the beds from the visitor aisles and ask what other produce is for sale."
      },
      "zh": {
        "arrival": "从士美岭 Laman Fig Suhanis 的访客入口进园。没自驾的话提前约回程车。",
        "plan": "草莓区与无花果区分别停一停，留时间在柜台问当天供应。",
        "question": "果实还没到采摘期，能做什么？",
        "answer": "沿访客走道看栽培区，并问当天还能购买哪些农产。"
      }
    }
  },
  "tanjung-jaga": {
    "kind": "coast",
    "duration": "25–45",
    "window": "tide",
    "fee": "public",
    "related": [
      "pantai-murni",
      "titi-hayun"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan pin Geotapak Tanjung Jaga di Teluk Air, Yan. Pilih tempat turun di darat sebelum mendekati tepi air.",
        "plan": "Utamakan pandangan lapisan batu dari darat. Simpan laluan pulang yang sama dan jangan tunggu pasang menutupnya.",
        "question": "Perlu turun ke batu rendah untuk mengambil gambar?",
        "answer": "Tidak. Dari kawasan kering yang stabil, gunakan zum untuk merakam jalur batu."
      },
      "en": {
        "arrival": "Use the Tanjung Jaga Geosite pin at Teluk Air, Yan. Choose a land-side drop-off before approaching the waterfront.",
        "plan": "Start by viewing the rock bands from land. Keep the same way back and leave before the tide covers it.",
        "question": "Do I need to step onto low rocks to take photos?",
        "answer": "No. Use zoom from stable, dry ground to show the bands."
      },
      "zh": {
        "arrival": "定位铅县 Teluk Air 的丹绒惹加地质点，先在陆侧下车，再靠近岸边观察。",
        "plan": "从陆侧先看岩层，记住同一条回程路，别等涨潮把它盖住。",
        "question": "要下到低处岩石才能拍到岩层吗？",
        "answer": "不用。在干燥稳固的地面用变焦拍岩带即可。"
      }
    }
  },
  "titi-hayun": {
    "kind": "forest",
    "duration": "35–60",
    "window": "forest",
    "fee": "ticket",
    "related": [
      "seri-perigi",
      "pantai-murni"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan pintu Taman Eko Rimba Titi Hayun di Yan untuk lawatan sungai. Laluan ke gunung memerlukan masa berasingan.",
        "plan": "Mulakan di bahagian rendah dan berhenti di tempat pandang tebing yang dibuka. Rancang semula jika hujan lebat di hulu.",
        "question": "Sesuai untuk orang yang tidak mahu mendaki tangga panjang?",
        "answer": "Ya. Kekal di bahagian rekreasi bawah dan gunakan pintu taman sebagai titik mula dan tamat."
      },
      "en": {
        "arrival": "Use the Titi Hayun Forest Eco Park entrance in Yan for the stream visit. Allow separate time if heading uphill.",
        "plan": "Start in the lower park and stop at open bankside viewpoints. Change the plan if there is heavy rain upstream.",
        "question": "Can I visit without climbing the long flight of stairs?",
        "answer": "Yes. Stay in the lower recreation area and use the park entrance as your start and finish."
      },
      "zh": {
        "arrival": "想看溪就走铅县蒂蒂哈云森林生态公园的入口，上山路线需另排时间。",
        "plan": "先走下方园区，只在开放的岸边观景位置停留。上游遇大雨时改行程。",
        "question": "不想爬长台阶还能玩吗？",
        "answer": "可以。只游览下方休憩区，从同一公园入口进出。"
      }
    }
  },
  "seri-perigi": {
    "kind": "waterfall",
    "duration": "30–60",
    "window": "forest",
    "fee": "ticket",
    "related": [
      "titi-hayun",
      "pantai-murni"
    ],
    "text": {
      "ms": {
        "arrival": "Dari Yan, berhenti di pintu rekreasi Seri Perigi dan ikut trek yang terbuka hingga ke pandangan air terjun.",
        "plan": "Pilih sudut untuk melihat muka batu secara menyeluruh. Ambil foto sebelum mendekati tepi tebing dan gunakan laluan balik yang sama.",
        "question": "Bolehkah melihat air terjun tanpa berenang?",
        "answer": "Ya. Gunakan kawasan pandang darat dan lihat jatuhan air dari tempat kering."
      },
      "en": {
        "arrival": "From Yan, stop at the Seri Perigi recreation entrance and follow the open approach to the waterfall viewpoint.",
        "plan": "Choose a view of the whole rock face. Take photos before nearing the bank and retrace the same path.",
        "question": "Can I see the waterfall without swimming?",
        "answer": "Yes. Use the land-side viewing area and look at the cascade from dry ground."
      },
      "zh": {
        "arrival": "从铅镇到斯里柏里基游憩入口，沿开放的进场步道走到瀑布观景处。",
        "plan": "选一个能看到整面岩壁的角度，在靠近溪岸前先拍照，再沿原路返回。",
        "question": "不下水也能看瀑布吗？",
        "answer": "可以。从陆上观景区域的干燥位置看落水。"
      }
    }
  },
  "puteri-mandi": {
    "kind": "waterfall",
    "duration": "",
    "window": "forest",
    "fee": "trail",
    "related": [
      "titi-hayun",
      "seri-perigi"
    ],
    "text": {
      "ms": {
        "arrival": "Semak titik mula denai dengan petugas hutan. Jangan gunakan pin air terjun sebagai lokasi turun kereta.",
        "plan": "Peruntukkan masa berjalan dua hala. Pilih masa berundur sebelum masuk supaya perjalanan pulang masih terang.",
        "question": "Bagaimana jika papan denai hilang atau cuaca berubah?",
        "answer": "Patah balik bersama kumpulan melalui laluan yang telah dikenali. Tukar ke persinggahan mudah di kaki gunung."
      },
      "en": {
        "arrival": "Confirm the trailhead with forest staff. The waterfall pin itself is not the car drop-off.",
        "plan": "Allow time to walk both ways. Choose a turnaround time before going in so you return in daylight.",
        "question": "What if signs disappear or the weather changes?",
        "answer": "Turn back together along the known route. Switch to an easier foothill stop."
      },
      "zh": {
        "arrival": "先问林区人员步道起点在哪。瀑布定位本身不能当作汽车下车点。",
        "plan": "给双程徒步留出时间。进林前约好折返时间，确保白天走完回程。",
        "question": "找不到路标或碰上天气转变怎么办？",
        "answer": "结伴沿已经认识的路线原路退回，改去山脚更容易到达的景点。"
      }
    }
  },
  "sungai-teroi": {
    "kind": "forest",
    "duration": "35–60",
    "window": "forest",
    "fee": "ticket",
    "related": [
      "gunung-jerai",
      "batu-kapal"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan pintu Taman Eko Rimba Sungai Teroi di Jalan Gunung Jerai dari Gurun.",
        "plan": "Pilih laluan pendek bawah kanopi dahulu. Tinggalkan masa untuk turun dari jalan gunung sebelum gelap.",
        "question": "Boleh singgah jika jadual gunung padat?",
        "answer": "Ya, gunakan laluan pendek berhampiran pintu. Asingkan masa untuk pandangan di bahagian atas Gunung Jerai."
      },
      "en": {
        "arrival": "Use the Sungai Teroi Forest Eco Park entrance on Jalan Gunung Jerai from Gurun.",
        "plan": "Take a short path under the canopy first. Leave time to descend the mountain road before dark.",
        "question": "Can I stop if my mountain itinerary is tight?",
        "answer": "Yes, stick to a short path near the entrance. Give the upper Gunung Jerai views their own slot."
      },
      "zh": {
        "arrival": "从莪仑沿日莱峰山路到双溪特罗伊森林生态公园入口。",
        "plan": "先走林荫下的短段，留出天黑前驶下山路的时间。",
        "question": "山上行程排得紧，还来得及去吗？",
        "answer": "可以只走入口附近的短段。日莱峰高处的远景另留时段。"
      }
    }
  },
  "pulau-bidan": {
    "kind": "island",
    "duration": "",
    "window": "reservation",
    "fee": "boat",
    "related": [
      "pulau-songsong",
      "pantai-murni"
    ],
    "text": {
      "ms": {
        "arrival": "Simpan lokasi jeti darat yang diberikan operator. Pin Pulau Bidan membantu mengenal destinasi di laut.",
        "plan": "Bawa air dan beg kering. Sebelum turun, sahkan masa dan tempat bertemu kru semula.",
        "question": "Bagaimana merancang jika tidak mahu bermalam?",
        "answer": "Pilih perjalanan siang dengan masa pulang dipersetujui terlebih dahulu dan simpan arahan kru."
      },
      "en": {
        "arrival": "Save the mainland jetty given by your operator. The Pulau Bidan pin marks the destination offshore.",
        "plan": "Bring water and a dry bag. Confirm when and where to meet the crew again before going ashore.",
        "question": "How do I plan a trip without staying overnight?",
        "answer": "Choose a day trip with an agreed return time and keep the crew’s instructions."
      },
      "zh": {
        "arrival": "保存船家给的大陆码头位置。比丹岛定位标的是海上的目的地。",
        "plan": "带饮水和防水袋。登陆前先确认与船员再次会合的时间和地点。",
        "question": "不住岛上，要怎么安排行程？",
        "answer": "订当天往返的船，提前约好返程时间，并保存船家的指引。"
      }
    }
  },
  "pantai-murni": {
    "kind": "coast",
    "duration": "30–60",
    "window": "daylight",
    "fee": "public",
    "related": [
      "tanjung-jaga",
      "ladang-nipah"
    ],
    "text": {
      "ms": {
        "arrival": "Ikut Jalan Pantai Murni dari pekan Yan ke pintu persiaran tepi laut.",
        "plan": "Jika fokus pada matahari terbenam, datang sebelum senja supaya sempat memilih sudut dengan pulau yang terpisah jelas.",
        "question": "Adakah pin pantai sama dengan pintu persiaran?",
        "answer": "Untuk lawatan ini pilih Pantai Murni Waterfront, kemudian terus ke bahagian persiaran dan wakaf."
      },
      "en": {
        "arrival": "Follow Jalan Pantai Murni from Yan town to the waterfront promenade entrance.",
        "plan": "For sunset, arrive before dusk to choose a position where the island silhouettes are clearly separated.",
        "question": "Is the beach pin the same as the promenade entrance?",
        "answer": "Choose Pantai Murni Waterfront for this visit, then head for the promenade and gazebos."
      },
      "zh": {
        "arrival": "从铅镇沿 Jalan Pantai Murni 到海滨步道入口。",
        "plan": "如果特意看夕阳，天黑前抵达，选几座岛的剪影分得开的机位。",
        "question": "海滩定位和步道入口一样吗？",
        "answer": "这趟选 Pantai Murni Waterfront，再往有步道和凉亭的滨海区域走。"
      }
    }
  },
  "pulau-songsong": {
    "kind": "island",
    "duration": "",
    "window": "reservation",
    "fee": "boat",
    "related": [
      "pantai-murni",
      "pulau-bidan"
    ],
    "text": {
      "ms": {
        "arrival": "Tentukan jeti darat dengan pengusaha sekitar Kuala Sungai Udang sebelum menggunakan pin pulau.",
        "plan": "Susun masa pantai dan masa berlepas secara berasingan. Pilih kawasan pendaratan dan laluan pantai mengikut arahan kru.",
        "question": "Apakah yang perlu diberitahu kepada operator sebelum tempahan?",
        "answer": "Nyatakan bilangan penumpang, keperluan jaket keselamatan, sama ada mahu turun di pulau dan waktu pulang."
      },
      "en": {
        "arrival": "Confirm the mainland jetty with an operator around Kuala Sungai Udang before using the island pin.",
        "plan": "Plan beach time and boat departures separately. Follow the crew’s directions for the landing and shore access.",
        "question": "What should I tell the operator when booking?",
        "answer": "Give the passenger count, life-jacket needs, whether you want to go ashore and the return time you need."
      },
      "zh": {
        "arrival": "先向 Kuala Sungai Udang 一带的船家确认陆上码头，再使用松松岛定位。",
        "plan": "海滩停留和开船时间分开安排。按船员指引选择登陆点和海滩路线。",
        "question": "订船时要向运营方说明什么？",
        "answer": "说明人数、救生衣需求、是否要登岛，以及需要几点返程。"
      }
    }
  },
  "kampung-acheh": {
    "kind": "town",
    "duration": "30–45",
    "window": "daylight",
    "fee": "public",
    "related": [
      "pantai-murni",
      "wan-mat-saman-museum"
    ],
    "text": {
      "ms": {
        "arrival": "Masuk melalui jalan awam Kampung Acheh di Yan dan elakkan berhenti di hadapan pintu rumah.",
        "plan": "Berjalan perlahan dan hadkan lawatan kepada ruang awam. Gunakan sudut sisi untuk melihat bahagian bawah rumah bertiang.",
        "question": "Bolehkah melawat tanpa pemandu?",
        "answer": "Boleh untuk berjalan di jalan awam. Aturkan kunjungan dengan penduduk jika mahu melihat ruang rumah atau galeri komuniti."
      },
      "en": {
        "arrival": "Enter by public roads in Kampung Acheh, Yan, and avoid blocking household entrances.",
        "plan": "Walk slowly and stay in public areas. Look at the raised houses from the side to see the space beneath them.",
        "question": "Can I visit without a guide?",
        "answer": "Yes, for a walk along public roads. Arrange a visit with residents if you want to see a house interior or community exhibit."
      },
      "zh": {
        "arrival": "走铅县亚齐村的公共村道，停车别堵住住户入口。",
        "plan": "放慢脚步，在公共区域参观。从斜侧方看传统高脚屋，便于观察屋下空间。",
        "question": "没有向导也适合来吗？",
        "answer": "在公共村道散步可以自行安排。想参观室内或社区展览，先与村民约定。"
      }
    }
  },
  "gunung-jerai": {
    "kind": "mountain",
    "duration": "60–120",
    "window": "daylight",
    "fee": "mixed",
    "related": [
      "skyview-jerai",
      "batu-kapal"
    ],
    "text": {
      "ms": {
        "arrival": "Ambil Jalan Gunung Jerai dari Gurun, kemudian gunakan pin tempat pandang atau tarikan khusus yang dipilih.",
        "plan": "Bahagikan masa antara perjalanan mendaki, pandangan dataran dan perjalanan turun. Waktu untuk dek kaca dikira berasingan.",
        "question": "Boleh merancang semata-mata berdasarkan pin puncak?",
        "answer": "Simpan juga pin tempat pandang atau kemudahan yang hendak dilawati. Pintu masuk, tempat turun dan puncak bukan titik yang sama."
      },
      "en": {
        "arrival": "Take Jalan Gunung Jerai from Gurun and then select the pin for your chosen viewpoint or attraction.",
        "plan": "Plan the uphill drive, the views over the plain and the descent in separate blocks. Allow extra time for the glass deck.",
        "question": "Can I plan the trip using only the summit pin?",
        "answer": "Save a pin for the viewpoint or facility you intend to visit too. The entrance, drop-off and summit are separate points."
      },
      "zh": {
        "arrival": "从莪仑驶入 Jalan Gunung Jerai，然后按计划选择具体观景点或设施定位。",
        "plan": "把上山、看平原和下山分开排时间，想登玻璃平台则另留时段。",
        "question": "只保存峰顶定位就够了吗？",
        "answer": "还要保存你打算去的观景点或设施。入口、下车点与峰顶是不同位置。"
      }
    }
  },
  "wan-mat-saman-museum": {
    "kind": "museum",
    "duration": "30–45",
    "window": "museum",
    "fee": "ticket",
    "related": [
      "gunung-jerai",
      "skyview-jerai"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan Jalan Gunung Jerai, Kampung Titi Teras. Lawati hentian muzium ini sebelum memandu ke bahagian tinggi.",
        "plan": "Bezakan pameran daripada batu tanda di kaki gunung, dan kaitkan kedua-duanya dengan dataran sawah yang dilalui.",
        "question": "Apa yang boleh saya lihat jika ruang pameran tutup?",
        "answer": "Dari kawasan awam yang terbuka, lihat bangunan dan cari batu tanda; simpan lawatan dalam bangunan untuk sesi buka."
      },
      "en": {
        "arrival": "Use Jalan Gunung Jerai, Kampung Titi Teras. Make this museum stop before driving to the higher slopes.",
        "plan": "Separate the exhibition from the foothill marker, then connect both with the rice plain on the approach.",
        "question": "What can I see if the exhibition room is closed?",
        "answer": "From open public ground, look at the building and find the marker. Save the indoor visit for an opening session."
      },
      "zh": {
        "arrival": "导航到 Kampung Titi Teras 的 Jalan Gunung Jerai。把山脚馆舍安排在上山前一站。",
        "plan": "把展览和运河界碑分开看，再与来路经过的稻作平原联系起来。",
        "question": "室内展厅关了还能看什么？",
        "answer": "可从开放的公共区域看馆舍并找界碑，等开放时再进馆。"
      }
    }
  },
  "ladang-nipah": {
    "kind": "farm",
    "duration": "30–50",
    "window": "market",
    "fee": "shop",
    "related": [
      "pantai-murni",
      "tanjung-jaga"
    ],
    "text": {
      "ms": {
        "arrival": "Ikut Jalan Kuala Sedaka dari Yan; pilih pintu tetamu berhampiran tanda ladang.",
        "plan": "Beri masa melihat pelepah dahulu, kemudian pesan minuman dan tanya tentang nira pada hari lawatan.",
        "question": "Bolehkah singgah untuk minuman sahaja?",
        "answer": "Ya, jadikan kaunter minuman fokus lawatan singkat dan lihat pokok dari kawasan tetamu."
      },
      "en": {
        "arrival": "Take Jalan Kuala Sedaka from Yan and use the guest entrance near the farm sign.",
        "plan": "Give yourself time to see the fronds first, then order a drink and ask about the day’s nipa sap.",
        "question": "Can I stop just for a drink?",
        "answer": "Yes, use the drinks counter as the focus of a short visit and see the palms from the guest area."
      },
      "zh": {
        "arrival": "从铅镇沿 Jalan Kuala Sedaka 前往，从农场招牌旁的访客入口进入。",
        "plan": "先看水椰叶片，再点饮品并问当天的水椰汁供应。",
        "question": "只想停下来喝杯饮料可以吗？",
        "answer": "可以，把饮品柜台当作短停目的地，再从访客区看看水椰。"
      }
    }
  },
  "batu-kapal": {
    "kind": "geosite",
    "duration": "25–45",
    "window": "forest",
    "fee": "trail",
    "related": [
      "gunung-jerai",
      "sungai-teroi"
    ],
    "text": {
      "ms": {
        "arrival": "Simpan pin Geotapak Batu Kapal dan gunakan laluan masuk yang dibuka dari kawasan tinggi Gunung Jerai.",
        "plan": "Buat satu hentian untuk membaca bentuk bongkah sebelum mencari sudut foto. Elakkan menambah masa dengan mendaki permukaan batu.",
        "question": "Boleh singgah ketika permukaan basah?",
        "answer": "Pilih sesi lain jika laluan licin. Lihat bongkah dari tanah stabil di laluan terbuka."
      },
      "en": {
        "arrival": "Save the Batu Kapal Geosite pin and use the open trail entrance from the upper Gunung Jerai area.",
        "plan": "Stop to read the shape of the blocks before choosing a photo angle. Keep to the path rather than climbing the rock face.",
        "question": "Can I stop when the surfaces are wet?",
        "answer": "Choose another time if the approach is slippery. View the rocks from stable ground on the open path."
      },
      "zh": {
        "arrival": "保存船石地质点定位，从日莱峰高处区域的开放步道入口进入。",
        "plan": "先停下辨认巨石轮廓，再找拍摄角度。留在步道上，无需攀岩。",
        "question": "石面潮湿时还能去吗？",
        "answer": "进场小路打滑就改期。参观时从开放步道的稳固地面看岩块。"
      }
    }
  },
  "skyview-jerai": {
    "kind": "viewpoint",
    "duration": "20–45",
    "window": "market",
    "fee": "ticket",
    "related": [
      "gunung-jerai",
      "batu-kapal"
    ],
    "text": {
      "ms": {
        "arrival": "Ikut Jalan Gunung Jerai dari Gurun ke The Jerai Hill Resort dan pilih pin Jerai Sky View.",
        "plan": "Simpan masa untuk kaunter, giliran masuk dan pemandangan. Pilih waktu ketika dataran kelihatan jika tujuan utama ialah foto panorama.",
        "question": "Perlu membawa pelindung kasut sendiri?",
        "answer": "The Jerai Hill Resort menyenaraikan pelindung kasut untuk dek kaca sebagai kemudahan percuma."
      },
      "en": {
        "arrival": "Take the mountain road from Gurun to The Jerai Hill Resort and select the Jerai Sky View pin.",
        "plan": "Allow time for the counter, the queue and the view. Go when the plain is visible if panorama photography is your priority.",
        "question": "Do I need to bring my own shoe covers?",
        "answer": "The Jerai Hill Resort lists complimentary shoe covers for the glass deck."
      },
      "zh": {
        "arrival": "从莪仑沿山路到 The Jerai Hill Resort，选 Jerai Sky View 的观景台定位。",
        "plan": "给售票、排队和看景都留出时间。专为拍全景来时，尽量选能看到平原的时段。",
        "question": "要自带鞋套吗？",
        "answer": "度假区的玻璃平台项目资料列明提供免费鞋套。"
      }
    }
  },
  "pusat-mempelam": {
    "kind": "farm",
    "duration": "30–60",
    "window": "market",
    "fee": "shop",
    "related": [
      "ladang-nipah",
      "pantai-murni"
    ],
    "text": {
      "ms": {
        "arrival": "Masuk ke Pusat Pertanian Sala Kanan di Kota Sarang Semut untuk mencari bahagian mempelam.",
        "plan": "Mulakan di ruang pengenalan varieti dan asingkan masa untuk jualan jika ingin membawa pulang buah atau produk.",
        "question": "Boleh membandingkan varieti tanpa membeli buah?",
        "answer": "Ya, fokus pada label, warna dan bentuk di ruang pameran yang dibuka."
      },
      "en": {
        "arrival": "Enter the Sala Kanan Agricultural Centre in Kota Sarang Semut to find the mango section.",
        "plan": "Start with the variety displays. Allow separate shopping time if you want fruit or processed products to take home.",
        "question": "Can I compare varieties without buying fruit?",
        "answer": "Yes. Focus on the labels, colours and shapes in the open display area."
      },
      "zh": {
        "arrival": "到 Kota Sarang Semut 的 Sala Kanan 农业中心，再找芒果展区。",
        "plan": "先看品种介绍。想带走鲜果或加工品的话，购物另留时间。",
        "question": "不买芒果也可以比较品种吗？",
        "answer": "可以。在开放展区看品种标签、果皮颜色和形状。"
      }
    }
  },
  "bukit-h": {
    "kind": "trail",
    "duration": "",
    "window": "forest",
    "fee": "trail",
    "related": [
      "pasar-bisik-petai",
      "jubli-perak-park"
    ],
    "text": {
      "ms": {
        "arrival": "Navigasi ke titik pendakian Bukit H berhampiran Taman Seri Jenaris, bukan ke bukit sahaja.",
        "plan": "Tetapkan masa berpatah balik sebelum mendaki, dan kurangkan jarak jika laluan belum biasa dengan kumpulan.",
        "question": "Bagaimana jika mahu sekadar melihat pemandangan pendek?",
        "answer": "Pilih bahagian permulaan yang dibuka, berhenti di ruang lapang pertama dan kembali melalui denai sama."
      },
      "en": {
        "arrival": "Navigate to the Bukit H trailhead near Taman Seri Jenaris rather than the general hill pin.",
        "plan": "Set a turnaround time before climbing and shorten the walk if the group is unfamiliar with the route.",
        "question": "What if I just want a short walk and a view?",
        "answer": "Follow the open first section, stop at the first clearing and retrace your route."
      },
      "zh": {
        "arrival": "导航到 Taman Seri Jenaris 附近的 H 山步道起点。",
        "plan": "登山前约定折返时间。同行者不熟悉路线时，缩短行程。",
        "question": "只想走一小段、看看远景，怎么安排？",
        "answer": "走开放的起始段，到第一处开阔点就折返。"
      }
    }
  },
  "pulau-telur": {
    "kind": "island",
    "duration": "",
    "window": "reservation",
    "fee": "boat",
    "related": [
      "pulau-songsong",
      "pantai-murni"
    ],
    "text": {
      "ms": {
        "arrival": "Gunakan jeti yang diberikan operator dan simpan pin pulau untuk mengenal garis pesisir dari bot.",
        "plan": "Gabungkan pandangan Pulau Telur dengan laluan bot lain di Yan sambil menjaga jarak daripada pantai penyu.",
        "question": "Bagaimana jika masa bot terhad?",
        "answer": "Lihat bentuk pulau dari laut dan teruskan laluan. Elakkan menjadualkan pendaratan bagi hentian pandang singkat."
      },
      "en": {
        "arrival": "Use the jetty given by the operator and keep the island pin to recognise the shoreline from the boat.",
        "plan": "Combine an offshore view of Telur with another Yan boat stop while keeping clear of the turtle beach.",
        "question": "What if boat time is limited?",
        "answer": "See the shape of the island from the water and continue. Leave landing off a short viewing itinerary."
      },
      "zh": {
        "arrival": "按船家给出的码头上船，用海岛定位辨认特鲁岛的岸线。",
        "plan": "把海上看特鲁岛排进铅县的游船路线，并与海龟产卵沙滩保持距离。",
        "question": "船上时间不多，怎么安排？",
        "answer": "从海上看岛屿轮廓后继续航行。短暂停留无需安排登陆。"
      }
    }
  },
  "pasar-bisik-penaga": {
    "kind": "market",
    "duration": "25–45",
    "window": "market",
    "fee": "shop",
    "related": [
      "tsunami-gallery",
      "jubli-perak-park"
    ],
    "text": {
      "ms": {
        "arrival": "Ambil laluan darat ke Penaga, Pulau Pinang. Gunakan pin pasar di sebelah Penaga untuk perjalanan pergi dan balik.",
        "plan": "Utamakan jualan pagi. Berdiri di sisi untuk melihat proses tawar-menawar dan asingkan masa membeli hasil basah.",
        "question": "Sesuai membeli ikan jika masih meneruskan perjalanan seharian?",
        "answer": "Lebih mudah membeli pada hentian akhir, atau bawa bekas berpenebat dan simpan hasil laut sejuk."
      },
      "en": {
        "arrival": "Take the overland route to Penaga, Penang. Use the market pin on the Penaga side for both your arrival and return.",
        "plan": "Go for morning trading. Observe the bids from the side and set aside extra time if buying fresh seafood.",
        "question": "Should I buy fish if I still have a full day of touring?",
        "answer": "It is easier at the end of the day. Otherwise bring an insulated container and keep the seafood cold."
      },
      "zh": {
        "arrival": "从陆路前往槟城 Penaga，来回都使用 Penaga 一侧的鱼市定位。",
        "plan": "安排上午来。站到一侧观察耳语议价，打算买鲜鱼的话另留购买时间。",
        "question": "接下来还要逛一整天，适合买鱼吗？",
        "answer": "最好把鱼市安排在采购行程最后一站。若先买，带保冷容器并保持海产低温。"
      }
    }
  }
};
