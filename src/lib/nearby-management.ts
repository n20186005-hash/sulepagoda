import type { NearbyLanguage, NearbyPlace } from './nearby';

const names: Record<string, Record<Exclude<NearbyLanguage, 'en'>, string>> = {
  'yangon-city-hall': { zh: '仰光市发展委员会', my: 'ရန်ကုန်မြို့တော် စည်ပင်သာယာရေးကော်မတီ', ja: 'ヤンゴン市開発委員会', ko: '양곤시 개발위원회' },
  'the-secretariat': { zh: '秘书处保护小组', my: 'ဝန်ကြီးများရုံး ထိန်းသိမ်းရေးအဖွဲ့', ja: '旧政庁保存グループ', ko: '옛 청사 보존 그룹' },
  'yangon-central-station': { zh: '缅甸铁路', my: 'မြန်မာ့မီးရထား', ja: 'ミャンマー国鉄', ko: '미얀마 철도' },
  'holy-trinity-cathedral': { zh: '缅甸圣公会', my: 'မြန်မာနိုင်ငံ အင်္ဂလီကန်အသင်းတော်', ja: 'ミャンマー聖公会', ko: '미얀마 성공회' },
  'st-marys-cathedral': { zh: '天主教仰光总教区', my: 'ရန်ကုန် ရိုမန်ကက်သလစ် ဂိုဏ်းချုပ်သာသနာ', ja: 'カトリック・ヤンゴン大司教区', ko: '천주교 양곤 대교구' },
  'immanuel-baptist-church': { zh: '以马内利浸信会教会', my: 'ဧမာနွေလ နှစ်ခြင်းအသင်းတော်', ja: 'インマヌエル・バプテスト教会', ko: '임마누엘 침례교회' },
  'the-strand-yangon': { zh: '仰光斯特兰德酒店', my: 'ရန်ကုန် စထရန်းဟိုတယ်', ja: 'ザ・ストランド・ヤンゴン', ko: '더 스트랜드 양곤' },
  'yangon-general-post-office': { zh: '缅甸邮政', my: 'မြန်မာ့စာတိုက်', ja: 'ミャンマー郵便', ko: '미얀마 우정' },
  'yangon-custom-house': { zh: '缅甸海关局', my: 'အကောက်ခွန်ဦးစီးဌာန', ja: 'ミャンマー税関局', ko: '미얀마 관세청' },
  'myanma-port-authority-building': { zh: '缅甸港务局', my: 'မြန်မာ့ဆိပ်ကမ်းအာဏာပိုင်', ja: 'ミャンマー港湾公社', ko: '미얀마 항만청' },
  'botahtaung-pagoda': { zh: '波特塘佛塔管理委员会', my: 'ဗိုလ်တထောင်ဘုရား ဂေါပကအဖွဲ့', ja: 'ボータタウン・パゴダ管理委員会', ko: '보타타웅 파고다 관리위원회' },
  'shwedagon-pagoda': { zh: '仰光大金塔管理委员会', my: 'ရွှေတိဂုံစေတီတော် ဂေါပကအဖွဲ့', ja: 'シュエダゴン・パゴダ管理委員会', ko: '슈웨다곤 파고다 관리위원회' },
  'maha-wizaya-pagoda': { zh: '玛哈维扎亚佛塔管理委员会', my: 'မဟာဝိဇယစေတီတော် ဂေါပကအဖွဲ့', ja: 'マハー・ウィザヤ・パゴダ管理委員会', ko: '마하 위자야 파고다 관리위원회' },
  'chaukhtatgyi-buddha-temple': { zh: '乔达基卧佛寺管理委员会', my: 'ခြောက်ထပ်ကြီးဘုရား ဂေါပကအဖွဲ့', ja: 'チャウッタッジー仏塔管理委員会', ko: '차욱타지 불탑 관리위원회' },
  'ngahtatgyi-buddha-temple': { zh: '五层佛塔管理委员会', my: 'ငါးထပ်ကြီးဘုရား ဂေါပကအဖွဲ့', ja: 'ガータッジー仏塔管理委員会', ko: '응아타지 불탑 관리위원회' },
  'kaba-aye-pagoda': { zh: '世界和平塔管理委员会', my: 'ကမ္ဘာအေးစေတီတော် ဂေါပကအဖွဲ့', ja: 'カバーエー・パゴダ管理委員会', ko: '카바에 파고다 관리위원회' },
  'national-museum-yangon': { zh: '缅甸考古与国家博物馆司', my: 'ရှေးဟောင်းသုတေသနနှင့် အမျိုးသားပြတိုက်ဦးစီးဌာန', ja: 'ミャンマー考古・国立博物館局', ko: '미얀마 고고학·국립박물관국' },
  'gandhi-hall-yangon': { zh: '圣雄甘地纪念信托', my: 'မဟတ္တမဂန္ဒီ အထိမ်းအမှတ် ရန်ပုံငွေအဖွဲ့', ja: 'マハトマ・ガンディー記念トラスト', ko: '마하트마 간디 기념 신탁' },
};

export function managementName(place: NearbyPlace, lang: NearbyLanguage) {
  return lang === 'en' ? place.manager : names[place.slug]?.[lang];
}
