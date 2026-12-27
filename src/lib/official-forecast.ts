export const officialForecast = {
  "url": "https://moezala.gov.mm/en/",
  "provider": "DMH · Yangon"
};

const copy = {
  "zh": {
    "label": "官方预报",
    "sunset": "日落前后",
    "arrive": "日落前约 45–60 分钟",
    "caption": "光线随天气条件变化。",
    "privacy": "点击链接会前往国家气象机构网站。本站不会自动请求天气数据。"
  },
  "en": {
    "label": "Official forecast",
    "sunset": "Around sunset",
    "arrive": "About 45–60 min before sunset",
    "caption": "Light varies with conditions.",
    "privacy": "This link opens the national weather service. This site does not automatically request weather data."
  },
  "my": {
    "label": "တရားဝင် မိုးလေဝသခန့်မှန်းချက်",
    "sunset": "နေဝင်ချိန်ဝန်းကျင်",
    "arrive": "နေမဝင်မီ ၄၅–၆၀ မိနစ်ခန့်",
    "caption": "အလင်းရောင်သည် ရာသီဥတုအလိုက် ပြောင်းလဲနိုင်ပါသည်။",
    "privacy": "ဤလင့်ခ်သည် မိုးလေဝသဌာန၏ ဝက်ဘ်ဆိုက်သို့ ခေါ်ဆောင်ပါသည်။ ဤဆိုက်သည် မိုးလေဝသဒေတာကို အလိုအလျောက် မတောင်းယူပါ။"
  },
  "ja": {
    "label": "公式の天気予報",
    "sunset": "日没前後",
    "arrive": "日没の約45〜60分前",
    "caption": "光の具合は気象条件によって変わります。",
    "privacy": "このリンクは気象当局のサイトを開きます。当サイトは気象データを自動取得しません。"
  },
  "ko": {
    "label": "공식 일기예보",
    "sunset": "일몰 무렵",
    "arrive": "일몰 약 45~60분 전",
    "caption": "빛은 날씨에 따라 달라집니다.",
    "privacy": "이 링크는 기상 당국의 웹사이트로 연결됩니다. 이 사이트는 기상 데이터를 자동으로 요청하지 않습니다."
  },
  "mnw": {
    "label": "လလောၚ်တြးအကာဲအရာရာသဳဥတု",
    "sunset": "ဗ္ဒါဲသဝ်တ္ၚဲ",
    "arrive": "အာစိုပ်ကိုပ်ကၠာသဝ်တ္ၚဲ",
    "caption": "လျးပြံၚ်အာ ဗွဲမဂတာပ်အခိၚ်။",
    "privacy": "လေန်ဝွံ ပံက်ဝေပ်သာ် ဌာနရာသဳဥတု။ ဝေပ်သာ်ဏံ ဟွံအာတ်ပရိုၚ်ရာသဳဥတု အလဵုအလာ။"
  },
  "shn": {
    "label": "Official forecast",
    "sunset": "Around sunset",
    "arrive": "About 45–60 min before sunset",
    "caption": "Light varies with conditions.",
    "privacy": "This link opens the national weather service. This site does not automatically request weather data."
  }
};

export function forecastText(lang: string) {
  return copy[lang as keyof typeof copy] ?? copy.en;
}
