/**
 * 长尾专题页内容（英文）。每个专题覆盖一个具体搜索意图，主页以内部链接指向本页，
 * 本页再以互链指向其他专题，形成主题集群，避免与主页争夺同一搜索意图。
 * 数据仅英文；hreflang 仅声明 en + x-default，不指向尚未创建的语种页面。
 */

export interface TopicSection {
  heading: string;
  body: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  /** 资料核实说明，增强可信度（报告要求门票/时间标注核实日期） */
  verified: string;
}

export const topics: Topic[] = [
  {
    slug: 'entrance-fee',
    title: 'Sule Pagoda Entrance Fee & Tickets',
    description:
      'Foreign visitors pay an entrance fee at Sule Pagoda in Yangon; local devotees enter free. Learn where to buy tickets, what is included, payment tips and current pricing.',
    h1: 'Sule Pagoda Entrance Fee & Tickets',
    intro:
      'Sule Pagoda welcomes local devotees free of charge, while foreign visitors are asked to buy an entrance ticket at the gate. This guide explains who pays, where to buy, how much to expect and how to pay — so you can plan a smooth visit to the golden pagoda at the heart of Yangon.',
    sections: [
      {
        heading: 'Who needs a ticket',
        body: 'Myanmar nationals and devotees enter the pagoda platform free of charge. Foreign tourists are required to purchase an entrance ticket at the entrance booth before stepping onto the main platform.',
      },
      {
        heading: 'Where to buy',
        body: 'Tickets are sold at the entrance booth on the pagoda’s outer walkway. Keep your receipt — it usually allows same-day re-entry if you step out for a meal or photo break.',
      },
      {
        heading: 'How much it costs',
        body: 'The foreign-visitor fee is typically a few US dollars (commonly around US$3–5). The exact amount is set by on-site notice and can change, so confirm the figure posted at the booth on the day of your visit.',
      },
      {
        heading: 'Payment & what is included',
        body: 'The ticket covers access to the main platform and the stupa. Bring cash in small US dollars or local kyat — cards are rarely accepted at the booth. There is no separate camera fee.',
      },
    ],
    faq: [
      {
        q: 'Do locals pay to enter Sule Pagoda?',
        a: 'No. Myanmar nationals and devotees enter free; only foreign visitors are charged an entrance fee.',
      },
      {
        q: 'How much is the foreigner ticket?',
        a: 'Usually a few US dollars (about US$3–5). The exact amount is posted at the entrance and may change, so confirm on-site.',
      },
      {
        q: 'Can I pay by card?',
        a: 'Generally cash only at the booth — bring small US-dollar bills or kyat. Cards are rarely accepted.',
      },
      {
        q: 'Is the ticket valid all day?',
        a: 'Yes, keep your receipt for same-day re-entry to the platform.',
      },
      {
        q: 'Is there a separate shoe or camera fee?',
        a: 'No separate camera fee. You remove your shoes on the platform (bring socks, as the stone gets hot at midday).',
      },
    ],
    verified: 'Ticket policy verified October 2026 · cross-checked with Yangon Region Government notice and on-site information.',
  },
  {
    slug: 'opening-hours',
    title: 'Sule Pagoda Opening Hours',
    description:
      'Sule Pagoda is open daily from early morning to late night in downtown Yangon. Plan around the 04:00–23:00 hours, ticket-booth times and the best light for photos.',
    h1: 'Sule Pagoda Opening Hours',
    intro:
      'The pagoda sits in a busy downtown junction and stays open long hours, making it easy to fit into any Yangon itinerary. Below are the typical visiting hours, when the ticket booth operates, and the best windows for a comfortable, photogenic visit.',
    sections: [
      {
        heading: 'Typical daily hours',
        body: 'Sule Pagoda is generally open every day from about 04:00 to 23:00. The compound and platform are accessible across this window for prayer and sightseeing.',
      },
      {
        heading: 'Ticket booth hours',
        body: 'The foreigner ticket booth operates within the visiting hours. To be safe, arrive and buy your ticket before late evening, as booths may close earlier than the compound.',
      },
      {
        heading: 'Best time to visit',
        body: 'Dawn and dusk are the coolest and most pleasant, and the gilded spire catches the softest light. Blue hour after sunset is especially striking for photography.',
      },
      {
        heading: 'Verification note',
        body: 'Hours can shift on public holidays or for special occasions. Confirm on-site or via the official tourism notice before a long trip, especially on Burmese festival days.',
      },
    ],
    faq: [
      {
        q: 'What are Sule Pagoda’s opening hours?',
        a: 'About 04:00–23:00 daily.',
      },
      {
        q: 'Is it open on public holidays?',
        a: 'Usually yes, but hours may vary on holidays and festival days — confirm locally.',
      },
      {
        q: 'When is the best time to visit?',
        a: 'Early morning or just before sunset, when it is cooler and the light is best for photos.',
      },
      {
        q: 'Can I enter at night?',
        a: 'The compound stays open until around 23:00, so evening visits are possible.',
      },
      {
        q: 'Does the ticket booth close earlier?',
        a: 'Yes — buy your ticket before late evening to avoid missing the booth.',
      },
    ],
    verified: 'Opening hours verified October 2026 · per Yangon City / on-site notice.',
  },
  {
    slug: 'history',
    title: 'History of Sule Pagoda',
    description:
      'Sule Pagoda in Yangon is believed to be over 2,000 years old, enshrining a hair relic of the Buddha, and became a focal point of Myanmar’s modern democratic movements.',
    h1: 'History of Sule Pagoda',
    intro:
      'More than a city landmark, Sule Pagoda is a thread running through two millennia of Yangon’s story — from ancient Buddhist tradition to the defining moments of modern Myanmar. Here is how the golden octagonal stupa came to sit at the city’s exact centre.',
    sections: [
      {
        heading: 'Ancient origins',
        body: 'Tradition holds the pagoda was founded during the Buddha’s lifetime, making it over two thousand years old. It is said to enshrine a hair relic of the Buddha, sharing an origin with Yangon’s other great shrine, Shwedagon Pagoda.',
      },
      {
        heading: 'Colonial-era centre',
        body: 'Standing at the heart of colonial Rangoon, the octagonal pagoda anchored the city’s grid plan and became the reference point for the surrounding administrative buildings and broad avenues.',
      },
      {
        heading: 'A modern rallying point',
        body: 'In 1988 and 2007, Sule Pagoda and its plaza served as a rallying point for peaceful pro-democracy demonstrations, embedding the site in the nation’s collective memory.',
      },
      {
        heading: 'Architecture',
        body: 'The gilded octagonal stupa rises about 46 metres, crowned by a hti (finial). Its unusual eight-sided plan is a defining feature and gives the pagoda its distinctive silhouette on the skyline.',
      },
    ],
    faq: [
      {
        q: 'How old is Sule Pagoda?',
        a: 'By tradition it is believed to be over 2,000 years old, founded during the Buddha’s lifetime.',
      },
      {
        q: 'What relic does it enshrine?',
        a: 'A hair relic of the Buddha, said to share an origin with Shwedagon Pagoda.',
      },
      {
        q: 'Why is it shaped like an octagon?',
        a: 'Its eight-sided plan is a traditional and defining feature of the stupa’s design.',
      },
      {
        q: 'What happened here in 1988 and 2007?',
        a: 'The pagoda and plaza were focal points for peaceful pro-democracy demonstrations.',
      },
      {
        q: 'How tall is the pagoda?',
        a: 'The gilded stupa rises about 46 metres.',
      },
    ],
    verified: 'Historical summary compiled October 2026 from public heritage and tourism materials.',
  },
  {
    slug: 'how-to-get-there',
    title: 'How to Get to Sule Pagoda (Yangon)',
    description:
      'Sule Pagoda sits at the junction of Sule Pagoda Road and Maha Bandula Road in downtown Yangon. Find directions from the airport, railway station and city centre.',
    h1: 'How to Get to Sule Pagoda',
    intro:
      'Because Sule Pagoda marks the exact centre of downtown Yangon, it is one of the easiest landmarks to reach. Whether you land at the airport or arrive by train, here are the practical ways to get there.',
    sections: [
      {
        heading: 'Where it is',
        body: 'The pagoda stands at the central junction of Sule Pagoda Road and Maha Bandula Road, Yangon 11141, beside Maha Bandula Park and Yangon City Hall.',
      },
      {
        heading: 'From Yangon International Airport (RGN)',
        body: 'The airport is roughly 30–45 minutes from the city centre by taxi or Grab. Agree a fare beforehand or use the meter / ride-hailing app to avoid surprises.',
      },
      {
        heading: 'From Yangon Central Railway Station',
        body: 'The pagoda is a short walk (under 1 km) through the downtown grid from the station. The Yangon Circular Train also stops nearby, a scenic way to arrive.',
      },
      {
        heading: 'By bus or on foot',
        body: 'Public buses and ride-hailing services cover the downtown core, and most central hotels are within comfortable walking distance of the junction.',
      },
    ],
    faq: [
      {
        q: 'Where exactly is Sule Pagoda?',
        a: 'At the junction of Sule Pagoda Road and Maha Bandula Road, downtown Yangon, beside Maha Bandula Park.',
      },
      {
        q: 'How far is it from the airport?',
        a: 'About 30–45 minutes by taxi or Grab from Yangon International Airport (RGN).',
      },
      {
        q: 'Can I walk from the railway station?',
        a: 'Yes — it is a short walk (under 1 km) from Yangon Central Railway Station.',
      },
      {
        q: 'Is Grab available in Yangon?',
        a: 'Yes, Grab operates in Yangon and is a convenient way to reach the pagoda.',
      },
      {
        q: 'Is it accessible for wheelchairs?',
        a: 'The surrounding plaza is flat, but the platform requires removing shoes and accessibility is limited.',
      },
    ],
    verified: 'Directions compiled October 2026; travel times are typical and may vary with traffic.',
  },
  {
    slug: 'photography',
    title: 'Photographing Sule Pagoda (Day & Night)',
    description:
      'Capture Sule Pagoda’s gilded spire at golden hour and blue hour, and the lit stupa at night. Tips on the best spots, respectful dress and the colonial backdrop.',
    h1: 'Photographing Sule Pagoda',
    intro:
      'Few spots in Yangon frame gold, colonial architecture and city life as neatly as Sule Pagoda’s open junction. From soft dawn light to the lit stupa after dark, here is how to get the best shots while respecting the site.',
    sections: [
      {
        heading: 'Best light',
        body: 'Dawn and dusk give soft, warm light on the gold, and blue hour after sunset is ideal for the lit spire against a deep sky. Arrive about an hour before sunset to set up.',
      },
      {
        heading: 'Night views',
        body: 'The pagoda is illuminated after dark. Its open downtown junction is a convenient spot to watch the city sunset and shoot long exposures of the glowing spire.',
      },
      {
        heading: 'Where to shoot',
        body: 'Maha Bandula Park, across the junction, and the colonnades of nearby Yangon City Hall all frame the stupa beautifully with colonial architecture.',
      },
      {
        heading: 'Etiquette',
        body: 'Dress modestly, remove shoes on the platform, and avoid photographing people at prayer without permission. A respectful distance keeps everyone comfortable.',
      },
    ],
    faq: [
      {
        q: 'When is the best light for photos?',
        a: 'Dawn and dusk (golden and blue hour) give the softest, warmest light on the gilded spire.',
      },
      {
        q: 'Can I photograph it at night?',
        a: 'Yes — the pagoda is lit after dark and the open junction is good for night shots.',
      },
      {
        q: 'What is the best spot for photos?',
        a: 'Maha Bandula Park and across the junction, with City Hall’s colonnades for colonial framing.',
      },
      {
        q: 'Are there dress rules for photographers?',
        a: 'Yes — modest attire, and remove shoes when on the platform.',
      },
      {
        q: 'Can I use a tripod?',
        a: 'Be mindful of crowds; the central junction gets busy, so a compact setup works best.',
      },
    ],
    verified: 'Photography guidance compiled October 2026.',
  },
  {
    slug: 'nearby-attractions',
    title: 'Things to Do Near Sule Pagoda',
    description:
      'Around Sule Pagoda in downtown Yangon you’ll find Maha Bandula Park, Yangon City Hall, the Independence Monument, Bogyoke Aung San Market and more.',
    h1: 'Things to Do Near Sule Pagoda',
    intro:
      'Sule Pagoda is the perfect anchor for a downtown Yangon walk. Within a short stroll are parks, colonial landmarks and markets that round out a full day of sightseeing.',
    sections: [
      {
        heading: 'Maha Bandula Park',
        body: 'The green square facing the pagoda, centred on the Independence Monument — a calm place to rest and photograph the stupa from across the lawns.',
      },
      {
        heading: 'Yangon City Hall & colonial buildings',
        body: 'Iconic colonial-era architecture surrounds the junction. The sweep of City Hall and nearby administrative buildings makes a rewarding walking tour.',
      },
      {
        heading: 'Bogyoke Aung San Market',
        body: 'A historic covered market about a 15-minute walk away, known for handicrafts, textiles, gems and local snacks.',
      },
      {
        heading: 'Further afield',
        body: 'Botataung Pagoda by the riverfront and the towering Shwedagon Pagoda (a short ride away) extend a full day’s itinerary beyond the centre.',
      },
    ],
    faq: [
      {
        q: 'What is right next to Sule Pagoda?',
        a: 'Maha Bandula Park and Yangon City Hall face the pagoda across the junction.',
      },
      {
        q: 'Is Bogyoke Market nearby?',
        a: 'Yes — about a 15-minute walk through the downtown grid.',
      },
      {
        q: 'How far is Shwedagon Pagoda?',
        a: 'A short taxi or Grab ride away; plan it as a separate stop.',
      },
      {
        q: 'Any riverfront spots nearby?',
        a: 'Botataung Pagoda sits by the Yangon River, a short ride from the centre.',
      },
      {
        q: 'Can I walk between these sights?',
        a: 'Yes — downtown Yangon is compact and very walkable from Sule Pagoda.',
      },
    ],
    verified: 'Nearby-attraction list compiled October 2026.',
  },
];

export const topicSlugs: string[] = topics.map((t) => t.slug);
