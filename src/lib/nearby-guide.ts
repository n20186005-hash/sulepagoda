import practical from './nearby-practical.json';
import ratings from './nearby-ratings.json';
import type { NearbyLanguage, NearbyPlace } from './nearby';

type Localized = Record<NearbyLanguage, string>;

const labels = {
  en: ['Explore', 'Highlights', 'Opening hours', 'Tickets and prices', 'Transport', 'Visitor guidelines', 'Photo spots', 'Where to stay', 'Site type', 'Time zone', 'See visitor reviews', 'Review snapshot consulted December 2026', 'What should I keep in mind on arrival?', 'Where should I base myself for this visit?', 'Which direction should I come from?', 'Access details'],
  zh: ['探索景点', '景点特色', '开放时间', '门票价格', '交通方式', '游览须知', '拍照机位', '住宿建议', '景点类型', '当地时区', '查看游客评分与评价', '评分资料查阅于 2026 年 12 月', '到达后有哪些参观礼节？', '住在哪一带方便游览？', '从哪里出发比较顺路？', '开放与游览资料'],
  my: ['နေရာကို စူးစမ်းရန်', 'ထူးခြားချက်များ', 'ဖွင့်ချိန်', 'ဝင်လက်မှတ်နှင့် ဈေးနှုန်း', 'သွားလာရေး', 'လည်ပတ်ရာတွင် သတိပြုရန်', 'ဓာတ်ပုံရိုက်ရန်နေရာ', 'တည်းခိုရန် အကြံပြုချက်', 'နေရာအမျိုးအစား', 'ဒေသစံတော်ချိန်', 'ဧည့်သည်အဆင့်သတ်မှတ်ချက်နှင့် သုံးသပ်ချက်များ', 'အဆင့်သတ်မှတ်ချက် ကြည့်ရှုသည့်လ ၂၀၂၆ ဒီဇင်ဘာ', 'ရောက်သည့်အခါ ဘာကို သတိထားရမလဲ။', 'ဘယ်ရပ်ကွက်မှာ တည်းသင့်သလဲ။', 'ဘယ်ဘက်ကနေ သွားရမလဲ။', 'လည်ပတ်ရန် အချက်အလက်'],
  ja: ['見どころを巡る', '主な特徴', '開場時間', '入場料と料金', '交通手段', '見学時の注意', '撮影ポイント', '滞在エリア', '施設の種類', '現地の時間帯', '訪問者の評価と口コミを見る', '評価資料の参照月 2026年12月', '到着時に気をつけることは？', 'どの地区に泊まると巡りやすいですか？', 'どこから向かうと便利ですか？', '見学案内'],
  ko: ['명소 둘러보기', '주요 특징', '운영 시간', '입장권과 요금', '교통편', '관람 유의사항', '촬영 지점', '숙박 지역', '시설 유형', '현지 시간대', '방문객 평점 및 후기 보기', '평점 자료 열람 2026년 12월', '도착하면 무엇을 유의해야 하나요?', '어느 지역에 묵으면 편한가요?', '어디에서 출발하면 편한가요?', '관람 안내'],
};

const typeNames: Record<string, Localized> = {
  civic: { en: 'Civic or transport landmark', zh: '市政或交通地标', my: 'မြို့ပြ သို့မဟုတ် သယ်ယူပို့ဆောင်ရေး အထင်ကရနေရာ', ja: '公共・交通のランドマーク', ko: '공공·교통 명소' },
  park: { en: 'Public park or lakeside area', zh: '公园或湖畔空间', my: 'အများသုံး ပန်းခြံ သို့မဟုတ် ကန်ကမ်း', ja: '公園・湖畔', ko: '공원·호숫가' },
  worship: { en: 'Active place of worship', zh: '仍在使用的宗教场所', my: 'လက်ရှိ ဝတ်ပြုရာနေရာ', ja: '礼拝施設', ko: '예배 시설' },
  pagoda: { en: 'Buddhist pagoda or shrine', zh: '佛塔或佛教寺院', my: 'စေတီ သို့မဟုတ် ဗုဒ္ဓဘာသာ ဘုရားကျောင်း', ja: '仏塔・仏教寺院', ko: '불탑·불교 사찰' },
  museum: { en: 'Museum or visitor attraction', zh: '博物馆或独立参观场馆', my: 'ပြတိုက် သို့မဟုတ် သီးခြားလည်ပတ်ရာနေရာ', ja: '博物館・見学施設', ko: '박물관·관람 시설' },
  market: { en: 'Historic market', zh: '历史市集', my: 'သမိုင်းဝင်ဈေး', ja: '歴史ある市場', ko: '역사적 시장' },
  hotel: { en: 'Historic hospitality venue', zh: '历史酒店或接待场馆', my: 'သမိုင်းဝင် ဧည့်ဝန်ဆောင်မှု အဆောက်အအုံ', ja: '歴史的なホテル・接客施設', ko: '역사적 호텔·접객 시설' },
};

const conduct: Record<string, Localized> = {
  civic: { en: 'Stay on the public pavement for architectural viewing. Keep gates, working entrances and crossing points clear when stopping for a picture.', zh: '看建筑时留在公开人行道。停步拍照时，让出门岗、办公入口和过街的位置。', my: 'အဆောက်အအုံကို အများသုံးလူသွားလမ်းမှ ကြည့်ပါ။ ဓာတ်ပုံရိုက်စဉ် မုခ်၊ ရုံးအဝင်နှင့် လမ်းကူးရာကို ဖယ်ထားပါ။', ja: '建築は公道から見学します。撮影で立ち止まるときは門、業務用入口、横断箇所を空けます。', ko: '건축은 공공 보도에서 관람하세요. 사진을 찍을 때는 문과 업무용 입구, 건널목을 비워 주세요.' },
  park: { en: 'Choose open paths and use existing shore or garden entrances. Bring drinking water and use shaded path sections for breaks.', zh: '从开放入口进园、沿现有步道行走。带上饮水，休息时优先选树荫下的步道区。', my: 'ဖွင့်ထားသော ဝင်ပေါက်နှင့် လမ်းကို သုံးပါ။ ရေယူလာပြီး အရိပ်ရလမ်းပိုင်းတွင် နားပါ။', ja: '開いている入口と園路を使い、飲み水を持って木陰で休憩します。', ko: '개방된 입구와 산책로를 이용하세요. 마실 물을 준비하고 그늘에서 쉬세요.' },
  worship: { en: 'Keep the entrance and worship route clear. Speak quietly, follow doorway guidance on clothing and footwear, and ask before photographing indoors.', zh: '让出入口与礼拜路线，放轻声音。按门口要求穿着或脱鞋，拍室内之前先询问。', my: 'ဝင်ပေါက်နှင့် ဝတ်ပြုလမ်းကို ဖယ်ထားပါ။ အသံတိုးတိုးပြော၍ ဝတ်စားဆင်ယင်မှုနှင့် ဖိနပ်စည်းကမ်းကို လိုက်နာပြီး အတွင်းဓာတ်ပုံမရိုက်မီ မေးပါ။', ja: '入口と礼拝の動線を空け、静かに話します。服装や履物は入口の案内に従い、室内撮影は先に尋ねます。', ko: '입구와 예배 동선을 비우고 조용히 이야기하세요. 복장과 신발은 입구 지침을 따르고 실내 촬영 전에는 문의하세요.' },
  pagoda: { en: 'Cover shoulders and knees. Remove shoes and socks before entering the barefoot area and keep offering and prayer spaces clear.', zh: '穿着遮盖肩膀和膝盖的衣物。进赤足区前脱掉鞋袜，绕开供奉点和正在礼拜的人。', my: 'ပခုံးနှင့် ဒူးကို ဖုံးပါ။ ဖိနပ်မစီးရသော နေရာမဝင်မီ ဖိနပ်နှင့် ခြေအိတ်ချွတ်၍ ပူဇော်ရာနှင့် ဝတ်ပြုရာကို ဖယ်ထားပါ။', ja: '肩と膝を覆い、裸足区域に入る前に靴と靴下を脱ぎます。供物と礼拝の場所を空けます。', ko: '어깨와 무릎을 가리고 맨발 구역에 들어가기 전 신발과 양말을 벗으세요. 공양과 참배 공간을 비워 주세요.' },
  museum: { en: 'Start at the visitor desk or entry gate. Keep passageways clear, and use each exhibition or activity’s posted camera and access rules.', zh: '从访客柜台或指定入口进入。让出通道，参观各展区或活动时按现场的摄影和通行规定。', my: 'ဧည့်ကောင်တာ သို့မဟုတ် သတ်မှတ်ဝင်ပေါက်တွင် စတင်ပါ။ လမ်းကြောင်းဖယ်ထားပြီး ပြခန်းနှင့် လှုပ်ရှားမှုအလိုက် ဓာတ်ပုံနှင့် ဝင်ခွင့်စည်းကမ်း လိုက်နာပါ။', ja: '見学受付か指定入口から始めます。通路を空け、展示や催事ごとの撮影と入場の案内に従います。', ko: '안내 데스크나 지정 입구에서 시작하세요. 통로를 비우고 전시와 활동별 촬영·입장 규정을 따르세요.' },
  market: { en: 'Keep narrow aisles clear. Ask each seller before photographing goods or people, and agree on the final price and unit before paying.', zh: '给狭窄通道留出通行空间。拍商品或人像前先问店主，结账前把价格与计价单位说清楚。', my: 'ကျဉ်းလမ်းများကို ဖယ်ထားပါ။ ပစ္စည်း သို့မဟုတ် လူကို မရိုက်မီ ဆိုင်ရှင်ကို မေးပြီး မပေးချေမီ ဈေးနှုန်းနှင့် ယူနစ် သဘောတူပါ။', ja: '狭い通路を空け、商品や人物を撮る前に店主へ尋ねます。支払い前に単価と合計を確認します。', ko: '좁은 통로를 비우고 상품이나 사람을 찍기 전에 상인에게 물어보세요. 결제 전 단위와 최종 가격을 확인하세요.' },
  hotel: { en: 'Use the public frontage for exterior pictures and respect dining and guest areas. Confirm the relevant reservation and entrance with the venue for indoor visits.', zh: '外观照片从公开街面或湖岸拍摄，给用餐区和宾客区留出空间。计划入内时，先向场馆确定预约与入口。', my: 'အပြင်ပိုင်းကို အများသုံးနေရာမှ ရိုက်၍ စားသောက်ခန်းနှင့် ဧည့်နေရာကို လေးစားပါ။ အတွင်းဝင်ရန် ကြိုတင်စာရင်းနှင့် ဝင်ပေါက်ကို မေးပါ။', ja: '外観は公共の場所から撮り、食事会場や宿泊者の動線を空けます。屋内の利用は施設へ予約と入口を確認します。', ko: '공공 장소에서 외관을 찍고 식당과 투숙객 공간을 존중하세요. 실내 이용은 시설에 예약과 입구를 확인하세요.' },
};

const lodging = {
  downtown: { en: 'Stay near Sule Pagoda or the Bogyoke Aung San Road corridor for a walking itinerary. For a waterfront-focused visit, choose the Strand Road side and walk inland for the civic square.', zh: '以步行为主可住苏雷佛塔或昂山路一带。若重心是江岸建筑，可住斯特兰德路方向，再步行进老城市政广场。', my: 'လမ်းလျှောက်ခရီးအတွက် ဆူးလေ သို့မဟုတ် ဗိုလ်ချုပ်အောင်ဆန်းလမ်းအနီး တည်းပါ။ မြစ်ကမ်းခရီး ဦးစားပေးလျှင် ကမ်းနားလမ်းဘက်မှ မြို့လယ်သို့ လျှောက်ပါ။', ja: '徒歩中心ならスーレー周辺かボージョー・アウンサン通り沿いを拠点に。河岸建築が中心ならストランド通り側を選び、市庁舎前まで内陸へ歩きます。', ko: '도보 위주라면 술레나 보족 아웅산 로드 주변에 묵으세요. 강변 건축이 중심이면 스트랜드 로드 쪽을 골라 시청 광장까지 걸으세요.' },
  lake: { en: 'Base yourself on the Kandawgyi side for the lake, zoo and nearby pagodas. A hotel near your chosen public gate cuts down on backtracking; use a taxi for the downtown buildings.', zh: '同游皇家湖、动物园和附近佛塔，可住皇家湖周边。选靠近目标入口的酒店，减少绕湖折返；去老城建筑群再打车。', my: 'ကန်တော်ကြီး၊ တိရစ္ဆာန်ဥယျာဉ်နှင့် အနီးဘုရားများအတွက် ကန်ဘက်တွင် တည်းပါ။ သွားမည့် မုခ်နှင့် နီးရာ ရွေး၍ မြို့လယ်သို့ တက္ကစီသုံးပါ။', ja: 'カンドージー湖、動物園、周辺の仏塔を巡るなら湖側に滞在。使う公共入口に近い宿を選び、中心街へはタクシーを使います。', ko: '깐도지 호수와 동물원, 주변 불탑을 함께 보면 호수 쪽에 묵으세요. 이용할 공개 입구 근처를 고르고 도심은 택시로 이동하세요.' },
  dagon: { en: 'Stay in Dagon or near the Pyay Road corridor for a trip centered on Shwedagon, the museum and the public square. If your evening plans are downtown, keep a downtown base and arrange a car for this outing.', zh: '大金塔、国家博物馆和人民广场为主，可住达贡区或卑谬路沿线。晚间还要回老城用餐，就住市中心，把这段单独安排车辆。', my: 'ရွှေတိဂုံ၊ ပြတိုက်နှင့် ပြည်သူ့ရင်ပြင်အတွက် ဒဂုံ သို့မဟုတ် ပြည်လမ်းနား တည်းပါ။ ညနေ မြို့လယ်ပြန်မည်ဆိုလျှင် မြို့လယ်တွင်တည်း၍ ကားစီစဉ်ပါ။', ja: 'シュエダゴン、国立博物館、人民広場が中心ならダゴン地区かピィ通り沿いに。夜を中心街で過ごすなら宿は中心街にして車で往復します。', ko: '슈웨다곤과 국립박물관, 인민광장 중심이라면 다곤이나 삐 로드 주변에 묵으세요. 저녁 일정이 도심이라면 도심에 숙소를 두고 차량을 이용하세요.' },
  north: { en: 'Look around Inya Lake or Kaba Aye Road when the northern lakefront and pagodas are a priority. Keep a downtown base when this is a single outing and arrange a return taxi from the same gate or shore access.', zh: '北部湖岸和佛塔是行程重点，可住茵雅湖或卡巴艾路一带。只安排一次北部游览，可继续住老城，并约在同一个入口或湖岸点返程。', my: 'မြောက်ပိုင်းကန်နှင့် ဘုရားများအတွက် အင်းလျားကန် သို့မဟုတ် ကမ္ဘာအေးဘုရားလမ်းအနီး တည်းပါ။ တစ်ခေါက်သာဆိုလျှင် မြို့လယ်တွင်တည်း၍ မုခ်မှ အပြန်ကားစီစဉ်ပါ။', ja: '北部の湖畔や仏塔が中心ならインヤー湖周辺かカバーエー通り沿いに。一度だけなら中心街に宿を取り、同じ門や湖岸入口で帰りの車を手配します。', ko: '북쪽 호숫가와 불탑이 중심이라면 인야 호수나 카바에 로드 주변을 고르세요. 한 번만 갈 경우 도심에 묵고 같은 입구에서 돌아오는 차를 잡으세요.' },
};

const lodgingAreas: Record<string, keyof typeof lodging> = {
  'inya-lake': 'north', 'kaba-aye-pagoda': 'north',
  'kandawgyi-lake': 'lake', 'karaweik-palace': 'lake', 'yangon-zoological-gardens': 'lake',
  'chaukhtatgyi-buddha-temple': 'lake', 'ngahtatgyi-buddha-temple': 'lake',
  'shwedagon-pagoda': 'dagon', 'maha-wizaya-pagoda': 'dagon', 'national-museum-yangon': 'dagon',
  'peoples-square-park': 'dagon', 'national-theatre-yangon': 'dagon',
};

const namedTypes: Record<string, Localized> = {
  'yangon-central-station': { en: 'Main railway station', zh: '铁路中央车站', my: 'ရန်ကုန် ဘူတာကြီး', ja: '鉄道中央駅', ko: '중앙 철도역' },
  'karaweik-palace': { en: 'Royal-barge-style cultural and dining venue', zh: '皇家御舟式文化与餐饮场馆', my: 'နန်းသုံးလှေပုံစံ ယဉ်ကျေးမှုနှင့် စားသောက်ရာနေရာ', ja: '王室の舟を模した文化・飲食施設', ko: '왕실 배 모양의 문화·식음 시설' },
  'national-theatre-yangon': { en: 'Performing arts theater', zh: '表演艺术剧院', my: 'ဖျော်ဖြေရေး ဇာတ်ရုံ', ja: '舞台芸術劇場', ko: '공연 예술 극장' },
  'yangon-zoological-gardens': { en: 'Zoological garden', zh: '动物园', my: 'တိရစ္ဆာန်ဥယျာဉ်', ja: '動物園', ko: '동물원' },
};

const visitorTips: Record<string, Record<NearbyLanguage, { tip: string; highlight: string }>> = practical;
const reviewSnapshots: Record<string, { score: number; count: number; url: string }> = ratings;

export function guideFor(place: NearbyPlace, lang: NearbyLanguage) {
  const [explore, highlights, hours, tickets, transport, guidelines, photos, stay, type, timeZone,
    reviews, reviewDate, arrivalQuestion, stayQuestion, approachQuestion, details] = labels[lang];
  return {
    labels: { explore, highlights, hours, tickets, transport, guidelines, photos, stay, type,
      timeZone, reviews, reviewDate, arrivalQuestion, stayQuestion, approachQuestion, details },
    type: (namedTypes[place.slug] ?? typeNames[place.group])[lang],
    ...visitorTips[place.slug][lang],
    conduct: conduct[place.group][lang],
    lodging: lodging[lodgingAreas[place.slug] ?? 'downtown'][lang],
    rating: reviewSnapshots[place.slug],
  };
}
