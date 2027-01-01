import { SITE, lowestVisit, rupee, type ServiceId } from './site';

const keep = 100 - SITE.commissionPct;
const from = rupee(lowestVisit);

/** All the words on the site in English. The Hindi set below has exactly the same shape. */
const en = {
  nav: { services: 'Services', how: 'How it works', partner: 'For professionals', about: 'About', support: 'Support', get: 'Get the app', menu: 'Menu', close: 'Close menu', theme: 'Switch light and dark', lang: 'हिन्दी' },
  store: { android: 'Android app', ios: 'iPhone app', on: 'Get it on', soon: 'Coming soon', user: 'StepFix for customers', partner: 'StepFix Partner' },
  hero: {
    tag: 'Home services, at your door',
    title: ['Something broke?', 'A verified pro is', 'minutes away.'],
    body: `Plumber, electrician, car mechanic or washroom cleaning. Tell us the problem, see the visit charge up front, and watch your professional arrive on the map.`,
    facts: [`Visit charge from ${from}`, 'ID checked by our team', 'You approve the price first'],
    eta: 'Arriving in 8 min', verified: 'Identity verified', quote: 'Quote approved',
  },
  strip: [
    { n: '4', l: 'services, one app' }, { n: from, l: 'visit charge starts at' }, { n: '13', l: 'Indian languages' }, { n: '100%', l: 'professionals ID-verified' },
  ],
  services: {
    kicker: 'Services', title: 'What can we fix for you today?', body: 'One fixed visit charge per service. Parts and labour are quoted after the professional sees the problem, and nothing starts until you say yes.',
    visit: 'Visit charge', popular: 'Common jobs',
    items: {
      plumber: { name: 'Plumbing', line: 'Leaks, blocks and low pressure, fixed properly.', jobs: ['Leaking tap or pipe', 'Blocked drain', 'Flush not working', 'Low water pressure', 'Motor or pump', 'New fitting'] },
      electrician: { name: 'Electrical', line: 'Safe, tidy electrical work by trained hands.', jobs: ['No power in a room', 'MCB keeps tripping', 'Switch or socket', 'Fan repair', 'Sparking board', 'New fitting'] },
      car_mechanic: { name: 'Car repair', line: 'A mechanic comes to where your car is parked.', jobs: ['Car will not start', 'Battery jump or change', 'Flat tyre', 'Strange noise', 'Overheating', 'Brake check'] },
      washroom_cleaner: { name: 'Washroom cleaning', line: 'Deep cleaning that removes stains and smell.', jobs: ['Deep cleaning', 'Hard water stains', 'Tile and grout', 'Bad odour', 'Toilet descaling', 'More than one washroom'] },
    } satisfies Record<ServiceId, { name: string; line: string; jobs: string[] }>,
  },
  how: {
    kicker: 'How it works', title: 'From problem to fixed, in four steps',
    steps: [
      { t: 'Tell us what is wrong', d: 'Pick the service, tap the problem and answer two or three quick questions. Add a photo if you like. The app writes a clear report for the professional, in your language.' },
      { t: 'A nearby professional accepts', d: 'Your request goes to verified professionals close to you. You see their name, photo and rating as soon as one accepts.' },
      { t: 'Track them to your door', d: 'Watch the professional move along the road on a live map. Chat or call inside the app; your phone number stays private.' },
      { t: 'Approve the price, then pay', d: 'After checking the problem, the professional sends a quote. Work starts only when you approve it. Pay by UPI, card or cash once you are happy.' },
    ],
  },
  features: {
    kicker: 'Why StepFix', title: 'Built so you never have to wonder',
    items: [
      { t: 'Live tracking on real roads', d: 'See exactly where your professional is on the road and when they will reach your door.' },
      { t: 'No surprise bills', d: 'A fixed visit charge shown before you book, and a written quote you approve before any work begins.' },
      { t: 'Verified professionals', d: 'Every professional sends a government ID and a selfie, and our team checks them by hand before the first job.' },
      { t: 'A start code only you hold', d: 'Work begins only after the professional enters the 4-digit code shown in your app, so the right person is at your door.' },
      { t: 'Chat and clear voice calls', d: 'Talk to your professional inside the app. Neither of you sees the other\u2019s phone number.' },
      { t: 'In your language', d: 'Use the app in 13 Indian languages, from Hindi and Hinglish to Tamil, Bengali and Marathi.' },
    ],
    quote: { title: 'Quote from Ramesh', rows: [['Visit charge', 149], ['Labour', 200], ['Tap washer and seal', 120]] as [string, number][], total: 'Total', approve: 'Approve', decline: 'Decline' },
  },
  safety: {
    kicker: 'Safety', title: 'Your home, your rules',
    body: 'Letting someone into your home takes trust. These protections are on for every booking.',
    points: ['Government ID and selfie checked by our team for every professional', 'Name, photo and rating shown before they arrive', 'A start code that only you can share', 'Private in-app chat and calls', 'Rate every visit, so quality stays visible', 'Help is one tap away inside the app'],
  },
  partnerBand: { kicker: 'For professionals', title: 'Skilled with your hands? Get steady work near you.', body: `Plumbers, electricians, car mechanics and cleaners earn with StepFix on their own hours and keep ${keep}% of every bill.`, cta: 'Become a partner' },
  faq: {
    kicker: 'Questions', title: 'Good to know',
    items: [
      { q: 'How much does a visit cost?', a: `Each service has one fixed visit charge, from ${from}, shown before you book. If the job needs parts or extra labour, the professional sends a quote and starts only after you approve it.` },
      { q: 'Can I cancel a booking?', a: 'Yes. Cancelling is free until a professional is on the way. After that a small cancellation fee applies, because they have already started travelling to you.' },
      { q: 'How do I pay?', a: 'Pay after the work is done, by UPI, card, wallet or cash. You get a bill in the app for every booking.' },
      { q: 'Who are the professionals?', a: 'Independent, experienced professionals. Each one sends a government ID and a selfie, which our team checks before they can accept jobs, and every visit is rated by the customer.' },
      { q: 'What if no one accepts my request?', a: 'The app keeps looking and tells you if nobody is free nearby. You are not charged, and you can try again with one tap.' },
      { q: 'Is my phone number shared?', a: 'No. Chat and calls happen inside the app, so your number stays private.' },
      { q: 'Which cities do you serve?', a: SITE.cities.length ? `We currently serve ${SITE.cities.join(', ')}, and we are adding more areas.` : 'We are opening area by area. Download the app and it will show the professionals available near you.' },
    ],
  },
  cta: { title: 'Fix it today.', body: 'Download StepFix and book your first visit in under a minute.' },
  partner: {
    tag: 'StepFix Partner',
    title: ['Your skill.', 'Your hours.', 'More jobs near you.'],
    body: `Join StepFix as a plumber, electrician, car mechanic or cleaner. Jobs come to your phone, you choose which to take, and you keep ${keep}% of every bill.`,
    facts: [`Keep ${keep}% of every bill`, 'Go online when you want', 'Joining is free'],
    benefits: {
      kicker: 'Why partners like it', title: 'A fair deal for skilled work',
      items: [
        { t: 'Jobs find you', d: 'Requests from customers near you arrive on your phone with a loud alert, even when the app is closed.' },
        { t: `Keep ${keep}% of the bill`, d: `The StepFix platform fee is ${SITE.commissionPct}%. Everything else is yours, and every rupee is listed in your earnings.` },
        { t: 'Work when you want', d: 'Switch online to receive jobs and offline when you are done for the day. No targets, no fixed shifts.' },
        { t: 'Know the job before you go', d: 'See the service, the customer\u2019s problem report, the distance and the visit charge before you accept.' },
        { t: 'Road directions built in', d: 'Turn-by-turn route to the customer, with landmarks and signals, right inside the app.' },
        { t: 'In your language', d: 'The partner app works in 13 Indian languages.' },
      ],
    },
    steps: {
      kicker: 'Getting started', title: 'Start earning in four steps',
      items: [
        { t: 'Download the partner app', d: 'Install StepFix Partner and sign in with your mobile number.' },
        { t: 'Choose your services', d: 'Tell us what work you do and add your vehicle and payout UPI ID.' },
        { t: 'Verify your ID', d: 'Send a photo of one government ID (Aadhaar, PAN, driving licence or voter ID) and a selfie from the app. Our team checks it by hand. Your full ID number is never stored.' },
        { t: 'Go online and accept jobs', d: 'Switch online, accept a request, reach the customer, do the work and get paid.' },
      ],
    },
    need: { title: 'What you need', items: ['A smartphone with internet', 'One government ID: Aadhaar, PAN, driving licence or voter ID', 'Your own tools for the work you do', 'A UPI ID for payouts'] },
    faq: [
      { q: 'Is there a joining fee?', a: 'No. Downloading the app and joining is free.' },
      { q: 'How do I get paid?', a: 'When the customer pays in cash, you keep the cash and the platform fee is adjusted in your wallet. When they pay online, your share is paid out to your UPI ID. The app shows every job and payout.' },
      { q: 'Why do you check my ID?', a: 'Customers let you into their homes, so they need to know who is coming. Our team compares your ID with your selfie. The ID photo is deleted once the check is done, and only the last four characters of the ID number are kept.' },
      { q: 'Can I refuse a job?', a: 'Yes. You see the details first and accept only the jobs you want.' },
      { q: 'Will I get alerts when the app is closed?', a: 'Yes. While you are online, a new job rings loudly even if the app is closed or the screen is off.' },
    ],
    cta: { title: 'Ready to start?', body: 'Download StepFix Partner and finish sign-up today.' },
  },
  about: {
    kicker: 'About us', title: 'Repairs should be simple and fair',
    lead: 'A leaking tap or a dead socket should not turn into three phone calls, a long wait and an argument about the bill. StepFix exists to fix that.',
    blocks: [
      { t: 'For customers', d: 'One app for the everyday problems of a home and a car. You see the visit charge before you book, the professional\u2019s identity before they arrive, and the price before work starts.' },
      { t: 'For professionals', d: `Skilled people deserve steady work and clear earnings. Partners choose their hours, see each job before accepting, and keep ${keep}% of every bill.` },
      { t: 'For every language', d: 'Good service should not depend on speaking English. Both apps work in 13 Indian languages, and the problem report is written in the language you choose.' },
    ],
    values: { title: 'What we stand for', items: [['Clear prices', 'No hidden charges, ever.'], ['Trust', 'Every professional is ID-verified.'], ['Respect', 'For your home and for skilled work.'], ['Simplicity', 'A booking takes under a minute.']] as [string, string][] },
  },
  support: {
    kicker: 'Support', title: 'How can we help?', body: 'Most answers are below. For anything about a booking, the fastest way is Help inside the app, because it already knows your booking.',
    call: 'Call us', whatsapp: 'WhatsApp', email: 'Email', inApp: 'In the app', inAppBody: 'Open Profile, then Help and support.', none: 'Contact details will be listed here when the service opens. Until then, use Help inside the app.',
    partnerNote: 'Are you a service professional? Open the StepFix Partner app, then Profile, then Help.',
  },
  footer: { line: 'Verified home service professionals at your door.', company: 'Company', product: 'Product', legal: 'Legal', terms: 'Terms of use', privacy: 'Privacy policy', del: 'Delete account', rights: 'All rights reserved.', made: 'Made in India' },
  alt: { plumber: 'A plumber fixing a kitchen tap', electrician: 'An electrician repairing a wall switch', car_mechanic: 'A mechanic checking a car engine on the street', washroom_cleaner: 'A cleaner wiping a washroom basin', door: 'A customer opening her door to a service professional', partner: 'A service professional with his tool bag and scooter', sofa: 'A customer booking a service from her sofa' },
  servicePage: {
    home: 'Home', services: 'Services', visit: 'Visit charge', time: 'Typical time on site', estimate: 'Typical parts and labour', mins: 'min',
    includes: 'What we fix', priceTitle: 'How the price works',
    price: ['You see the fixed visit charge before you book.', 'The professional inspects the problem and sends a written quote in the app.', 'Work starts only after you approve the quote. If you decline, you pay only the visit charge.', 'Pay after the work is done, by UPI, card, wallet or cash.'],
    estimateNote: 'The estimate is a typical range shown in the app. Your final price is the quote you approve.',
    other: 'Other services', details: 'See details',
    items: {
      plumber: { h1: 'Plumber at your door', about: 'Book a verified plumber for leaks, blocked drains, flush and tank problems, low water pressure, motors and new fittings. You see the visit charge up front and approve the quote before any work starts.', faq: [{ q: 'How fast can a plumber reach me?', a: 'Your request goes to verified plumbers near you. As soon as one accepts, you see their name, photo and rating, and you can follow them on the map until they arrive.' }, { q: 'Does the plumber bring parts?', a: 'The service report tells the plumber what tools and common parts to bring, such as washers, seals and tape. Any parts used are listed in the quote for you to approve.' }] },
      electrician: { h1: 'Electrician at your door', about: 'Book a verified electrician when a room has no power, the MCB keeps tripping, a switch or socket has failed, a fan needs repair or a board is sparking, and for new fittings. Fixed visit charge, and a quote you approve first.', faq: [{ q: 'Is it safe to wait if a board is sparking?', a: 'Switch off the main supply if you can do so safely, keep away from the board, and book an electrician. Mention sparking in the booking so the report marks it clearly.' }, { q: 'Can the electrician install new fans and lights?', a: 'Yes. Choose new fitting when you book and describe what needs to be installed. The electrician quotes for labour and any material before starting.' }] },
      car_mechanic: { h1: 'Car mechanic where your car is parked', about: 'A verified mechanic comes to your home, office or the roadside when your car will not start, the battery is down, a tyre is flat, the engine overheats, there is a strange noise or the brakes need checking.', faq: [{ q: 'Does the mechanic come to my location?', a: 'Yes. Pin the place where the car is parked when you book, and the mechanic travels to you. You can follow them on the map.' }, { q: 'What if the car needs a workshop?', a: 'The mechanic checks the car and tells you what is needed. If it cannot be fixed on the spot, you pay only the visit charge and decide what to do next.' }] },
      washroom_cleaner: { h1: 'Washroom deep cleaning at home', about: 'Book a verified cleaner for deep cleaning of one or more washrooms: hard water stains, tiles and grout, toilet descaling and bad odour. Fixed visit charge, and a quote you approve first.', faq: [{ q: 'Does the cleaner bring cleaning material?', a: 'Yes. The cleaner brings the chemicals and tools needed. Their cost is listed in the quote for you to approve before the work starts.' }, { q: 'Can I book more than one washroom?', a: 'Yes. Choose more than one washroom when you book and say how many. The quote covers all of them.' }] },
    },
  },
  meta: {
    home: { title: 'StepFix: plumber, electrician, car mechanic and washroom cleaning at your door', description: `Book a verified plumber, electrician, car mechanic or washroom cleaner in minutes. Fixed visit charge from ${from}, live tracking, and you approve the price before work starts.` },
    partner: { title: 'Earn with StepFix: jobs near you for plumbers, electricians, mechanics and cleaners', description: `Join StepFix as a service professional. Get jobs near you, keep ${keep}% of every bill, work the hours you choose and verify your ID from the app.` },
    about: { title: 'About StepFix: home repairs made simple and fair', description: 'StepFix makes home repairs simple and fair: clear prices for customers, steady work for skilled professionals, in 13 Indian languages.' },
    support: { title: 'Help and support | StepFix', description: 'Answers to common questions about StepFix bookings, prices, payments and safety, and how to reach the team.' },
    service: {
      plumber: { title: 'Plumber at home: leaks, blocked drains and fittings | StepFix', description: 'Book a verified plumber at your door. Fixed visit charge of ₹149, live tracking, and a quote you approve before work starts.' },
      electrician: { title: 'Electrician at home: power, MCB, switches and fans | StepFix', description: 'Book a verified electrician at your door. Fixed visit charge of ₹149, live tracking, and a quote you approve before work starts.' },
      car_mechanic: { title: 'Car mechanic at your location: battery, tyre and breakdown | StepFix', description: 'A verified car mechanic comes to where your car is parked. Fixed visit charge of ₹249, live tracking, and a quote you approve first.' },
      washroom_cleaner: { title: 'Washroom deep cleaning at home | StepFix', description: 'Book verified washroom deep cleaning at home. Fixed visit charge of ₹99, and a quote you approve before work starts.' },
    },
  },
  notFound: { title: 'This page does not exist', body: 'The link may be old or mistyped.', home: 'Go to the home page' },
};

export type Copy = typeof en;

const hi: Copy = {
  nav: { services: 'सेवाएँ', how: 'कैसे काम करता है', partner: 'प्रोफेशनल के लिए', about: 'हमारे बारे में', support: 'सहायता', get: 'ऐप लें', menu: 'मेन्यू', close: 'मेन्यू बंद करें', theme: 'लाइट या डार्क बदलें', lang: 'English' },
  store: { android: 'Android ऐप', ios: 'iPhone ऐप', on: 'डाउनलोड करें', soon: 'जल्द आ रहा है', user: 'ग्राहकों के लिए StepFix', partner: 'StepFix Partner' },
  hero: {
    tag: 'घर की सेवाएँ, आपके दरवाज़े पर',
    title: ['कुछ खराब हो गया?', 'भरोसेमंद कारीगर', 'कुछ ही मिनट में।'],
    body: 'प्लंबर, इलेक्ट्रीशियन, कार मैकेनिक या वॉशरूम की सफाई। समस्या बताइए, विज़िट चार्ज पहले देखिए और कारीगर को नक्शे पर आते हुए देखिए।',
    facts: [`विज़िट चार्ज ${from} से`, 'हमारी टीम ID जाँचती है', 'दाम पहले आप मंज़ूर करते हैं'],
    eta: '8 मिनट में पहुँच रहे हैं', verified: 'पहचान जाँची हुई', quote: 'दाम मंज़ूर',
  },
  strip: [
    { n: '4', l: 'सेवाएँ, एक ऐप' }, { n: from, l: 'से विज़िट चार्ज शुरू' }, { n: '13', l: 'भारतीय भाषाएँ' }, { n: '100%', l: 'कारीगरों की पहचान जाँची हुई' },
  ],
  services: {
    kicker: 'सेवाएँ', title: 'आज क्या ठीक करना है?', body: 'हर सेवा का एक तय विज़िट चार्ज। सामान और मेहनत का दाम कारीगर समस्या देखकर बताता है, और आपकी हाँ के बिना काम शुरू नहीं होता।',
    visit: 'विज़िट चार्ज', popular: 'आम काम',
    items: {
      plumber: { name: 'प्लंबिंग', line: 'लीकेज, जाम और कम प्रेशर, ठीक से ठीक।', jobs: ['नल या पाइप से लीकेज', 'नाली जाम', 'फ्लश काम नहीं कर रहा', 'पानी का प्रेशर कम', 'मोटर या पंप', 'नई फिटिंग'] },
      electrician: { name: 'बिजली का काम', line: 'सुरक्षित और साफ़ काम, अनुभवी हाथों से।', jobs: ['कमरे में बिजली नहीं', 'MCB बार-बार गिरता है', 'स्विच या सॉकेट', 'पंखे की मरम्मत', 'बोर्ड से चिंगारी', 'नई फिटिंग'] },
      car_mechanic: { name: 'कार की मरम्मत', line: 'मैकेनिक वहीं आता है जहाँ कार खड़ी है।', jobs: ['कार स्टार्ट नहीं हो रही', 'बैटरी जम्प या बदलना', 'पंक्चर', 'अजीब आवाज़', 'इंजन गरम होना', 'ब्रेक की जाँच'] },
      washroom_cleaner: { name: 'वॉशरूम की सफाई', line: 'गहरी सफाई जो दाग और बदबू हटाए।', jobs: ['गहरी सफाई', 'खारे पानी के दाग', 'टाइल और जोड़', 'बदबू', 'टॉयलेट की सफाई', 'एक से ज़्यादा वॉशरूम'] },
    },
  },
  how: {
    kicker: 'कैसे काम करता है', title: 'समस्या से समाधान तक, चार कदम',
    steps: [
      { t: 'समस्या बताइए', d: 'सेवा चुनिए, समस्या पर टैप कीजिए और दो-तीन छोटे सवालों के जवाब दीजिए। चाहें तो फोटो जोड़िए। ऐप कारीगर के लिए आपकी भाषा में साफ़ रिपोर्ट बनाता है।' },
      { t: 'पास का कारीगर स्वीकार करता है', d: 'आपकी रिक्वेस्ट पास के जाँचे हुए कारीगरों को जाती है। जैसे ही कोई स्वीकार करता है, आपको उसका नाम, फोटो और रेटिंग दिखती है।' },
      { t: 'दरवाज़े तक ट्रैक कीजिए', d: 'कारीगर को लाइव नक्शे पर सड़क के रास्ते आते देखिए। ऐप के अंदर चैट या कॉल कीजिए; आपका नंबर निजी रहता है।' },
      { t: 'दाम मंज़ूर कीजिए, फिर भुगतान', d: 'समस्या देखकर कारीगर दाम भेजता है। काम तभी शुरू होता है जब आप मंज़ूर करें। संतुष्ट होने पर UPI, कार्ड या नकद से भुगतान कीजिए।' },
    ],
  },
  features: {
    kicker: 'StepFix क्यों', title: 'ताकि आपको कभी सोचना न पड़े',
    items: [
      { t: 'असली सड़कों पर लाइव ट्रैकिंग', d: 'देखिए कारीगर सड़क पर ठीक कहाँ है और आपके दरवाज़े कब पहुँचेगा।' },
      { t: 'बिल में कोई चौंकाने वाली बात नहीं', d: 'बुकिंग से पहले तय विज़िट चार्ज, और काम से पहले लिखित दाम जो आप मंज़ूर करते हैं।' },
      { t: 'जाँचे हुए कारीगर', d: 'हर कारीगर अपनी सरकारी ID और सेल्फ़ी भेजता है, और पहले काम से पहले हमारी टीम उसे खुद जाँचती है।' },
      { t: 'शुरुआत का कोड सिर्फ आपके पास', d: 'काम तभी शुरू होता है जब कारीगर आपके ऐप में दिखा 4 अंकों का कोड डाले, ताकि सही व्यक्ति ही आपके दरवाज़े पर हो।' },
      { t: 'चैट और साफ़ आवाज़ वाली कॉल', d: 'कारीगर से ऐप के अंदर बात कीजिए। दोनों को एक-दूसरे का नंबर नहीं दिखता।' },
      { t: 'आपकी भाषा में', d: 'ऐप 13 भारतीय भाषाओं में चलता है: हिन्दी, हिंग्लिश, तमिल, बांग्ला, मराठी और अन्य।' },
    ],
    quote: { title: 'रमेश का कोटेशन', rows: [['विज़िट चार्ज', 149], ['मेहनत', 200], ['नल का वॉशर और सील', 120]], total: 'कुल', approve: 'मंज़ूर', decline: 'नामंज़ूर' },
  },
  safety: {
    kicker: 'सुरक्षा', title: 'आपका घर, आपके नियम',
    body: 'किसी को घर में आने देना भरोसे की बात है। ये सुरक्षा हर बुकिंग पर चालू रहती है।',
    points: ['हर कारीगर की सरकारी ID और सेल्फ़ी की जाँच हमारी टीम करती है', 'पहुँचने से पहले नाम, फोटो और रेटिंग', 'शुरुआत का कोड जो सिर्फ आप बता सकते हैं', 'ऐप के अंदर निजी चैट और कॉल', 'हर विज़िट को रेट कीजिए, ताकि गुणवत्ता दिखती रहे', 'ऐप में मदद एक टैप दूर'],
  },
  partnerBand: { kicker: 'प्रोफेशनल के लिए', title: 'हाथ का हुनर है? अपने पास ही लगातार काम पाइए।', body: `प्लंबर, इलेक्ट्रीशियन, कार मैकेनिक और सफाई कर्मी StepFix पर अपने समय पर कमाते हैं और हर बिल का ${keep}% अपने पास रखते हैं।`, cta: 'पार्टनर बनिए' },
  faq: {
    kicker: 'सवाल', title: 'जानने लायक बातें',
    items: [
      { q: 'एक विज़िट का कितना खर्च है?', a: `हर सेवा का एक तय विज़िट चार्ज है, ${from} से, जो बुकिंग से पहले दिखता है। सामान या ज़्यादा मेहनत लगे तो कारीगर दाम भेजता है और आपकी मंज़ूरी के बाद ही शुरू करता है।` },
      { q: 'क्या मैं बुकिंग रद्द कर सकता हूँ?', a: 'हाँ। जब तक कारीगर रास्ते में नहीं है, रद्द करना मुफ़्त है। उसके बाद थोड़ा रद्द शुल्क लगता है, क्योंकि वह आपकी ओर निकल चुका होता है।' },
      { q: 'भुगतान कैसे करें?', a: 'काम पूरा होने के बाद UPI, कार्ड, वॉलेट या नकद से। हर बुकिंग का बिल ऐप में मिलता है।' },
      { q: 'कारीगर कौन हैं?', a: 'स्वतंत्र, अनुभवी कारीगर। हर एक अपनी सरकारी ID और सेल्फ़ी भेजता है, जिसे काम लेने से पहले हमारी टीम जाँचती है, और हर विज़िट को ग्राहक रेट करता है।' },
      { q: 'अगर कोई रिक्वेस्ट स्वीकार न करे?', a: 'ऐप खोजता रहता है और बता देता है अगर पास में कोई खाली नहीं है। आपसे कोई पैसा नहीं लिया जाता, और आप एक टैप में दोबारा कोशिश कर सकते हैं।' },
      { q: 'क्या मेरा फोन नंबर साझा होता है?', a: 'नहीं। चैट और कॉल ऐप के अंदर होती हैं, इसलिए आपका नंबर निजी रहता है।' },
      { q: 'आप किन शहरों में हैं?', a: SITE.cities.length ? `अभी हम ${SITE.cities.join(', ')} में सेवा देते हैं और नए इलाके जोड़ रहे हैं।` : 'हम इलाका-दर-इलाका शुरू कर रहे हैं। ऐप डाउनलोड कीजिए, वह आपके पास उपलब्ध कारीगर दिखा देगा।' },
    ],
  },
  cta: { title: 'आज ही ठीक कराइए।', body: 'StepFix डाउनलोड कीजिए और एक मिनट से कम में पहली विज़िट बुक कीजिए।' },
  partner: {
    tag: 'StepFix Partner',
    title: ['आपका हुनर।', 'आपका समय।', 'पास में ज़्यादा काम।'],
    body: `प्लंबर, इलेक्ट्रीशियन, कार मैकेनिक या सफाई कर्मी के रूप में StepFix से जुड़िए। काम आपके फोन पर आता है, आप चुनते हैं कौन सा लेना है, और हर बिल का ${keep}% आपका।`,
    facts: [`हर बिल का ${keep}% आपका`, 'जब चाहें ऑनलाइन हों', 'जुड़ना मुफ़्त है'],
    benefits: {
      kicker: 'पार्टनर को क्यों पसंद है', title: 'हुनर के काम का सही दाम',
      items: [
        { t: 'काम खुद आपके पास आता है', d: 'पास के ग्राहकों की रिक्वेस्ट तेज़ आवाज़ के साथ फोन पर आती है, ऐप बंद हो तब भी।' },
        { t: `बिल का ${keep}% आपका`, d: `StepFix का प्लेटफ़ॉर्म शुल्क ${SITE.commissionPct}% है। बाकी सब आपका, और हर रुपया आपकी कमाई में लिखा होता है।` },
        { t: 'जब चाहें काम करें', d: 'काम लेने के लिए ऑनलाइन हों और दिन खत्म होने पर ऑफलाइन। कोई टारगेट नहीं, कोई तय शिफ्ट नहीं।' },
        { t: 'जाने से पहले काम जानिए', d: 'स्वीकार करने से पहले सेवा, ग्राहक की समस्या रिपोर्ट, दूरी और विज़िट चार्ज देखिए।' },
        { t: 'रास्ता ऐप में ही', d: 'ग्राहक तक मोड़-दर-मोड़ रास्ता, लैंडमार्क और सिग्नल के साथ, ऐप के अंदर।' },
        { t: 'आपकी भाषा में', d: 'पार्टनर ऐप 13 भारतीय भाषाओं में चलता है।' },
      ],
    },
    steps: {
      kicker: 'शुरुआत', title: 'चार कदम में कमाना शुरू कीजिए',
      items: [
        { t: 'पार्टनर ऐप डाउनलोड कीजिए', d: 'StepFix Partner इंस्टॉल कीजिए और मोबाइल नंबर से साइन इन कीजिए।' },
        { t: 'अपनी सेवाएँ चुनिए', d: 'बताइए आप कौन सा काम करते हैं, और अपना वाहन व भुगतान का UPI ID जोड़िए।' },
        { t: 'ID की जाँच', d: 'ऐप से किसी एक सरकारी ID (आधार, PAN, ड्राइविंग लाइसेंस या वोटर ID) की फ़ोटो और अपनी सेल्फ़ी भेजिए। हमारी टीम उसे खुद जाँचती है। आपका पूरा ID नंबर कभी सेव नहीं होता।' },
        { t: 'ऑनलाइन होकर काम लीजिए', d: 'ऑनलाइन होइए, रिक्वेस्ट स्वीकार कीजिए, ग्राहक तक पहुँचिए, काम कीजिए और भुगतान पाइए।' },
      ],
    },
    need: { title: 'क्या चाहिए', items: ['इंटरनेट वाला स्मार्टफोन', 'कोई एक सरकारी ID: आधार, PAN, ड्राइविंग लाइसेंस या वोटर ID', 'अपने काम के औज़ार', 'भुगतान के लिए UPI ID'] },
    faq: [
      { q: 'क्या जुड़ने का कोई शुल्क है?', a: 'नहीं। ऐप डाउनलोड करना और जुड़ना मुफ़्त है।' },
      { q: 'भुगतान कैसे मिलता है?', a: 'ग्राहक नकद दे तो नकद आपके पास रहता है और प्लेटफ़ॉर्म शुल्क आपके वॉलेट में समायोजित होता है। ऑनलाइन भुगतान पर आपका हिस्सा आपके UPI ID पर भेजा जाता है। ऐप में हर काम और भुगतान दिखता है।' },
      { q: 'ID की जाँच क्यों?', a: 'ग्राहक आपको अपने घर में आने देते हैं, इसलिए उन्हें पता होना चाहिए कौन आ रहा है। हमारी टीम आपकी ID को आपकी सेल्फ़ी से मिलाती है। जाँच पूरी होते ही ID की फ़ोटो हटा दी जाती है, और ID नंबर के सिर्फ आख़िरी चार अक्षर रखे जाते हैं।' },
      { q: 'क्या मैं काम मना कर सकता हूँ?', a: 'हाँ। आप पहले जानकारी देखते हैं और सिर्फ वही काम लेते हैं जो आप चाहते हैं।' },
      { q: 'क्या ऐप बंद होने पर भी अलर्ट आएगा?', a: 'हाँ। ऑनलाइन रहते हुए नया काम तेज़ आवाज़ में बजता है, ऐप बंद हो या स्क्रीन बंद हो तब भी।' },
    ],
    cta: { title: 'शुरू करने को तैयार?', body: 'StepFix Partner डाउनलोड कीजिए और आज ही साइन-अप पूरा कीजिए।' },
  },
  about: {
    kicker: 'हमारे बारे में', title: 'मरम्मत आसान और ईमानदार होनी चाहिए',
    lead: 'टपकता नल या बंद सॉकेट तीन फोन कॉल, लंबे इंतज़ार और बिल पर बहस में नहीं बदलना चाहिए। StepFix इसी को ठीक करने के लिए है।',
    blocks: [
      { t: 'ग्राहकों के लिए', d: 'घर और कार की रोज़ की समस्याओं के लिए एक ऐप। बुकिंग से पहले विज़िट चार्ज, पहुँचने से पहले कारीगर की पहचान और काम से पहले दाम।' },
      { t: 'कारीगरों के लिए', d: `हुनरमंद लोगों को लगातार काम और साफ़ कमाई मिलनी चाहिए। पार्टनर अपना समय चुनते हैं, स्वीकार करने से पहले काम देखते हैं और हर बिल का ${keep}% रखते हैं।` },
      { t: 'हर भाषा के लिए', d: 'अच्छी सेवा अंग्रेज़ी जानने पर निर्भर नहीं होनी चाहिए। दोनों ऐप 13 भारतीय भाषाओं में चलते हैं, और समस्या की रिपोर्ट आपकी चुनी भाषा में बनती है।' },
    ],
    values: { title: 'हम किन बातों पर खड़े हैं', items: [['साफ़ दाम', 'कोई छिपा शुल्क नहीं, कभी नहीं।'], ['भरोसा', 'हर कारीगर की पहचान जाँची हुई।'], ['सम्मान', 'आपके घर का और हुनर के काम का।'], ['सरलता', 'बुकिंग एक मिनट से कम में।']] },
  },
  support: {
    kicker: 'सहायता', title: 'हम कैसे मदद करें?', body: 'ज़्यादातर जवाब नीचे हैं। बुकिंग से जुड़ी किसी भी बात के लिए सबसे तेज़ तरीका ऐप के अंदर Help है, क्योंकि उसे आपकी बुकिंग पहले से पता है।',
    call: 'कॉल कीजिए', whatsapp: 'WhatsApp', email: 'ईमेल', inApp: 'ऐप में', inAppBody: 'Profile खोलिए, फिर Help and support.', none: 'सेवा शुरू होने पर संपर्क की जानकारी यहाँ दी जाएगी। तब तक ऐप के अंदर Help का उपयोग कीजिए।',
    partnerNote: 'क्या आप कारीगर हैं? StepFix Partner ऐप खोलिए, फिर Profile, फिर Help.',
  },
  footer: { line: 'जाँचे हुए कारीगर, आपके दरवाज़े पर।', company: 'कंपनी', product: 'प्रोडक्ट', legal: 'कानूनी', terms: 'उपयोग की शर्तें', privacy: 'गोपनीयता नीति', del: 'अकाउंट हटाएँ', rights: 'सर्वाधिकार सुरक्षित।', made: 'भारत में बना' },
  alt: { plumber: 'रसोई का नल ठीक करता प्लंबर', electrician: 'दीवार का स्विच ठीक करता इलेक्ट्रीशियन', car_mechanic: 'सड़क पर कार का इंजन जाँचता मैकेनिक', washroom_cleaner: 'वॉशरूम का बेसिन साफ़ करता सफाई कर्मी', door: 'कारीगर के लिए दरवाज़ा खोलती ग्राहक', partner: 'औज़ारों के बैग और स्कूटर के साथ कारीगर', sofa: 'सोफ़े से सेवा बुक करती ग्राहक' },
  servicePage: {
    home: 'होम', services: 'सेवाएँ', visit: 'विज़िट चार्ज', time: 'आम तौर पर लगने वाला समय', estimate: 'सामान और मेहनत का आम खर्च', mins: 'मिनट',
    includes: 'हम क्या ठीक करते हैं', priceTitle: 'दाम कैसे तय होता है',
    price: ['बुकिंग से पहले आपको तय विज़िट चार्ज दिखता है।', 'कारीगर समस्या देखकर ऐप में लिखित दाम भेजता है।', 'काम तभी शुरू होता है जब आप दाम मंज़ूर करें। नामंज़ूर करने पर सिर्फ विज़िट चार्ज देना होता है।', 'काम पूरा होने के बाद UPI, कार्ड, वॉलेट या नकद से भुगतान कीजिए।'],
    estimateNote: 'यह अनुमान ऐप में दिखने वाली आम सीमा है। आपका अंतिम दाम वही है जो आप मंज़ूर करते हैं।',
    other: 'अन्य सेवाएँ', details: 'जानकारी देखें',
    items: {
      plumber: { h1: 'प्लंबर आपके दरवाज़े पर', about: 'लीकेज, जाम नाली, फ्लश और टंकी की समस्या, पानी के कम प्रेशर, मोटर और नई फिटिंग के लिए जाँचा हुआ प्लंबर बुक कीजिए। विज़िट चार्ज पहले दिखता है और काम से पहले दाम आप मंज़ूर करते हैं।', faq: [{ q: 'प्लंबर कितनी जल्दी पहुँचेगा?', a: 'आपकी रिक्वेस्ट पास के जाँचे हुए प्लंबरों को जाती है। जैसे ही कोई स्वीकार करता है, आपको उसका नाम, फोटो और रेटिंग दिखती है और आप उसे नक्शे पर आते देख सकते हैं।' }, { q: 'क्या प्लंबर सामान साथ लाता है?', a: 'सर्विस रिपोर्ट प्लंबर को बताती है कि कौन से औज़ार और आम सामान लाना है, जैसे वॉशर, सील और टेप। जो सामान लगेगा वह दाम में लिखा होता है, जिसे आप मंज़ूर करते हैं।' }] },
      electrician: { h1: 'इलेक्ट्रीशियन आपके दरवाज़े पर', about: 'कमरे में बिजली न हो, MCB बार-बार गिरे, स्विच या सॉकेट खराब हो, पंखा ठीक कराना हो, बोर्ड से चिंगारी निकले या नई फिटिंग लगवानी हो, तो जाँचा हुआ इलेक्ट्रीशियन बुक कीजिए। तय विज़िट चार्ज, और दाम पहले आप मंज़ूर करते हैं।', faq: [{ q: 'बोर्ड से चिंगारी निकल रही हो तो क्या करें?', a: 'अगर सुरक्षित हो तो मेन सप्लाई बंद कर दीजिए, बोर्ड से दूर रहिए और इलेक्ट्रीशियन बुक कीजिए। बुकिंग में चिंगारी की बात लिखिए ताकि रिपोर्ट में साफ़ दिखे।' }, { q: 'क्या इलेक्ट्रीशियन नए पंखे और लाइट लगा सकता है?', a: 'हाँ। बुकिंग में नई फिटिंग चुनिए और बताइए क्या लगाना है। इलेक्ट्रीशियन शुरू करने से पहले मेहनत और सामान का दाम बताता है।' }] },
      car_mechanic: { h1: 'कार मैकेनिक वहीं, जहाँ कार खड़ी है', about: 'कार स्टार्ट न हो, बैटरी डाउन हो, टायर पंक्चर हो, इंजन गरम हो, अजीब आवाज़ आए या ब्रेक की जाँच करानी हो, तो जाँचा हुआ मैकेनिक आपके घर, दफ़्तर या सड़क किनारे आता है।', faq: [{ q: 'क्या मैकेनिक मेरी जगह पर आता है?', a: 'हाँ। बुकिंग के समय वह जगह पिन कीजिए जहाँ कार खड़ी है, मैकेनिक वहीं आता है। आप उसे नक्शे पर आते देख सकते हैं।' }, { q: 'अगर कार को वर्कशॉप ले जाना पड़े?', a: 'मैकेनिक कार देखकर बताता है कि क्या ज़रूरी है। अगर मौके पर ठीक न हो सके तो आप सिर्फ विज़िट चार्ज देते हैं और आगे का फ़ैसला खुद करते हैं।' }] },
      washroom_cleaner: { h1: 'घर पर वॉशरूम की गहरी सफाई', about: 'एक या ज़्यादा वॉशरूम की गहरी सफाई के लिए जाँचा हुआ सफाई कर्मी बुक कीजिए: खारे पानी के दाग, टाइल और जोड़, टॉयलेट की सफाई और बदबू। तय विज़िट चार्ज, और दाम पहले आप मंज़ूर करते हैं।', faq: [{ q: 'क्या सफाई कर्मी सफाई का सामान लाता है?', a: 'हाँ। ज़रूरी केमिकल और औज़ार वह साथ लाता है। उनका खर्च दाम में लिखा होता है, जिसे आप काम से पहले मंज़ूर करते हैं।' }, { q: 'क्या एक से ज़्यादा वॉशरूम बुक कर सकते हैं?', a: 'हाँ। बुकिंग में एक से ज़्यादा वॉशरूम चुनिए और संख्या बताइए। दाम में सभी शामिल होते हैं।' }] },
    },
  },
  meta: {
    home: { title: 'StepFix: प्लंबर, इलेक्ट्रीशियन, कार मैकेनिक और वॉशरूम सफाई आपके दरवाज़े पर', description: `कुछ ही मिनट में जाँचा हुआ प्लंबर, इलेक्ट्रीशियन, कार मैकेनिक या सफाई कर्मी बुक कीजिए। तय विज़िट चार्ज ${from} से, लाइव ट्रैकिंग, और काम से पहले दाम आप मंज़ूर करते हैं।` },
    partner: { title: 'StepFix के साथ कमाइए: प्लंबर, इलेक्ट्रीशियन, मैकेनिक और सफाई कर्मियों के लिए पास में काम', description: `StepFix पार्टनर बनिए। अपने पास काम पाइए, हर बिल का ${keep}% रखिए, अपने समय पर काम कीजिए और ऐप से ही अपनी ID की जाँच कराइए।` },
    about: { title: 'StepFix के बारे में: घर की मरम्मत आसान और ईमानदार', description: 'StepFix घर की मरम्मत को आसान और ईमानदार बनाता है: ग्राहकों के लिए साफ़ दाम, कारीगरों के लिए लगातार काम, 13 भारतीय भाषाओं में।' },
    support: { title: 'सहायता | StepFix', description: 'StepFix की बुकिंग, दाम, भुगतान और सुरक्षा से जुड़े आम सवालों के जवाब, और टीम से संपर्क का तरीका।' },
    service: {
      plumber: { title: 'घर पर प्लंबर: लीकेज, जाम नाली और फिटिंग | StepFix', description: 'जाँचा हुआ प्लंबर अपने दरवाज़े पर बुलाइए। तय विज़िट चार्ज ₹149, लाइव ट्रैकिंग, और काम से पहले दाम आप मंज़ूर करते हैं।' },
      electrician: { title: 'घर पर इलेक्ट्रीशियन: बिजली, MCB, स्विच और पंखा | StepFix', description: 'जाँचा हुआ इलेक्ट्रीशियन अपने दरवाज़े पर बुलाइए। तय विज़िट चार्ज ₹149, लाइव ट्रैकिंग, और काम से पहले दाम आप मंज़ूर करते हैं।' },
      car_mechanic: { title: 'आपकी जगह पर कार मैकेनिक: बैटरी, टायर और ब्रेकडाउन | StepFix', description: 'जाँचा हुआ कार मैकेनिक वहीं आता है जहाँ कार खड़ी है। तय विज़िट चार्ज ₹249, लाइव ट्रैकिंग, और दाम पहले आप मंज़ूर करते हैं।' },
      washroom_cleaner: { title: 'घर पर वॉशरूम की गहरी सफाई | StepFix', description: 'घर पर जाँची हुई वॉशरूम गहरी सफाई बुक कीजिए। तय विज़िट चार्ज ₹99, और काम से पहले दाम आप मंज़ूर करते हैं।' },
    },
  },
  notFound: { title: 'यह पेज मौजूद नहीं है', body: 'लिंक पुराना या गलत हो सकता है।', home: 'होम पेज पर जाएँ' },
};

export const COPY = { en, hi };
export type Lang = keyof typeof COPY;
