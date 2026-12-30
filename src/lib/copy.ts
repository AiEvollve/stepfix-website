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
    facts: [`Visit charge from ${from}`, 'Identity checked with DigiLocker', 'You approve the price first'],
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
      { t: 'Verified professionals', d: 'Every professional confirms their identity through DigiLocker, the Government of India service, before taking a single job.' },
      { t: 'A start code only you hold', d: 'Work begins only after the professional enters the 4-digit code shown in your app, so the right person is at your door.' },
      { t: 'Chat and clear voice calls', d: 'Talk to your professional inside the app. Neither of you sees the other\u2019s phone number.' },
      { t: 'In your language', d: 'Use the app in 13 Indian languages, from Hindi and Hinglish to Tamil, Bengali and Marathi.' },
    ],
    quote: { title: 'Quote from Ramesh', rows: [['Visit charge', 149], ['Labour', 200], ['Tap washer and seal', 120]] as [string, number][], total: 'Total', approve: 'Approve', decline: 'Decline' },
  },
  safety: {
    kicker: 'Safety', title: 'Your home, your rules',
    body: 'Letting someone into your home takes trust. These protections are on for every booking.',
    points: ['Government ID check through DigiLocker for every professional', 'Name, photo and rating shown before they arrive', 'A start code that only you can share', 'Private in-app chat and calls', 'Rate every visit, so quality stays visible', 'Help is one tap away inside the app'],
  },
  partnerBand: { kicker: 'For professionals', title: 'Skilled with your hands? Get steady work near you.', body: `Plumbers, electricians, car mechanics and cleaners earn with StepFix on their own hours and keep ${keep}% of every bill.`, cta: 'Become a partner' },
  faq: {
    kicker: 'Questions', title: 'Good to know',
    items: [
      { q: 'How much does a visit cost?', a: `Each service has one fixed visit charge, from ${from}, shown before you book. If the job needs parts or extra labour, the professional sends a quote and starts only after you approve it.` },
      { q: 'Can I cancel a booking?', a: 'Yes. Cancelling is free until a professional is on the way. After that a small cancellation fee applies, because they have already started travelling to you.' },
      { q: 'How do I pay?', a: 'Pay after the work is done, by UPI, card, wallet or cash. You get a bill in the app for every booking.' },
      { q: 'Who are the professionals?', a: 'Independent, experienced professionals. Each one verifies their identity with DigiLocker before they can accept jobs, and every visit is rated by the customer.' },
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
        { t: `Keep ${keep}% of the bill`, d: `StepFix takes a ${SITE.commissionPct}% commission. Everything else is yours, and every rupee is listed in your earnings.` },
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
        { t: 'Verify with DigiLocker', d: 'Confirm your identity with your Aadhaar through DigiLocker. It takes about two minutes and your Aadhaar number is never stored.' },
        { t: 'Go online and accept jobs', d: 'Switch online, accept a request, reach the customer, do the work and get paid.' },
      ],
    },
    need: { title: 'What you need', items: ['A smartphone with internet', 'Aadhaar linked to your mobile number (for DigiLocker)', 'Your own tools for the work you do', 'A UPI ID for payouts'] },
    faq: [
      { q: 'Is there a joining fee?', a: 'No. Downloading the app and joining is free.' },
      { q: 'How do I get paid?', a: 'When the customer pays in cash, you keep the cash and the commission is adjusted in your wallet. When they pay online, your share is paid out to your UPI ID. The app shows every job and payout.' },
      { q: 'Why DigiLocker?', a: 'Customers let you into their homes, so they need to know who is coming. DigiLocker is the Government of India service that confirms your identity safely. Only the last four digits of your Aadhaar are kept.' },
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
    facts: [`विज़िट चार्ज ${from} से`, 'DigiLocker से पहचान की जाँच', 'दाम पहले आप मंज़ूर करते हैं'],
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
      { t: 'जाँचे हुए कारीगर', d: 'हर कारीगर पहला काम लेने से पहले भारत सरकार की DigiLocker सेवा से अपनी पहचान की पुष्टि करता है।' },
      { t: 'शुरुआत का कोड सिर्फ आपके पास', d: 'काम तभी शुरू होता है जब कारीगर आपके ऐप में दिखा 4 अंकों का कोड डाले, ताकि सही व्यक्ति ही आपके दरवाज़े पर हो।' },
      { t: 'चैट और साफ़ आवाज़ वाली कॉल', d: 'कारीगर से ऐप के अंदर बात कीजिए। दोनों को एक-दूसरे का नंबर नहीं दिखता।' },
      { t: 'आपकी भाषा में', d: 'ऐप 13 भारतीय भाषाओं में चलता है: हिन्दी, हिंग्लिश, तमिल, बांग्ला, मराठी और अन्य।' },
    ],
    quote: { title: 'रमेश का कोटेशन', rows: [['विज़िट चार्ज', 149], ['मेहनत', 200], ['नल का वॉशर और सील', 120]], total: 'कुल', approve: 'मंज़ूर', decline: 'नामंज़ूर' },
  },
  safety: {
    kicker: 'सुरक्षा', title: 'आपका घर, आपके नियम',
    body: 'किसी को घर में आने देना भरोसे की बात है। ये सुरक्षा हर बुकिंग पर चालू रहती है।',
    points: ['हर कारीगर की DigiLocker से सरकारी पहचान जाँच', 'पहुँचने से पहले नाम, फोटो और रेटिंग', 'शुरुआत का कोड जो सिर्फ आप बता सकते हैं', 'ऐप के अंदर निजी चैट और कॉल', 'हर विज़िट को रेट कीजिए, ताकि गुणवत्ता दिखती रहे', 'ऐप में मदद एक टैप दूर'],
  },
  partnerBand: { kicker: 'प्रोफेशनल के लिए', title: 'हाथ का हुनर है? अपने पास ही लगातार काम पाइए।', body: `प्लंबर, इलेक्ट्रीशियन, कार मैकेनिक और सफाई कर्मी StepFix पर अपने समय पर कमाते हैं और हर बिल का ${keep}% अपने पास रखते हैं।`, cta: 'पार्टनर बनिए' },
  faq: {
    kicker: 'सवाल', title: 'जानने लायक बातें',
    items: [
      { q: 'एक विज़िट का कितना खर्च है?', a: `हर सेवा का एक तय विज़िट चार्ज है, ${from} से, जो बुकिंग से पहले दिखता है। सामान या ज़्यादा मेहनत लगे तो कारीगर दाम भेजता है और आपकी मंज़ूरी के बाद ही शुरू करता है।` },
      { q: 'क्या मैं बुकिंग रद्द कर सकता हूँ?', a: 'हाँ। जब तक कारीगर रास्ते में नहीं है, रद्द करना मुफ़्त है। उसके बाद थोड़ा रद्द शुल्क लगता है, क्योंकि वह आपकी ओर निकल चुका होता है।' },
      { q: 'भुगतान कैसे करें?', a: 'काम पूरा होने के बाद UPI, कार्ड, वॉलेट या नकद से। हर बुकिंग का बिल ऐप में मिलता है।' },
      { q: 'कारीगर कौन हैं?', a: 'स्वतंत्र, अनुभवी कारीगर। हर एक काम लेने से पहले DigiLocker से अपनी पहचान की पुष्टि करता है, और हर विज़िट को ग्राहक रेट करता है।' },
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
        { t: `बिल का ${keep}% आपका`, d: `StepFix ${SITE.commissionPct}% कमीशन लेता है। बाकी सब आपका, और हर रुपया आपकी कमाई में लिखा होता है।` },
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
        { t: 'DigiLocker से पहचान', d: 'DigiLocker से आधार द्वारा अपनी पहचान की पुष्टि कीजिए। लगभग दो मिनट लगते हैं और आपका आधार नंबर कभी सेव नहीं होता।' },
        { t: 'ऑनलाइन होकर काम लीजिए', d: 'ऑनलाइन होइए, रिक्वेस्ट स्वीकार कीजिए, ग्राहक तक पहुँचिए, काम कीजिए और भुगतान पाइए।' },
      ],
    },
    need: { title: 'क्या चाहिए', items: ['इंटरनेट वाला स्मार्टफोन', 'मोबाइल नंबर से जुड़ा आधार (DigiLocker के लिए)', 'अपने काम के औज़ार', 'भुगतान के लिए UPI ID'] },
    faq: [
      { q: 'क्या जुड़ने का कोई शुल्क है?', a: 'नहीं। ऐप डाउनलोड करना और जुड़ना मुफ़्त है।' },
      { q: 'भुगतान कैसे मिलता है?', a: 'ग्राहक नकद दे तो नकद आपके पास रहता है और कमीशन आपके वॉलेट में समायोजित होता है। ऑनलाइन भुगतान पर आपका हिस्सा आपके UPI ID पर भेजा जाता है। ऐप में हर काम और भुगतान दिखता है।' },
      { q: 'DigiLocker क्यों?', a: 'ग्राहक आपको अपने घर में आने देते हैं, इसलिए उन्हें पता होना चाहिए कौन आ रहा है। DigiLocker भारत सरकार की सेवा है जो आपकी पहचान सुरक्षित तरीके से पक्की करती है। आधार के सिर्फ आख़िरी चार अंक रखे जाते हैं।' },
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
  notFound: { title: 'यह पेज मौजूद नहीं है', body: 'लिंक पुराना या गलत हो सकता है।', home: 'होम पेज पर जाएँ' },
};

export const COPY = { en, hi };
export type Lang = keyof typeof COPY;
