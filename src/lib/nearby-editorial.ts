import content from './nearby-editorial.json';
import supplementalPhotos from './nearby-extra-photos.json';
import type { NearbyLanguage, NearbyPlace } from './nearby';

const text = content as Record<string, Record<NearbyLanguage, {
  history: string;
  photoTip: string;
  stewardship?: string;
}> & { managementSource?: string }>;

export const editorialLabels = {
  en: {
    about: 'About', history: 'History, architecture and what to notice', fromSule: 'Directions from Sule Pagoda',
    visit: 'Visit tips', walk: 'Walk from Sule Pagoda. Use the destination below and follow the pedestrian route to the named entrance or public frontage.',
    drive: 'From Sule Pagoda, take a taxi to the named entrance shown below. Set the same gate as your pickup point if the site has several entrances.',
    next: 'What can I visit on the same outing?', contact: 'Visitor information and management source',
    manager: 'Responsible organization', homeIntro: 'Walk from Sule Pagoda to civic landmarks or plan a separate trip to the pagodas and lakes farther out.',
  },
  zh: {
    about: '关于', history: '历史背景、建筑特色与观察重点', fromSule: '从苏雷佛塔出发的路线',
    visit: '游览建议', walk: '从苏雷佛塔步行出发，按下方路线前往该景点的访客入口或公开街面。',
    drive: '从苏雷佛塔打车到下方所列的景点入口。如果园区有多个门，返程也约在同一处上车。',
    next: '同一天适合顺访哪里？', contact: '游览与管理资料',
    manager: '管理主体', homeIntro: '从苏雷佛塔步行走访老城区地标，也可以另安排稍远的佛塔与湖畔行程。',
  },
  my: {
    about: 'အကြောင်း', history: 'သမိုင်း၊ ဗိသုကာနှင့် ကြည့်ရှုစရာများ', fromSule: 'ဆူးလေဘုရားမှ လမ်းညွှန်',
    visit: 'လည်ပတ်ရန် အကြံပြုချက်', walk: 'ဆူးလေဘုရားမှ အောက်ပါလူသွားလမ်းကြောင်းအတိုင်း ဧည့်ဝင်ပေါက် သို့မဟုတ် အများသုံးလမ်းဘက်သို့ လျှောက်ပါ။',
    drive: 'ဆူးလေဘုရားမှ အောက်ပါအမည်ပါ ဝင်ပေါက်သို့ တက္ကစီစီးပါ။ တံခါးများစွာ ရှိလျှင် အပြန်တွင် တံခါးတစ်ခုတည်း၌ ပြန်ဆုံပါ။',
    next: 'တစ်ခရီးတည်း ဘယ်နေရာကို ဆက်သွားရမလဲ။', contact: 'လည်ပတ်ရေးနှင့် စီမံခန့်ခွဲမှု အချက်အလက်',
    manager: 'တာဝန်ရှိအဖွဲ့', homeIntro: 'ဆူးလေဘုရားမှ မြို့လယ်အထင်ကရနေရာများသို့ လျှောက်နိုင်ပြီး ဘုရားများနှင့် ရေကန်များသို့ သီးခြားခရီးစီစဉ်နိုင်သည်။',
  },
  ja: {
    about: 'について', history: '歴史・建築・観察のポイント', fromSule: 'スーレー・パゴダからの経路',
    visit: '見学のヒント', walk: 'スーレー・パゴダから下の徒歩経路をたどり、見学者入口または公道に面した正面へ向かいます。',
    drive: 'スーレー・パゴダから下に示す入口までタクシーで向かいます。門が複数ある場合、帰りも同じ門を待ち合わせ場所にします。',
    next: '同じ日にどこを回れますか？', contact: '見学と管理の資料',
    manager: '管理・運営主体', homeIntro: 'スーレー・パゴダから中心街の名所を歩くほか、少し離れた仏塔や湖畔を巡る行程も組めます。',
  },
  ko: {
    about: '소개', history: '역사·건축과 관찰할 부분', fromSule: '술레 파고다에서 출발하는 경로',
    visit: '관람 팁', walk: '술레 파고다에서 아래 도보 경로를 따라 방문객 입구나 공공 도로에 면한 정면으로 가세요.',
    drive: '술레 파고다에서 아래 표시된 입구까지 택시를 타세요. 문이 여러 곳이면 돌아갈 때도 같은 문에서 만나세요.',
    next: '같은 날 어디를 함께 둘러볼 수 있나요?', contact: '관람 및 관리 자료',
    manager: '관리 주체', homeIntro: '술레 파고다에서 도심 명소까지 걷거나 조금 떨어진 불탑과 호숫가를 별도 일정으로 둘러보세요.',
  },
};

export function aboutHeading(lang: NearbyLanguage, name: string) {
  const about = editorialLabels[lang].about;
  return lang === 'en' || lang === 'zh'
    ? `${about}${lang === 'en' ? ' ' : ''}${name}`
    : `${name}${lang === 'ja' ? '' : ' '}${about}`;
}

const comparable: Record<string, string> = {
  'yangon-city-hall': 'yangon-central-station',
  'maha-bandula-park': 'yangon-city-hall',
  'high-court-building': 'maha-bandula-park',
  'the-secretariat': 'st-marys-cathedral',
  'bogyoke-aung-san-market': 'holy-trinity-cathedral',
  'yangon-central-station': 'yangon-city-hall',
  'holy-trinity-cathedral': 'bogyoke-aung-san-market',
  'st-marys-cathedral': 'the-secretariat',
  'musmeah-yeshua-synagogue': 'guanyin-gumiao',
  'kheng-hock-keong': 'guanyin-gumiao',
  'guanyin-gumiao': 'kheng-hock-keong',
  'immanuel-baptist-church': 'maha-bandula-park',
  'the-strand-yangon': 'yangon-general-post-office',
  'yangon-general-post-office': 'the-strand-yangon',
  'yangon-custom-house': 'myanma-port-authority-building',
  'myanma-port-authority-building': 'yangon-custom-house',
  'botahtaung-pagoda': 'yangon-general-post-office',
  'shwedagon-pagoda': 'maha-wizaya-pagoda',
  'maha-wizaya-pagoda': 'shwedagon-pagoda',
  'chaukhtatgyi-buddha-temple': 'ngahtatgyi-buddha-temple',
  'ngahtatgyi-buddha-temple': 'chaukhtatgyi-buddha-temple',
  'kaba-aye-pagoda': 'inya-lake',
  'national-museum-yangon': 'peoples-square-park',
  'kandawgyi-lake': 'karaweik-palace',
  'karaweik-palace': 'kandawgyi-lake',
  'yangon-zoological-gardens': 'kandawgyi-lake',
  'peoples-square-park': 'shwedagon-pagoda',
  'inya-lake': 'kaba-aye-pagoda',
  'national-theatre-yangon': 'national-museum-yangon',
  'bengali-sunni-jameh-mosque': 'yangon-city-hall',
  'gandhi-hall-yangon': 'yangon-general-post-office',
  'surti-sunni-jamah-mosque': 'bengali-sunni-jameh-mosque',
};

export function editorialFor(place: NearbyPlace, lang: NearbyLanguage) {
  const entry = text[place.slug];
  const images: Record<string, { path: string; source: string; credit: string; width: number; height: number }> = supplementalPhotos;
  return {
    ...entry[lang],
    managementSource: entry.managementSource,
    nextSlug: comparable[place.slug],
    extraPhoto: images[place.slug],
  };
}
