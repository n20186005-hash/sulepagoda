import { buildAlternates, languagesList } from '../i18n/ui';
import data from './nearby-data.json';
import addedVenueDetails from './nearby-venue.json';

export const places = data;
export type NearbyPlace = (typeof places)[number];
export const nearbyLanguages = languagesList;
export type NearbyLanguage = (typeof nearbyLanguages)[number];

export const heritageSource = 'https://travelyangon.com/heritage-buildings-and-historical-legacy-of-yangon/';
export const tourismMap = 'https://travelyangon.com/wp-content/uploads/2026/09/Yangon-Map-2026.pdf';

export const nearbyLabels: Record<string, string> = {
  en: 'Nearby attractions',
  zh: '周边景点',
  my: 'အနီးအနားရှိ လည်ပတ်စရာများ',
  ja: '周辺の観光スポット',
  ko: '주변 관광지',
};

export function nearbyAlternates(path = '') {
  return buildAlternates(`nearby/${path}`);
}

export function mapFor(place: NearbyPlace) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(place))}`;
}

export function placeImage(place: NearbyPlace) {
  return `/nearby/${place.slug}.webp`;
}

export const accessNotes: Record<string, Record<'en' | 'zh', string[]>> = {
  civic: {
    en: ['See the exterior from the public street. Interior access follows the building’s own rules.', 'Viewing from the street is free.', 'Photograph the façade from the opposite pavement where there is room to stop.'],
    zh: ['可从公共街道观赏外观。入内按建筑本身的管理规定。', '在街道看外观免费。', '选择有空间停留的对侧人行道拍摄立面。'],
  },
  park: {
    en: ['Visit in daylight and follow the hours posted at the gate you use.', 'Check the selected entrance for any admission charges.', 'Use a path edge to frame the foreground without stepping onto closed ground.'],
    zh: ['白天到访，并留意所选入口张贴的开放时间。', '如有入园费用，以所选入口公布的票价为准。', '在步道边缘取前景，避开封闭的草地。'],
  },
  worship: {
    en: ['Ask about visitor access outside worship times and give services priority.', 'Street-side viewing is free. Ask at the gate about indoor access.', 'Ask before photographing inside and keep the entrance clear.'],
    zh: ['先询问礼拜时段之外的访客安排，礼拜活动优先。', '在街边看外观免费，入内事宜请在门口询问。', '拍摄室内前先征得同意，给入口留出通道。'],
  },
  market: {
    en: ['Plan for a daytime visit. Individual stall hours vary.', 'Allow for the purchases you choose to make in the market.', 'Ask before photographing people or displays in an individual stall.'],
    zh: ['安排白天到访，各摊位的营业时段不同。', '按自己打算购买的商品准备预算。', '拍摄摊位陈列或人物前先询问店家。'],
  },
  museum: {
    en: ['Use the designated visitor entrance for today’s opening and last-admission times.', 'Consult the venue’s current ticket board for admission and any guided visit.', 'Look for the venue’s photography signs before taking indoor or exhibit photos.'],
    zh: ['从指定访客入口查看当天开放和最晚入场时间。', '门票和导览费用以场馆当日公布的信息为准。', '拍摄室内或展品前，先查看场馆的摄影标识。'],
  },
  pagoda: {
    en: ['Visit during posted hours and leave extra time for full-moon observances.', 'Check the entrance board for any foreign-visitor ticket.', 'Remove footwear where directed. Photograph from the side without interrupting worship.'],
    zh: ['按入口公告时段参观，满月法会日多留一些时间。', '如有外国游客门票，请在入口查看票价。', '按现场要求脱鞋，在侧边拍摄并避开正在礼拜的人。'],
  },
  hotel: {
    en: ['Check opening or reservation times for the dining room, venue or guest entrance you intend to use.', 'Dining, performances or accommodation are priced by the venue.', 'Use a public viewpoint for the full exterior and respect guest areas.'],
    zh: ['按用餐、演出或住宿需求，查询对应入口的营业和预约时段。', '用餐、演出或住宿由场馆定价。', '从公共机位拍摄完整外观，给宾客区域留出空间。'],
  },
};

export function placeText(place: NearbyPlace, lang: NearbyLanguage) {
  if (lang === 'en') return { name: place.en, body: place.body, route: place.walk };
  if (lang === 'zh') return { name: place.zh, body: place.bodyZh, route: place.walkZh };
  return place.translations[lang];
}

export const nearbyCopy: Record<string, [string, string, string]> = {
  'Attractions near Sule Pagoda': ['ဆူးလေဘုရားအနီးရှိ လည်ပတ်စရာများ', 'スーレー・パゴダ周辺の観光スポット', '술레 파고다 주변 관광지'],
  'Explore Yangon from Sule Pagoda, from downtown heritage streets and riverfront buildings to places of worship and lakeside stops.': ['ဆူးလေဘုရားမှ စတင်၍ ရန်ကုန်မြို့လယ် သမိုင်းဝင်လမ်းများ၊ ကမ်းနားအဆောက်အအုံများ၊ ဝတ်ပြုရာနေရာများနှင့် ကန်ဘေးအပန်းဖြေနေရာများကို လည်ပတ်ပါ။', 'スーレー・パゴダを起点に、ヤンゴン中心部の歴史ある街路、川沿いの建築、礼拝施設、湖畔を巡ります。', '술레 파고다에서 출발해 양곤 도심의 역사 거리, 강변 건축물, 예배 공간과 호숫가를 둘러보세요.'],
  'Sule Pagoda guide': ['ဆူးလေဘုရား လမ်းညွှန်', 'スーレー・パゴダ案内', '술레 파고다 안내'],
  'Visit, Photos & Map': ['လည်ပတ်ရန်၊ ဓာတ်ပုံနှင့် မြေပုံ', '見学・写真・地図', '방문·사진·지도'],
  'Breadcrumb': ['လက်ရှိနေရာ', '現在の位置', '현재 위치'],
  'Open this place in Google Maps': ['ဤနေရာကို Google Maps တွင် ဖွင့်ရန်', 'この場所をGoogleマップで開く', 'Google 지도에서 이 장소 열기'],
  'Photo source': ['ဓာတ်ပုံရင်းမြစ်', '写真の出典', '사진 출처'],
  'Essential information': ['အခြေခံအချက်အလက်', '基本情報', '기본 정보'],
  'Address': ['လိပ်စာ', '住所', '주소'],
  'Management': ['စီမံခန့်ခွဲသူ', '管理主体', '관리 주체'],
  'Opening and access': ['ဖွင့်ချိန်နှင့် ဝင်ရောက်ခြင်း', '開場時間と見学方法', '운영 시간과 입장'],
  'Admission': ['ဝင်ကြေး', '入場料', '입장료'],
  'Visit route': ['လည်ပတ်မည့်လမ်းကြောင်း', '見学ルート', '관람 동선'],
  'Photography and visiting tips': ['ဓာတ်ပုံနှင့် လည်ပတ်စရာ အကြံပြုချက်', '撮影と見学のヒント', '사진 촬영과 관람 팁'],
  'Getting there': ['သွားရောက်ပုံ', 'アクセス', '가는 방법'],
  'Use the address below as your destination when planning a walk or arranging a taxi from Sule Pagoda.': ['ဆူးလေဘုရားမှ လမ်းလျှောက်ရန် သို့မဟုတ် တက္ကစီခေါ်ရန် အောက်ပါလိပ်စာကို ခရီးဆုံးအဖြစ် အသုံးပြုပါ။', 'スーレー・パゴダから歩く場合やタクシーを手配する場合は、下記の住所を行き先に指定します。', '술레 파고다에서 걸어가거나 택시를 탈 때는 아래 주소를 목적지로 사용하세요.'],
  'Map and directions': ['မြေပုံနှင့် လမ်းညွှန်', '地図と経路', '지도와 경로'],
  'Visitor reviews': ['ဧည့်သည် သုံးသပ်ချက်များ', '訪問者の口コミ', '방문객 후기'],
  'Read reviews for this place on Google Maps': ['ဤနေရာ၏ သုံးသပ်ချက်များကို Google Maps တွင် ဖတ်ရန်', 'Googleマップでこの場所の口コミを読む', 'Google 지도에서 이 장소의 후기 보기'],
  'Frequently asked questions': ['မေးလေ့ရှိသော မေးခွန်းများ', 'よくある質問', '자주 묻는 질문'],
  'Where is it?': ['ဘယ်နေရာမှာလဲ။', '場所はどこですか？', '어디에 있나요?'],
  'When should I visit?': ['ဘယ်အချိန်သွားရမလဲ။', 'いつ訪れるのがよいですか？', '언제 방문하면 좋나요?'],
  'What does a visit cost?': ['လည်ပတ်ရန် ဘယ်လောက်ကုန်ကျသလဲ။', '見学料金はいくらですか？', '관람 비용은 얼마인가요?'],
  'Where can I take photos?': ['ဘယ်နေရာမှာ ဓာတ်ပုံရိုက်လို့ရသလဲ။', 'どこで撮影できますか？', '어디에서 사진을 찍을 수 있나요?'],
  'How should I plan my first stop?': ['ရောက်လျှင် ဘယ်နေရာကို အရင်သွားရမလဲ။', '着いたらどこから見ればよいですか？', '도착하면 어디부터 보면 좋나요?'],
  'Explore nearby': ['အနီးအနား လည်ပတ်ရန်', '周辺を巡る', '주변 둘러보기'],
  'See all Yangon attractions': ['ရန်ကုန် လည်ပတ်စရာအားလုံး ကြည့်ရန်', 'ヤンゴンの周辺スポット一覧', '양곤 주변 관광지 전체 보기'],
  'Visitor references': ['ခရီးသွား အကိုးအကား', '見学資料', '관람 자료'],
  'Yangon heritage buildings': ['ရန်ကုန် အမွေအနှစ်အဆောက်အအုံများ', 'ヤンゴンの歴史的建築', '양곤 역사 건축물'],
  'Yangon visitor map': ['ရန်ကုန် ခရီးသွားမြေပုံ', 'ヤンゴン観光地図', '양곤 관광 지도'],
};

export function nearbyCopyFor(lang: NearbyLanguage, en: string, zh: string) {
  if (lang === 'en') return en;
  if (lang === 'zh') return zh;
  return nearbyCopy[en][translationIndex[lang]];
}

const translationIndex = { my: 0, ja: 1, ko: 2 } as const;

const localizedAccess: Record<string, [string[], string[], string[]]> = {
  civic: [
    ['အများသုံးလမ်းမှ အပြင်ပိုင်းကို ကြည့်ပါ။ အတွင်းဝင်ခွင့်မှာ သက်ဆိုင်ရာ စည်းကမ်းအတိုင်း ဖြစ်သည်။', 'လမ်းပေါ်မှ ကြည့်ရန် အခမဲ့ဖြစ်သည်။', 'နေရာကျယ်သည့် လမ်းတစ်ဖက်လူသွားလမ်းမှ မျက်နှာစာကို ရိုက်ပါ။'],
    ['外観は公道から見学できます。内部への立ち入りは施設の規則に従います。', '公道からの外観見学は無料です。', '立ち止まれる幅のある向かい側の歩道から正面を撮影します。'],
    ['공공 도로에서 외관을 볼 수 있습니다. 내부 출입은 시설 규정을 따르세요.', '길에서 외관을 보는 데에는 비용이 들지 않습니다.', '건너편 보도의 멈춰 설 공간에서 정면을 촬영하세요.'],
  ],
  park: [
    ['နေ့ခင်းဘက် သွားပြီး သုံးမည့်တံခါးရှိ ဖွင့်ချိန်ကို ကြည့်ပါ။', 'ဝင်ကြေးရှိပါက ဝင်ပေါက်တွင် ဖော်ပြထားသည်။', 'ပိတ်ထားသော မြေပြင်ပေါ်မတက်ဘဲ လမ်းဘေးမှ ရှေ့မြင်ကွင်းကို ပုံဖော်ပါ။'],
    ['日中に訪れ、利用する門の開場時間に従います。', '入園料は利用する門の掲示を確認します。', '立入禁止の地面に入らず、園路の端から手前の景色も写します。'],
    ['낮에 방문하고 이용할 문에 게시된 운영 시간을 확인하세요.', '입장료는 이용할 입구에서 확인하세요.', '출입 금지 구역에 들어가지 않고 산책로 가장자리에서 전경을 잡으세요.'],
  ],
  worship: [
    ['ဝတ်ပြုချိန်ပြင်ပ ဧည့်သည်ဝင်ခွင့်ကို မေးပြီး ဘာသာရေးဝတ်ပြုမှုကို ဦးစားပေးပါ။', 'လမ်းပေါ်မှ ကြည့်ရန် အခမဲ့ဖြစ်သည်။ အတွင်းဝင်ရန် တံခါးဝတွင် မေးပါ။', 'အတွင်း၌ ဓာတ်ပုံရိုက်ရန် ခွင့်တောင်းပြီး အဝင်လမ်းကို ဖွင့်ထားပါ။'],
    ['礼拝以外の時間の見学方法を尋ね、礼拝を優先します。', '通りからの外観見学は無料です。内部の見学は門で尋ねます。', '屋内での撮影は許可を尋ね、入口を塞がないようにします。'],
    ['예배 시간 외의 관람 가능 여부를 묻고 예배를 우선하세요.', '길에서 외관을 보는 것은 무료입니다. 실내 출입은 입구에서 문의하세요.', '실내 촬영 전에는 허락을 받고 입구를 비워 주세요.'],
  ],
  market: [
    ['နေ့ခင်းဘက် လည်ပတ်ရန် စီစဉ်ပါ။ ဆိုင်တစ်ဆိုင်ချင်း၏ ဖွင့်ချိန် မတူပါ။', 'ဝယ်ယူလိုသော ပစ္စည်းများအတွက် ငွေကြေးစီစဉ်ပါ။', 'ဆိုင်တွင် လူများ သို့မဟုတ် ပစ္စည်းများကို ဓာတ်ပုံရိုက်မီ မေးပါ။'],
    ['日中に訪れましょう。営業時間は店ごとに異なります。', '購入したい品に合わせて予算を取ります。', '店内の商品や人物を撮影する前に店主に尋ねます。'],
    ['낮에 방문하세요. 점포마다 영업 시간이 다릅니다.', '구매할 물건에 맞춰 예산을 준비하세요.', '점포의 물건이나 사람을 촬영하기 전에 물어보세요.'],
  ],
  museum: [
    ['ယနေ့ဖွင့်ချိန်နှင့် နောက်ဆုံးဝင်ချိန်ကို ဧည့်ဝင်ပေါက်တွင် ကြည့်ပါ။', 'ဝင်ကြေးနှင့် လမ်းညွှန်ကြေးကို လက်ရှိလက်မှတ်ဆိုင်းဘုတ်တွင် ကြည့်ပါ။', 'အတွင်းပိုင်း သို့မဟုတ် ပြပစ္စည်းများကို မရိုက်မီ ဓာတ်ပုံစည်းကမ်းကို ကြည့်ပါ။'],
    ['当日の開場時間と最終入場は見学者入口で確認します。', '入場料やガイド料金は当日の掲示を確認します。', '館内や展示物を撮影する前に施設の案内表示を確認します。'],
    ['관람객 입구에서 당일 개방 및 마지막 입장 시간을 확인하세요.', '입장료와 안내 관람 요금은 당일 요금표를 확인하세요.', '실내나 전시물 촬영 전에 시설의 촬영 안내를 확인하세요.'],
  ],
  pagoda: [
    ['ဝင်ပေါက်၌ ဖော်ပြထားသော အချိန်အတွင်း သွားပါ။ လပြည့်ပွဲနေ့တွင် အချိန်ပိုချန်ပါ။', 'နိုင်ငံခြားသား ဝင်ကြေးရှိပါက ဝင်ပေါက်ဆိုင်းဘုတ်တွင် ကြည့်ပါ။', 'သတ်မှတ်ထားရာနေရာတွင် ဖိနပ်ချွတ်ပါ။ ဝတ်ပြုသူများကို မနှောင့်ယှက်ဘဲ ဘေးမှ ရိုက်ပါ။'],
    ['掲示された時間内に訪れ、満月の法要の日は時間に余裕を持ちましょう。', '外国人向け入場券については入口の掲示を確認します。', '指定の場所で履物を脱ぎます。参拝を妨げないよう脇から撮影します。'],
    ['게시된 시간에 방문하고 보름달 의식이 있는 날은 시간을 넉넉히 잡으세요.', '외국인 입장권은 입구 안내판을 확인하세요.', '지정된 곳에서 신발을 벗고 예배를 방해하지 않도록 옆에서 촬영하세요.'],
  ],
  hotel: [
    ['စားသောက်ခန်း၊ ဖျော်ဖြေပွဲနေရာ သို့မဟုတ် ဧည့်ဝင်ပေါက်၏ ဖွင့်ချိန်နှင့် ကြိုတင်စာရင်း အချိန်ကို ကြည့်ပါ။', 'စားသောက်မှု၊ ဖျော်ဖြေပွဲနှင့် တည်းခိုမှု စရိတ်ကို သက်ဆိုင်ရာနေရာက သတ်မှတ်သည်။', 'အပြင်ပိုင်းတစ်ခုလုံးကို အများသုံးနေရာမှ ရိုက်ပြီး ဧည့်သည်သီးသန့်နေရာကို လေးစားပါ။'],
    ['利用する食事会場、施設または宿泊者入口の営業時間と予約受付を確認します。', '食事、公演、宿泊の料金は施設で確認します。', '外観全体は公共の場所から撮影し、宿泊者専用区画には入りません。'],
    ['이용할 식당, 공연장 또는 투숙객 입구의 운영 및 예약 시간을 확인하세요.', '식사, 공연, 숙박 요금은 시설에서 확인하세요.', '외관 전체는 공개 지점에서 촬영하고 투숙객 공간을 존중하세요.'],
  ],
};

export function notesFor(group: string, lang: NearbyLanguage) {
  if (lang === 'en' || lang === 'zh') return accessNotes[group][lang];
  return localizedAccess[group][translationIndex[lang]];
}

const venueDetails: Record<string, { source: string; notes: Record<NearbyLanguage, readonly string[]> }> = {
  ...addedVenueDetails,
  'the-secretariat': {
    source: 'https://thesecretariatyangon.com/tours/',
    notes: {
      en: ['Main visitor hours are 09:00–17:00 daily. Heritage tours have scheduled starts.', 'The heritage tour lists 25,000 MMK for foreign adults, 12,000 MMK for foreign children under 12, 5,000 MMK for local adults and 2,000 MMK for local children under 12.'],
      zh: ['主访客区域每天 09:00–17:00 开放，历史建筑导览按场次出发。', '历史建筑导览票价为外国成人 25,000 缅元、12 岁以下外国儿童 12,000 缅元、本地成人 5,000 缅元、12 岁以下本地儿童 2,000 缅元。'],
      my: ['ဧည့်သည်များအတွက် နေ့စဉ် ၀၉:၀၀ မှ ၁၇:၀၀ အထိ ဖွင့်သည်။ လမ်းညွှန်ခရီးစဉ်ကို သတ်မှတ်ချိန်များတွင် စတင်သည်။', 'လမ်းညွှန်ခရီးစဉ်ခမှာ နိုင်ငံခြားသားလူကြီး ၂၅,၀၀၀ ကျပ်၊ အသက် ၁၂ နှစ်အောက် နိုင်ငံခြားသားကလေး ၁၂,၀၀၀ ကျပ်၊ ပြည်တွင်းလူကြီး ၅,၀၀၀ ကျပ်နှင့် အသက် ၁၂ နှစ်အောက် ပြည်တွင်းကလေး ၂,၀၀၀ ကျပ် ဖြစ်သည်။'],
      ja: ['主な見学時間は毎日9:00〜17:00。ガイドツアーは出発時刻が決まっています。', 'ガイドツアーは外国人の大人25,000チャット、12歳未満12,000チャット、地元の大人5,000チャット、12歳未満2,000チャットです。'],
      ko: ['주 관람 구역은 매일 09:00~17:00에 열립니다. 역사 건축 투어는 정해진 시간에 출발합니다.', '투어 요금은 외국인 성인 25,000짯, 12세 미만 외국인 어린이 12,000짯, 현지 성인 5,000짯, 12세 미만 현지 어린이 2,000짯입니다.'],
    },
  },
  'shwedagon-pagoda': {
    source: 'https://www.shwedagonpagoda.org.mm/en/announcement/',
    notes: {
      en: ['Regular hours are 04:00–22:00 daily. The pagoda publishes separate arrangements for special observances.', 'The pagoda lists a 20,000 MMK entrance fee per foreign visitor.'],
      zh: ['通常每天 04:00–22:00 开放，特殊法会另有安排。', '佛塔公告所列外国游客门票为每人 20,000 缅元。'],
      my: ['ပုံမှန်အားဖြင့် နေ့စဉ် ၀၄:၀၀ မှ ၂၂:၀၀ အထိ ဖွင့်သည်။ အထူးပွဲရက်များအတွက် သီးခြားကြေညာသည်။', 'နိုင်ငံခြားသားဧည့်သည် ဝင်ကြေးကို တစ်ဦး ၂၀,၀၀၀ ကျပ် သတ်မှတ်ထားသည်။'],
      ja: ['通常は毎日4:00〜22:00。特別な法要の日は仏塔の案内を確認します。', '仏塔が案内する外国人入場料は1人20,000チャットです。'],
      ko: ['통상 매일 04:00~22:00에 개방합니다. 특별 의식일의 운영은 불탑 공지를 확인하세요.', '불탑에서 공지한 외국인 입장료는 1인 20,000짯입니다.'],
    },
  },
};

export function visitDetails(place: NearbyPlace, lang: NearbyLanguage) {
  const [generalHours, generalAdmission, photos] = notesFor(place.group, lang);
  const venue = venueDetails[place.slug];
  const [hours, admission] = venue?.notes[lang] ?? [generalHours, generalAdmission];
  return { hours, admission, photos, source: venue?.source };
}

export function mapQuery(place: NearbyPlace) {
  return `${place.en}, ${place.address}, Yangon, Myanmar`;
}

const outsideDowntown = new Set([
  'shwedagon-pagoda', 'maha-wizaya-pagoda', 'chaukhtatgyi-buddha-temple',
  'ngahtatgyi-buddha-temple', 'kaba-aye-pagoda', 'national-museum-yangon',
  'kandawgyi-lake', 'karaweik-palace', 'yangon-zoological-gardens',
  'peoples-square-park', 'inya-lake', 'national-theatre-yangon',
]);

export function routeFromSule(place: NearbyPlace) {
  const mode = outsideDowntown.has(place.slug) ? 'driving' : 'walking';
  const params = new URLSearchParams({
    api: '1',
    origin: 'Sule Pagoda, Yangon, Myanmar',
    destination: mapQuery(place),
    travelmode: mode,
  });
  return { url: `https://www.google.com/maps/dir/?${params}`, mode };
}
