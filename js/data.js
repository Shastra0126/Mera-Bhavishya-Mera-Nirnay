
/* Reference data section 02. */

/* =====================================================================
   CAREERS DATA  (edit this file to add / change careers — no other code needs to change)
   Fields
     id      unique short name (used in the URL  #/career/<id>)
     ico     emoji shown on the card
     lv      ['10'] and/or ['12']  → who can start this route right after Class 10 / Class 12
     st      streams that can enter: pcm | pcb | commerce | arts | any
     rs      (optional) stream we recommend to a Class-10 student for this career
     ri      Holland (RIASEC) code, best-fit letters first  e.g. 'IRC'
     ap      aptitudes needed: num (numbers) log (logic) verb (language) spa (spatial / mechanical)
     cost    1 = low / mostly govt-funded, 2 = medium, 3 = high
     earn    years of study/training before first regular income (stipend counts as income)
     reloc   1 = usually needs moving to another city, 0 = can be done locally
     tag     ['emerging'] → shown in the "New-age 2026" filter
   Every text field is { en: '...', hi: '...' }
   ===================================================================== */
window.CAREERS = [
/* ------------------------- AFTER CLASS 10 ------------------------- */
{ id:'polytechnic', ico:'🏭', lv:['10'], st:['any'], rs:'pcm', ri:'RIC', ap:['num','spa'], cost:1, earn:3, reloc:0,
  name:{en:'Polytechnic Diploma (Engineering)', hi:'पॉलिटेक्निक डिप्लोमा (इंजीनियरिंग)'},
  dur:{en:'3 years', hi:'3 वर्ष'},
  about:{en:'A 3-year engineering diploma in Mechanical, Civil, Computer, Electrical, Electronics and more. You can enter B.Tech directly in the 2nd year (lateral entry).', hi:'मैकेनिकल, सिविल, कंप्यूटर, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स आदि में 3 वर्ष का इंजीनियरिंग डिप्लोमा। बाद में B.Tech के दूसरे वर्ष में सीधा दाख़िला (लैटरल एंट्री) संभव।'},
  elig:{en:'Class 10 pass (Maths & Science help).', hi:'10वीं उत्तीर्ण (गणित व विज्ञान सहायक)।'},
  exams:{en:'Haryana polytechnic entrance via HSTES', hi:'HSTES के माध्यम से हरियाणा पॉलिटेक्निक प्रवेश'},
  path:{en:['Class 10 pass','Polytechnic diploma (3 yrs)','Job / apprenticeship','Optional: lateral-entry B.Tech'], hi:['10वीं उत्तीर्ण','पॉलिटेक्निक डिप्लोमा (3 वर्ष)','नौकरी / अप्रेंटिसशिप','वैकल्पिक: लैटरल-एंट्री B.Tech']},
  links:[['HSTES Haryana','https://hstes.org.in']] },

{ id:'iti', ico:'🔧', lv:['10'], st:['any'], rs:'pcm', ri:'RCI', ap:['spa','num'], cost:1, earn:1.5, reloc:0,
  name:{en:'ITI Trades (Industrial Training)', hi:'ITI ट्रेड (औद्योगिक प्रशिक्षण)'},
  dur:{en:'6 months – 2 years', hi:'6 माह – 2 वर्ष'},
  about:{en:'Hands-on trades such as Electrician, Fitter, COPA, Welder — and new-age trades like Drone, Solar and EV technician. Strong for apprenticeships, railways and army technical posts.', hi:'इलेक्ट्रीशियन, फिटर, COPA, वेल्डर जैसे हुनर के ट्रेड — और ड्रोन, सोलर व EV जैसे नए ट्रेड। अप्रेंटिसशिप, रेलवे व सेना की तकनीकी भर्तियों में बड़ा फ़ायदा।'},
  elig:{en:'Class 8 / 10 pass depending on trade.', hi:'ट्रेड के अनुसार 8वीं / 10वीं उत्तीर्ण।'},
  exams:{en:'Merit-based online admission (Haryana ITI portal)', hi:'मेरिट-आधारित ऑनलाइन दाख़िला (हरियाणा ITI पोर्टल)'},
  path:{en:['Class 10 pass','ITI trade (6 m – 2 yrs)','Apprenticeship','Job / own workshop / diploma'], hi:['10वीं उत्तीर्ण','ITI ट्रेड (6 माह – 2 वर्ष)','अप्रेंटिसशिप','नौकरी / अपनी वर्कशॉप / डिप्लोमा']},
  links:[['ITI Haryana','https://itiharyana.gov.in'],['Apprenticeship India','https://apprenticeshipindia.gov.in']] },

{ id:'paramedical', ico:'🩺', lv:['10','12'], st:['any'], rs:'pcb', ri:'SIR', ap:['verb','log'], cost:2, earn:2, reloc:0,
  name:{en:'Paramedical & Health Assistant', hi:'पैरामेडिकल व चिकित्सा-सहायक'},
  dur:{en:'1 – 3 years', hi:'1 – 3 वर्ष'},
  about:{en:'Lab technician, X-ray / imaging assistant, OT assistant, pharmacy assistant. Hospitals everywhere need these skills; most courses prefer Class 12 PCB, a few accept Class 10.', hi:'लैब तकनीशियन, X-Ray/इमेजिंग सहायक, OT असिस्टेंट, फ़ार्मेसी सहायक। अस्पतालों में बढ़ती माँग; अधिकतर के लिए 12वीं PCB बेहतर, कुछ 10वीं से भी।'},
  elig:{en:'Class 10 or 12 (PCB preferred).', hi:'10वीं या 12वीं (PCB बेहतर)।'},
  exams:{en:'State paramedical counselling / institute merit', hi:'राज्य पैरामेडिकल काउंसलिंग / संस्थान मेरिट'},
  path:{en:['Class 10 / 12','DMLT, X-ray, OT-tech certificate / diploma','Hospital or lab job','Optional: B.Sc allied health'], hi:['10वीं / 12वीं','DMLT, X-ray, OT-टेक सर्टिफ़िकेट / डिप्लोमा','अस्पताल या लैब में नौकरी','वैकल्पिक: B.Sc अलाइड हेल्थ']},
  links:[['DMER Haryana','https://dmer.haryana.gov.in']] },

{ id:'shortterm', ico:'🛠️', lv:['10','12'], st:['any'], ri:'REA', ap:[], cost:1, earn:1, reloc:0,
  name:{en:'Short-term Skill Courses', hi:'शॉर्ट-टर्म कौशल कोर्स'},
  dur:{en:'6 months – 1 year', hi:'6 माह – 1 वर्ष'},
  about:{en:'Computer (DCA / PGDCA / Tally), web & graphic design, beauty & wellness, tailoring & fashion, photography, mobile repair, driving. Quick to finish, direct to work or self-employment.', hi:'कंप्यूटर (DCA/PGDCA/Tally), वेब व ग्राफ़िक डिज़ाइन, ब्यूटी व वेलनेस, सिलाई-फ़ैशन, फ़ोटोग्राफ़ी, मोबाइल रिपेयर, ड्राइविंग आदि — स्वरोज़गार के तेज़ रास्ते।'},
  elig:{en:'Usually Class 8 / 10 pass.', hi:'प्रायः 8वीं / 10वीं उत्तीर्ण।'},
  exams:{en:'No entrance exam — choose recognised (NSDC / Skill India) centres', hi:'प्रवेश परीक्षा नहीं — मान्यता-प्राप्त (NSDC / Skill India) केंद्र चुनें'},
  path:{en:['Pick a skill','Join recognised course','Get certificate','Job or start own work'], hi:['कौशल चुनें','मान्यता-प्राप्त कोर्स करें','प्रमाणपत्र लें','नौकरी या अपना काम']},
  links:[['Skill India Digital','https://skillindiadigital.gov.in'],['SWAYAM','https://swayam.gov.in']] },

{ id:'govjobs', ico:'🏛️', lv:['10','12'], st:['any'], ri:'CSR', ap:['num','verb'], cost:1, earn:1, reloc:0,
  name:{en:'Government Jobs (HSSC-CET, SSC, Railways)', hi:'सरकारी नौकरी (HSSC-CET, SSC, रेलवे)'},
  dur:{en:'Prepare alongside studies', hi:'पढ़ाई के साथ तैयारी'},
  about:{en:'Group C / D posts in Haryana and central government, through HSSC-CET, SSC and railway recruitment boards. Minimum qualification is usually Class 10 / 12 — start preparing while studying.', hi:'हरियाणा व केंद्र सरकार के ग्रुप C/D पद — HSSC-CET, SSC व रेलवे भर्ती बोर्ड के ज़रिए। न्यूनतम योग्यता प्रायः 10वीं/12वीं — पढ़ाई के साथ तैयारी जारी रखें।'},
  elig:{en:'Class 10 / 12 pass; age limits apply.', hi:'10वीं/12वीं उत्तीर्ण; आयु-सीमा लागू।'},
  exams:{en:'Haryana CET (Group C / D), SSC, RRB exams', hi:'हरियाणा CET (ग्रुप C/D), SSC, RRB परीक्षाएँ'},
  path:{en:['Register on HRex & HSSC','Prepare (NCERT + current affairs)','Haryana CET / SSC exam','Merit list & posting'], hi:['HRex व HSSC पर पंजीकरण','तैयारी (NCERT + करंट अफ़ेयर्स)','हरियाणा CET / SSC परीक्षा','मेरिट सूची व नियुक्ति']},
  links:[['HSSC (CET)','https://hssc.gov.in'],['SSC','https://ssc.gov.in'],['HRex Haryana','https://hrex.gov.in']] },

{ id:'agniveer', ico:'🎖️', lv:['10','12'], st:['any'], ri:'RSE', ap:['spa','log'], cost:1, earn:0.5, reloc:1,
  name:{en:'Agniveer (Army · Navy · Air Force)', hi:'अग्निवीर (थलसेना · नौसेना · वायुसेना)'},
  dur:{en:'4-year service, paid from day 1', hi:'4 वर्ष की सेवा, पहले दिन से वेतन'},
  about:{en:'Join the armed forces under the Agnipath scheme after Class 10 or 12 (depending on the post). You earn a salary and acquire discipline and technical skills from the start.', hi:'अग्निपथ योजना में पद के अनुसार 10वीं या 12वीं के बाद सेना में भर्ती। पहले दिन से वेतन, अनुशासन व तकनीकी कौशल।'},
  elig:{en:'Class 10 / 12 by post; age, fitness & medical standards.', hi:'पद के अनुसार 10वीं/12वीं; आयु, फ़िटनेस व मेडिकल मानक।'},
  exams:{en:'Agniveer CEE (online) + physical & medical tests', hi:'अग्निवीर CEE (ऑनलाइन) + शारीरिक व मेडिकल परीक्षण'},
  path:{en:['Online registration','Written test (CEE)','Physical & medical','Training → service'], hi:['ऑनलाइन पंजीकरण','लिखित परीक्षा (CEE)','शारीरिक व मेडिकल','प्रशिक्षण → सेवा']},
  links:[['Indian Army','https://joinindianarmy.nic.in'],['Indian Navy','https://joinindiannavy.gov.in'],['Air Force','https://agnipathvayu.cdac.in']] },

{ id:'drone', ico:'🚁', lv:['10','12'], st:['any'], ri:'RIC', ap:['spa','log'], cost:1, earn:1, reloc:0, tag:['emerging'],
  name:{en:'Drone Technology & Remote Pilot', hi:'ड्रोन तकनीक व रिमोट पायलट'},
  dur:{en:'1 week – 3 years', hi:'1 सप्ताह – 3 वर्ष'},
  about:{en:'Drones are used in farming, surveying, mapping, media and defence. Take a DGCA-approved Remote Pilot course, an ITI drone trade, or an engineering diploma / degree.', hi:'खेती, सर्वेक्षण, मैपिंग, मीडिया व रक्षा में ड्रोन का उपयोग बढ़ रहा है। DGCA-मान्य रिमोट पायलट कोर्स, ITI ड्रोन ट्रेड या इंजीनियरिंग डिप्लोमा/डिग्री करें।'},
  elig:{en:'Class 10 / 12 (age 18+ for remote pilot licence).', hi:'10वीं/12वीं (रिमोट पायलट लाइसेंस के लिए 18+ आयु)।'},
  exams:{en:'DGCA-approved training organisation', hi:'DGCA-अनुमोदित प्रशिक्षण संस्थान'},
  path:{en:['Class 10 / 12','Remote pilot course / ITI / diploma','Certificate (DGCA)','Agri-drone, survey, media, defence work'], hi:['10वीं/12वीं','रिमोट पायलट कोर्स / ITI / डिप्लोमा','प्रमाणपत्र (DGCA)','एग्री-ड्रोन, सर्वे, मीडिया, रक्षा क्षेत्र']},
  links:[['Digital Sky (DGCA)','https://digitalsky.dgca.gov.in']] },

{ id:'ev-green', ico:'🔋', lv:['10','12'], st:['any'], rs:'pcm', ri:'RIC', ap:['spa','num'], cost:1, earn:2, reloc:0, tag:['emerging'],
  name:{en:'EV & Green Energy (Solar, Battery)', hi:'इलेक्ट्रिक वाहन व ग्रीन एनर्जी (सोलर, बैटरी)'},
  dur:{en:'3 months – 4 years', hi:'3 माह – 4 वर्ष'},
  about:{en:'Electric-vehicle technician, solar installer, battery and charging-station technician — jobs growing fast with India\'s clean-energy push. Entry through ITI, diploma or B.Tech (Energy / Electrical).', hi:'EV तकनीशियन, सोलर इंस्टॉलर, बैटरी व चार्जिंग-स्टेशन तकनीशियन — स्वच्छ ऊर्जा अभियान से तेज़ी से बढ़ते रोज़गार। ITI, डिप्लोमा या B.Tech (एनर्जी/इलेक्ट्रिकल) से प्रवेश।'},
  elig:{en:'Class 10 / 12 depending on level.', hi:'स्तर के अनुसार 10वीं/12वीं।'},
  exams:{en:'ITI / polytechnic merit; JEE for B.Tech', hi:'ITI / पॉलिटेक्निक मेरिट; B.Tech हेतु JEE'},
  path:{en:['Class 10 / 12','ITI EV-Solar trade / diploma / B.Tech','Apprenticeship','Technician, supervisor or entrepreneur'], hi:['10वीं/12वीं','ITI EV-सोलर / डिप्लोमा / B.Tech','अप्रेंटिसशिप','तकनीशियन, सुपरवाइज़र या उद्यमी']},
  links:[['MNRE','https://mnre.gov.in'],['Skill India Digital','https://skillindiadigital.gov.in']] },

{ id:'avgc', ico:'🎬', lv:['10','12'], st:['any'], rs:'arts', ri:'AIR', ap:['spa','verb'], cost:2, earn:3, reloc:1, tag:['emerging'],
  name:{en:'Animation, Gaming & Digital Creator (AVGC)', hi:'एनीमेशन, गेमिंग व डिजिटल क्रिएटर (AVGC)'},
  dur:{en:'6 months – 3 years', hi:'6 माह – 3 वर्ष'},
  about:{en:'Animation, VFX, game design, video editing and content creation. A portfolio of your work matters more than marks — start building one early.', hi:'एनीमेशन, VFX, गेम डिज़ाइन, वीडियो एडिटिंग व कंटेंट क्रिएशन। अंकों से ज़्यादा आपके काम का पोर्टफ़ोलियो मायने रखता है — अभी से बनाना शुरू करें।'},
  elig:{en:'Class 10 / 12, any stream; drawing / creativity.', hi:'10वीं/12वीं, कोई भी स्ट्रीम; चित्रकला / रचनात्मकता।'},
  exams:{en:'Portfolio / aptitude test (institute-wise)', hi:'पोर्टफ़ोलियो / अभिक्षमता परीक्षा (संस्थान अनुसार)'},
  path:{en:['Learn tools (free online)','Diploma / B.Des / B.Sc Animation','Build portfolio','Studio job or freelance'], hi:['टूल सीखें (मुफ़्त ऑनलाइन)','डिप्लोमा / B.Des / B.Sc एनीमेशन','पोर्टफ़ोलियो बनाएँ','स्टूडियो जॉब या फ़्रीलांस']},
  links:[['SWAYAM','https://swayam.gov.in'],['NID','https://nid.edu']] },

{ id:'sports', ico:'🏅', lv:['10','12'], st:['any'], rs:'arts', ri:'RSE', ap:['spa'], cost:1, earn:3, reloc:1,
  name:{en:'Sports, Coaching & Fitness', hi:'खेल, कोचिंग व फ़िटनेस'},
  dur:{en:'Varies (training + 3 yr degree)', hi:'भिन्न (प्रशिक्षण + 3 वर्ष डिग्री)'},
  about:{en:'Play at state / national level, coach, become a PE teacher (B.P.Ed), or work in sports science and fitness. Sports quotas help in government jobs and admissions.', hi:'राज्य/राष्ट्रीय स्तर पर खेलें, कोच या PE शिक्षक (B.P.Ed) बनें, या स्पोर्ट्स साइंस व फ़िटनेस में काम करें। सरकारी नौकरी व दाख़िले में खेल-कोटा मददगार।'},
  elig:{en:'Class 10 / 12; sports achievements count.', hi:'10वीं/12वीं; खेल उपलब्धियाँ मायने रखती हैं।'},
  exams:{en:'Sports trials; B.P.Ed entrance', hi:'खेल ट्रायल; B.P.Ed प्रवेश परीक्षा'},
  path:{en:['Train + compete','Sports school / academy','B.P.Ed / sports science','Coach, PE teacher, sports-quota jobs'], hi:['अभ्यास + प्रतियोगिता','खेल स्कूल / अकादमी','B.P.Ed / स्पोर्ट्स साइंस','कोच, PE शिक्षक, खेल-कोटा नौकरी']},
  links:[['Ministry of Youth Affairs & Sports','https://yas.nic.in']] },

{ id:'entrepreneur', ico:'🚀', lv:['10','12'], st:['any'], rs:'commerce', ri:'ERA', ap:['num','verb'], cost:2, earn:2, reloc:0,
  name:{en:'Entrepreneurship & Own Business', hi:'उद्यमिता व अपना कारोबार'},
  dur:{en:'Learn while doing', hi:'करते-करते सीखें'},
  about:{en:'Start a small business — farm-based, trade, services, tech. Government schemes provide training, loans and mentoring for young entrepreneurs.', hi:'छोटा कारोबार शुरू करें — कृषि-आधारित, व्यापार, सेवा, तकनीक। सरकारी योजनाएँ युवाओं को प्रशिक्षण, ऋण व मार्गदर्शन देती हैं।'},
  elig:{en:'Any qualification; business skills & patience.', hi:'कोई भी योग्यता; व्यावसायिक समझ व धैर्य।'},
  exams:{en:'No exam — schemes have their own criteria', hi:'परीक्षा नहीं — योजनाओं के अपने मानदंड'},
  path:{en:['Find a local need','Skill + small trial','Apply for scheme / loan','Register & grow'], hi:['स्थानीय ज़रूरत खोजें','कौशल + छोटा प्रयोग','योजना / ऋण हेतु आवेदन','पंजीकरण व विस्तार']},
  links:[['Startup India','https://www.startupindia.gov.in'],['MSME','https://msme.gov.in']] },

/* ------------------------- AFTER CLASS 12 • SCIENCE (PCM) ------------------------- */
{ id:'engineering', ico:'⚙️', lv:['12'], st:['pcm'], ri:'IRC', ap:['num','log','spa'], cost:2, earn:4, reloc:1,
  name:{en:'Engineering (B.Tech / B.E.)', hi:'इंजीनियरिंग (B.Tech / B.E.)'},
  dur:{en:'4 years', hi:'4 वर्ष'},
  about:{en:'Mechanical, Civil, Electrical, Electronics, Chemical, Aerospace and more. Admission via JEE Main / Advanced (IITs, NITs, IIITs) or state counselling for Haryana colleges.', hi:'मैकेनिकल, सिविल, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स, केमिकल, एयरोस्पेस आदि। प्रवेश JEE Main/Advanced (IIT, NIT, IIIT) या हरियाणा कॉलेजों हेतु राज्य काउंसलिंग से।'},
  elig:{en:'Class 12 with Physics, Chemistry, Maths.', hi:'12वीं भौतिकी, रसायन, गणित सहित।'},
  exams:{en:'JEE Main, JEE Advanced, HSTES counselling', hi:'JEE Main, JEE Advanced, HSTES काउंसलिंग'},
  path:{en:['Class 11-12 PCM','JEE Main / Advanced','JoSAA / state counselling','B.Tech (4 yrs) → job / M.Tech / GATE'], hi:['11वीं-12वीं PCM','JEE Main / Advanced','JoSAA / राज्य काउंसलिंग','B.Tech (4 वर्ष) → नौकरी / M.Tech / GATE']},
  links:[['JEE Main','https://jeemain.nta.nic.in'],['JoSAA','https://josaa.nic.in'],['JEE Advanced','https://jeeadv.ac.in']] },

{ id:'cs-ai', ico:'💻', lv:['12'], st:['pcm','commerce'], rs:'pcm', ri:'ICR', ap:['num','log'], cost:2, earn:4, reloc:1, tag:['emerging'],
  name:{en:'Computer Science, AI & Data Science', hi:'कंप्यूटर साइंस, AI व डेटा साइंस'},
  dur:{en:'3 – 4 years', hi:'3 – 4 वर्ष'},
  about:{en:'Software, apps, machine learning, data analytics. Routes: B.Tech CSE / AI & DS (JEE), or BCA / B.Sc CS (CUET). Free courses on SWAYAM let you start today.', hi:'सॉफ़्टवेयर, ऐप, मशीन लर्निंग, डेटा एनालिटिक्स। रास्ते: B.Tech CSE / AI & DS (JEE) या BCA / B.Sc CS (CUET)। SWAYAM के मुफ़्त कोर्स से आज ही शुरुआत करें।'},
  elig:{en:'Class 12 (Maths preferred).', hi:'12वीं (गणित बेहतर)।'},
  exams:{en:'JEE Main, CUET-UG, state counselling', hi:'JEE Main, CUET-UG, राज्य काउंसलिंग'},
  path:{en:['Class 12 with Maths','JEE / CUET','B.Tech CSE / BCA / B.Sc','Developer, data analyst, AI engineer'], hi:['गणित सहित 12वीं','JEE / CUET','B.Tech CSE / BCA / B.Sc','डेवलपर, डेटा एनालिस्ट, AI इंजीनियर']},
  links:[['JEE Main','https://jeemain.nta.nic.in'],['CUET-UG','https://cuet.nta.nic.in'],['SWAYAM','https://swayam.gov.in']] },

{ id:'cyber', ico:'🛡️', lv:['12'], st:['pcm','commerce'], rs:'pcm', ri:'ICR', ap:['log','num'], cost:2, earn:4, reloc:1, tag:['emerging'],
  name:{en:'Cyber Security', hi:'साइबर सुरक्षा'},
  dur:{en:'3 – 4 years', hi:'3 – 4 वर्ष'},
  about:{en:'Protect people, banks and governments from online fraud and hacking. Study B.Tech CSE (Cyber Security) or B.Sc / BCA with specialisation, then certifications.', hi:'ऑनलाइन धोखाधड़ी व हैकिंग से लोगों, बैंकों और सरकारों की रक्षा। B.Tech CSE (साइबर सिक्योरिटी) या विशेषज्ञता सहित B.Sc/BCA, फिर प्रमाणपत्र।'},
  elig:{en:'Class 12 (Maths / Computer preferred).', hi:'12वीं (गणित / कंप्यूटर बेहतर)।'},
  exams:{en:'JEE Main, CUET-UG', hi:'JEE Main, CUET-UG'},
  path:{en:['Class 12','B.Tech / BCA / B.Sc (cyber)','Certifications & internships','Security analyst, ethical hacker, forensics'], hi:['12वीं','B.Tech / BCA / B.Sc (साइबर)','प्रमाणपत्र व इंटर्नशिप','सिक्योरिटी एनालिस्ट, एथिकल हैकर, फ़ोरेंसिक']},
  links:[['CERT-In','https://www.cert-in.org.in'],['CUET-UG','https://cuet.nta.nic.in']] },

{ id:'space', ico:'🛰️', lv:['12'], st:['pcm'], rs:'pcm', ri:'IRC', ap:['num','log','spa'], cost:2, earn:5, reloc:1, tag:['emerging'],
  name:{en:'Space & Aerospace', hi:'अंतरिक्ष व एयरोस्पेस'},
  dur:{en:'4 – 5 years', hi:'4 – 5 वर्ष'},
  about:{en:'Rockets, satellites, space-tech start-ups. Study aerospace engineering or physics; IIST Thiruvananthapuram offers ISRO-linked degrees through JEE Advanced.', hi:'रॉकेट, उपग्रह, स्पेस-टेक स्टार्ट-अप। एयरोस्पेस इंजीनियरिंग या भौतिकी पढ़ें; IIST तिरुवनंतपुरम JEE Advanced से ISRO-संबद्ध डिग्री देता है।'},
  elig:{en:'Class 12 PCM with strong marks.', hi:'12वीं PCM, अच्छे अंक।'},
  exams:{en:'JEE Main / Advanced', hi:'JEE Main / Advanced'},
  path:{en:['Class 12 PCM','JEE Advanced / Main','B.Tech Aerospace / IIST','ISRO, DRDO, private space-tech'], hi:['12वीं PCM','JEE Advanced / Main','B.Tech एयरोस्पेस / IIST','ISRO, DRDO, निजी स्पेस-टेक']},
  links:[['ISRO','https://www.isro.gov.in'],['IIST','https://www.iist.ac.in']] },

{ id:'architecture', ico:'📐', lv:['12'], st:['pcm'], rs:'pcm', ri:'AIR', ap:['spa','num'], cost:2, earn:5, reloc:1,
  name:{en:'Architecture (B.Arch)', hi:'आर्किटेक्चर (B.Arch)'},
  dur:{en:'5 years', hi:'5 वर्ष'},
  about:{en:'Design buildings and spaces — mixes art, maths and engineering. Admission through NATA or JEE Main Paper 2.', hi:'भवनों व स्थानों का डिज़ाइन — कला, गणित व इंजीनियरिंग का मेल। प्रवेश NATA या JEE Main पेपर 2 से।'},
  elig:{en:'Class 12 with Maths; drawing aptitude.', hi:'गणित सहित 12वीं; चित्रकला अभिरुचि।'},
  exams:{en:'NATA, JEE Main Paper 2', hi:'NATA, JEE Main पेपर 2'},
  path:{en:['Class 12 PCM','NATA / JEE Paper 2','B.Arch (5 yrs)','Registered architect / urban planner'], hi:['12वीं PCM','NATA / JEE पेपर 2','B.Arch (5 वर्ष)','पंजीकृत आर्किटेक्ट / शहरी योजनाकार']},
  links:[['NATA','https://www.nata.in'],['Council of Architecture','https://www.coa.gov.in']] },

{ id:'nda', ico:'🛩️', lv:['12'], st:['any'], rs:'pcm', ri:'RSE', ap:['num','log','spa'], cost:1, earn:3, reloc:1,
  name:{en:'Armed Forces Officer (NDA / CDS)', hi:'सेना अधिकारी (NDA / CDS)'},
  dur:{en:'3 yrs NDA + 1 yr academy', hi:'3 वर्ष NDA + 1 वर्ष अकादमी'},
  about:{en:'Become an officer via the National Defence Academy right after Class 12 — open to girls too. Training is fully paid and leads to a degree. CDS is the route after graduation.', hi:'12वीं के बाद राष्ट्रीय रक्षा अकादमी (NDA) से अधिकारी बनें — बेटियाँ भी पात्र। प्रशिक्षण पूर्णतः वेतन-सहित व डिग्री सहित। स्नातक के बाद CDS का रास्ता।'},
  elig:{en:'Class 12 (PCM for Navy / Air Force wings); age & fitness limits.', hi:'12वीं (नौसेना/वायुसेना हेतु PCM); आयु व फ़िटनेस सीमा।'},
  exams:{en:'UPSC NDA (April & September), SSB interview', hi:'UPSC NDA (अप्रैल व सितंबर), SSB साक्षात्कार'},
  path:{en:['Class 12','UPSC NDA written exam','SSB interview + medical','NDA → academy → commissioned officer'], hi:['12वीं','UPSC NDA लिखित परीक्षा','SSB साक्षात्कार + मेडिकल','NDA → अकादमी → कमीशन अधिकारी']},
  links:[['UPSC','https://upsc.gov.in'],['Indian Army','https://joinindianarmy.nic.in']] },

{ id:'science-research', ico:'🔬', lv:['12'], st:['pcm','pcb'], rs:'pcm', ri:'IRA', ap:['log','num'], cost:2, earn:6, reloc:1,
  name:{en:'Pure Science & Research', hi:'शुद्ध विज्ञान व अनुसंधान'},
  dur:{en:'3 – 5 years (+ PhD)', hi:'3 – 5 वर्ष (+ PhD)'},
  about:{en:'B.Sc / BS in Physics, Chemistry, Maths, Biology. IISER, IISc and central universities offer research-oriented programmes; INSPIRE-SHE gives ₹80,000 a year to top students.', hi:'भौतिकी, रसायन, गणित, जीवविज्ञान में B.Sc / BS। IISER, IISc व केंद्रीय विश्वविद्यालय शोध-उन्मुख कार्यक्रम देते हैं; INSPIRE-SHE शीर्ष विद्यार्थियों को ₹80,000 वार्षिक देती है।'},
  elig:{en:'Class 12 Science.', hi:'12वीं विज्ञान।'},
  exams:{en:'IISER Aptitude Test, NEST, CUET-UG', hi:'IISER अभिक्षमता परीक्षा, NEST, CUET-UG'},
  path:{en:['Class 12 Science','IISER IAT / NEST / CUET','B.Sc / BS / Integrated MSc','PhD → scientist / professor'], hi:['12वीं विज्ञान','IISER IAT / NEST / CUET','B.Sc / BS / इंटीग्रेटेड MSc','PhD → वैज्ञानिक / प्रोफ़ेसर']},
  links:[['INSPIRE-SHE','https://online-inspire.gov.in'],['IISER Admissions','https://www.iiseradmission.in'],['NEST','https://www.nestexam.in']] },

/* ------------------------- AFTER CLASS 12 • SCIENCE (PCB) ------------------------- */
{ id:'medicine', ico:'👩‍⚕️', lv:['12'], st:['pcb'], ri:'ISR', ap:['verb','log'], cost:3, earn:6.5, reloc:1,
  name:{en:'Doctor (MBBS / BDS / AYUSH)', hi:'डॉक्टर (MBBS / BDS / आयुष)'},
  dur:{en:'5.5 years (MBBS) + internship', hi:'5.5 वर्ष (MBBS) + इंटर्नशिप'},
  about:{en:'MBBS, BDS (dental), BAMS / BHMS / BUMS (AYUSH), veterinary. All through NEET-UG. Government medical colleges are low-fee; private colleges are expensive.', hi:'MBBS, BDS (दंत), BAMS/BHMS/BUMS (आयुष), पशु-चिकित्सा। सभी NEET-UG से। सरकारी मेडिकल कॉलेजों की फ़ीस कम; निजी कॉलेज महँगे।'},
  elig:{en:'Class 12 with Physics, Chemistry, Biology.', hi:'12वीं भौतिकी, रसायन, जीवविज्ञान सहित।'},
  exams:{en:'NEET-UG, MCC / state counselling (DMER)', hi:'NEET-UG, MCC / राज्य काउंसलिंग (DMER)'},
  path:{en:['Class 12 PCB','NEET-UG','MCC / DMER counselling','MBBS → internship → PG (NEET-PG)'], hi:['12वीं PCB','NEET-UG','MCC / DMER काउंसलिंग','MBBS → इंटर्नशिप → PG (NEET-PG)']},
  links:[['NEET-UG','https://neet.nta.nic.in'],['MCC','https://mcc.nic.in'],['NMC','https://www.nmc.org.in']] },

{ id:'nursing', ico:'🧑‍⚕️', lv:['12'], st:['pcb'], ri:'SIR', ap:['verb','log'], cost:2, earn:4, reloc:0,
  name:{en:'Nursing (B.Sc Nursing / GNM)', hi:'नर्सिंग (B.Sc नर्सिंग / GNM)'},
  dur:{en:'3 – 4 years', hi:'3 – 4 वर्ष'},
  about:{en:'Care for patients in hospitals, community health and abroad — strong, steady demand in India and overseas.', hi:'अस्पताल, सामुदायिक स्वास्थ्य व विदेश में रोगियों की देखभाल — देश-विदेश में मज़बूत, स्थिर माँग।'},
  elig:{en:'Class 12 PCB.', hi:'12वीं PCB।'},
  exams:{en:'State nursing counselling / entrance', hi:'राज्य नर्सिंग काउंसलिंग / प्रवेश परीक्षा'},
  path:{en:['Class 12 PCB','State nursing entrance','B.Sc Nursing / GNM','Staff nurse, nursing officer, M.Sc'], hi:['12वीं PCB','राज्य नर्सिंग प्रवेश','B.Sc नर्सिंग / GNM','स्टाफ़ नर्स, नर्सिंग ऑफ़िसर, M.Sc']},
  links:[['Indian Nursing Council','https://www.indiannursingcouncil.org'],['DMER Haryana','https://dmer.haryana.gov.in']] },

{ id:'pharma', ico:'💊', lv:['12'], st:['pcb','pcm'], rs:'pcb', ri:'IRC', ap:['log','verb'], cost:2, earn:4, reloc:0,
  name:{en:'Pharmacy & Allied Health', hi:'फ़ार्मेसी व अलाइड हेल्थ'},
  dur:{en:'3 – 4 years', hi:'3 – 4 वर्ष'},
  about:{en:'B.Pharm, Physiotherapy (BPT), Medical Lab Technology (BMLT), Optometry, Radiology. Hospitals, labs and pharma companies hire in large numbers.', hi:'B.Pharm, फ़िज़ियोथेरेपी (BPT), मेडिकल लैब टेक्नोलॉजी (BMLT), ऑप्टोमेट्री, रेडियोलॉजी। अस्पताल, लैब व दवा कंपनियाँ बड़ी संख्या में भर्ती करती हैं।'},
  elig:{en:'Class 12 PCB (or PCM for B.Pharm).', hi:'12वीं PCB (B.Pharm हेतु PCM भी)।'},
  exams:{en:'State counselling, CUET-UG', hi:'राज्य काउंसलिंग, CUET-UG'},
  path:{en:['Class 12 PCB / PCM','State / CUET admission','B.Pharm / BPT / BMLT','Pharmacist, therapist, lab scientist'], hi:['12वीं PCB / PCM','राज्य / CUET प्रवेश','B.Pharm / BPT / BMLT','फ़ार्मासिस्ट, थेरेपिस्ट, लैब वैज्ञानिक']},
  links:[['Pharmacy Council of India','https://www.pci.nic.in']] },

{ id:'agri-dairy', ico:'🌾', lv:['12'], st:['pcb','pcm'], rs:'pcb', ri:'RIE', ap:['log','verb'], cost:1, earn:4, reloc:0,
  name:{en:'Agriculture, Dairy & Horticulture', hi:'कृषि, डेयरी व बागवानी'},
  dur:{en:'4 years', hi:'4 वर्ष'},
  about:{en:'B.Sc Agriculture, Horticulture, Dairy Technology, Food Technology. NDRI Karnal and CCS HAU Hisar are national-level institutions right in Haryana. Opportunities in agri-business, research and government posts.', hi:'B.Sc कृषि, बागवानी, डेयरी तकनीक, खाद्य तकनीक। NDRI करनाल व CCS HAU हिसार हरियाणा में ही राष्ट्रीय स्तर के संस्थान। एग्री-बिज़नेस, शोध व सरकारी पदों में अवसर।'},
  elig:{en:'Class 12 PCB / PCM (some courses: Agriculture stream).', hi:'12वीं PCB / PCM (कुछ कोर्स: कृषि स्ट्रीम)।'},
  exams:{en:'CUET-UG (ICAR UG admissions), institute tests', hi:'CUET-UG (ICAR UG प्रवेश), संस्थान परीक्षाएँ'},
  path:{en:['Class 12 PCB / PCM','CUET-UG / ICAR counselling','B.Sc Agri / B.Tech Dairy','Agri officer, scientist, agri-business'], hi:['12वीं PCB / PCM','CUET-UG / ICAR काउंसलिंग','B.Sc कृषि / B.Tech डेयरी','कृषि अधिकारी, वैज्ञानिक, एग्री-बिज़नेस']},
  links:[['ICAR','https://icar.org.in'],['NDRI Karnal','https://ndri.res.in'],['CCS HAU','https://www.hau.ac.in']] },

/* ------------------------- AFTER CLASS 12 • COMMERCE ------------------------- */
{ id:'ca-cs', ico:'📊', lv:['12'], st:['commerce'], ri:'CEI', ap:['num','log'], cost:2, earn:4.5, reloc:0,
  name:{en:'CA, CS & CMA', hi:'CA, CS व CMA'},
  dur:{en:'4 – 5 years (self-paced)', hi:'4 – 5 वर्ष (स्व-गति)'},
  about:{en:'Chartered Accountant, Company Secretary, Cost & Management Accountant — professional courses you can pursue while doing B.Com. Self-study with low fees makes them accessible.', hi:'चार्टर्ड अकाउंटेंट, कंपनी सेक्रेटरी, कॉस्ट अकाउंटेंट — B.Com के साथ किए जा सकने वाले प्रोफ़ेशनल कोर्स। कम फ़ीस व स्व-अध्ययन से सुलभ।'},
  elig:{en:'Class 12 (any stream can register; Commerce helps).', hi:'12वीं (किसी भी स्ट्रीम से पंजीकरण; कॉमर्स सहायक)।'},
  exams:{en:'CA Foundation, CSEET, CMA Foundation', hi:'CA फ़ाउंडेशन, CSEET, CMA फ़ाउंडेशन'},
  path:{en:['Class 12','Register Foundation','Intermediate + articleship','Final → CA / CS / CMA'], hi:['12वीं','फ़ाउंडेशन पंजीकरण','इंटरमीडिएट + आर्टिकलशिप','फ़ाइनल → CA / CS / CMA']},
  links:[['ICAI','https://www.icai.org'],['ICSI','https://www.icsi.edu'],['ICMAI','https://icmai.in']] },

{ id:'commerce-fin', ico:'🏦', lv:['12'], st:['commerce','arts'], rs:'commerce', ri:'CEI', ap:['num','verb'], cost:1, earn:3, reloc:0,
  name:{en:'B.Com · Banking · Finance · Fintech', hi:'B.Com · बैंकिंग · फ़ाइनेंस · फ़िनटेक'},
  dur:{en:'3 years', hi:'3 वर्ष'},
  about:{en:'B.Com opens banking, insurance, stock market, taxation, accounting and fintech. Add skills like Excel, Tally and data analysis.', hi:'B.Com से बैंकिंग, बीमा, शेयर-बाज़ार, कराधान, अकाउंटिंग व फ़िनटेक के रास्ते। साथ में Excel, Tally व डेटा विश्लेषण सीखें।'},
  elig:{en:'Class 12 (Commerce preferred).', hi:'12वीं (कॉमर्स बेहतर)।'},
  exams:{en:'CUET-UG / university merit; IBPS & SBI exams later', hi:'CUET-UG / विश्वविद्यालय मेरिट; बाद में IBPS व SBI परीक्षाएँ'},
  path:{en:['Class 12','B.Com (CUET / merit)','Skills: Excel, Tally, GST','Bank exam, accountant, analyst'], hi:['12वीं','B.Com (CUET / मेरिट)','कौशल: Excel, Tally, GST','बैंक परीक्षा, अकाउंटेंट, एनालिस्ट']},
  links:[['CUET-UG','https://cuet.nta.nic.in'],['IBPS','https://www.ibps.in']] },

{ id:'management', ico:'📈', lv:['12'], st:['commerce','arts','pcm'], rs:'commerce', ri:'ESC', ap:['verb','num'], cost:2, earn:5, reloc:1,
  name:{en:'Management (BBA / IPM → MBA)', hi:'मैनेजमेंट (BBA / IPM → MBA)'},
  dur:{en:'3 – 5 years', hi:'3 – 5 वर्ष'},
  about:{en:'Lead teams and businesses. BBA / BMS, or a 5-year Integrated Programme in Management (IPM) at IIMs such as IIM Rohtak through IPMAT.', hi:'टीम व कारोबार का नेतृत्व। BBA / BMS, या IIM रोहतक जैसे IIM में IPMAT से 5-वर्षीय इंटीग्रेटेड प्रोग्राम (IPM)।'},
  elig:{en:'Class 12, any stream.', hi:'12वीं, कोई भी स्ट्रीम।'},
  exams:{en:'IPMAT, CUET-UG, CAT (later)', hi:'IPMAT, CUET-UG, CAT (बाद में)'},
  path:{en:['Class 12','IPMAT / CUET','BBA / IPM','MBA / management trainee'], hi:['12वीं','IPMAT / CUET','BBA / IPM','MBA / मैनेजमेंट ट्रेनी']},
  links:[['IIM Rohtak','https://www.iimrohtak.ac.in'],['CUET-UG','https://cuet.nta.nic.in']] },

{ id:'hotel', ico:'🍽️', lv:['12'], st:['any'], rs:'commerce', ri:'ESR', ap:['verb'], cost:2, earn:3, reloc:1,
  name:{en:'Hotel Management & Hospitality', hi:'होटल मैनेजमेंट व आतिथ्य'},
  dur:{en:'3 – 4 years', hi:'3 – 4 वर्ष'},
  about:{en:'Hotels, airlines, cruise, catering, event management. Admission to B.Sc Hospitality at IHMs through NCHM JEE.', hi:'होटल, एयरलाइन, क्रूज़, केटरिंग, इवेंट मैनेजमेंट। IHM में B.Sc हॉस्पिटैलिटी हेतु NCHM JEE से प्रवेश।'},
  elig:{en:'Class 12, any stream.', hi:'12वीं, कोई भी स्ट्रीम।'},
  exams:{en:'NCHM JEE', hi:'NCHM JEE'},
  path:{en:['Class 12','NCHM JEE','B.Sc Hospitality (IHM)','Hotel, airline, catering, own restaurant'], hi:['12वीं','NCHM JEE','B.Sc हॉस्पिटैलिटी (IHM)','होटल, एयरलाइन, केटरिंग, अपना रेस्तरां']},
  links:[['NCHM JEE','https://nchmjee.nta.nic.in'],['NCHM','https://nchm.nic.in']] },

/* ------------------------- AFTER CLASS 12 • ARTS / HUMANITIES (and open to all) ------------------------- */
{ id:'civil-services', ico:'🏛️', lv:['12'], st:['any'], rs:'arts', ri:'SEI', ap:['verb','log'], cost:1, earn:5, reloc:1,
  name:{en:'Civil Services (UPSC / HCS)', hi:'सिविल सेवा (UPSC / HCS)'},
  dur:{en:'Graduation + 2–3 yrs preparation', hi:'स्नातक + 2–3 वर्ष तैयारी'},
  about:{en:'IAS, IPS, IFS and Haryana Civil Service (HCS). Any graduate can sit the exam; an Arts foundation (History, Polity, Geography, Economics) is a strong start.', hi:'IAS, IPS, IFS व हरियाणा सिविल सेवा (HCS)। कोई भी स्नातक परीक्षा दे सकता है; कला (इतिहास, राजनीति, भूगोल, अर्थशास्त्र) की मज़बूत नींव अच्छी शुरुआत।'},
  elig:{en:'Any graduate; age limits apply.', hi:'कोई भी स्नातक; आयु-सीमा लागू।'},
  exams:{en:'UPSC CSE, HPSC HCS (Prelims, Mains, Interview)', hi:'UPSC CSE, HPSC HCS (प्रारंभिक, मुख्य, साक्षात्कार)'},
  path:{en:['Class 12','Graduation (any subject)','Prelims → Mains → Interview','IAS / IPS / HCS'], hi:['12वीं','स्नातक (कोई भी विषय)','प्रारंभिक → मुख्य → साक्षात्कार','IAS / IPS / HCS']},
  links:[['UPSC','https://upsc.gov.in'],['HPSC','https://hpsc.gov.in']] },

{ id:'law', ico:'⚖️', lv:['12'], st:['any'], rs:'arts', ri:'EIS', ap:['verb','log'], cost:2, earn:5, reloc:1,
  name:{en:'Law (BA LLB / CLAT)', hi:'विधि (BA LLB / CLAT)'},
  dur:{en:'5 years', hi:'5 वर्ष'},
  about:{en:'Advocate, judge, legal adviser, corporate lawyer. 5-year integrated law degrees at NLUs through CLAT, and at many universities.', hi:'अधिवक्ता, न्यायाधीश, कानूनी सलाहकार, कॉर्पोरेट वकील। NLU में CLAT से और कई विश्वविद्यालयों में 5-वर्षीय इंटीग्रेटेड लॉ डिग्री।'},
  elig:{en:'Class 12, any stream.', hi:'12वीं, कोई भी स्ट्रीम।'},
  exams:{en:'CLAT, AILET, university entrances', hi:'CLAT, AILET, विश्वविद्यालय प्रवेश परीक्षाएँ'},
  path:{en:['Class 12','CLAT','BA LLB (5 yrs)','Bar Council → advocate / judiciary / corporate'], hi:['12वीं','CLAT','BA LLB (5 वर्ष)','बार काउंसिल → अधिवक्ता / न्यायपालिका / कॉर्पोरेट']},
  links:[['CLAT (Consortium of NLUs)','https://consortiumofnlus.ac.in'],['Bar Council of India','https://www.barcouncilofindia.org']] },

{ id:'teaching', ico:'👩‍🏫', lv:['12'], st:['any'], rs:'arts', ri:'SAC', ap:['verb'], cost:1, earn:4, reloc:0,
  name:{en:'Teaching & Education', hi:'शिक्षण व शिक्षा'},
  dur:{en:'4 years (ITEP) or Graduation + B.Ed', hi:'4 वर्ष (ITEP) या स्नातक + B.Ed'},
  about:{en:'School teacher, lecturer, trainer. Study ITEP / B.Ed, then qualify HTET / CTET for government schools.', hi:'स्कूल शिक्षक, लेक्चरर, प्रशिक्षक। ITEP / B.Ed करें, फिर सरकारी स्कूलों हेतु HTET / CTET उत्तीर्ण करें।'},
  elig:{en:'Class 12; for B.Ed – graduation.', hi:'12वीं; B.Ed हेतु स्नातक।'},
  exams:{en:'NCET (ITEP), B.Ed entrance, HTET, CTET', hi:'NCET (ITEP), B.Ed प्रवेश, HTET, CTET'},
  path:{en:['Class 12','ITEP / graduation + B.Ed','HTET / CTET','Government or private teacher'], hi:['12वीं','ITEP / स्नातक + B.Ed','HTET / CTET','सरकारी या निजी शिक्षक']},
  links:[['BSEH (HTET)','https://bseh.org.in'],['CTET','https://ctet.nic.in'],['NCTE','https://ncte.gov.in']] },

{ id:'media', ico:'🎙️', lv:['12'], st:['any'], rs:'arts', ri:'AES', ap:['verb'], cost:2, earn:3, reloc:1,
  name:{en:'Journalism & Mass Communication', hi:'पत्रकारिता व जनसंचार'},
  dur:{en:'3 years', hi:'3 वर्ष'},
  about:{en:'TV, print, digital media, radio, PR, advertising and content writing. IIMC and universities offer well-regarded programmes.', hi:'टीवी, प्रिंट, डिजिटल मीडिया, रेडियो, PR, विज्ञापन व कंटेंट राइटिंग। IIMC व विश्वविद्यालय अच्छे कार्यक्रम चलाते हैं।'},
  elig:{en:'Class 12, any stream; good language skills.', hi:'12वीं, कोई भी स्ट्रीम; अच्छी भाषा-कौशल।'},
  exams:{en:'CUET-UG, IIMC entrance, university tests', hi:'CUET-UG, IIMC प्रवेश, विश्वविद्यालय परीक्षाएँ'},
  path:{en:['Class 12','BA / BJMC','Internships & portfolio','Reporter, editor, producer, PR'], hi:['12वीं','BA / BJMC','इंटर्नशिप व पोर्टफ़ोलियो','रिपोर्टर, संपादक, प्रोड्यूसर, PR']},
  links:[['IIMC','https://iimc.gov.in'],['CUET-UG','https://cuet.nta.nic.in']] },

{ id:'psych-social', ico:'🧠', lv:['12'], st:['arts','any'], rs:'arts', ri:'SIA', ap:['verb','log'], cost:1, earn:5, reloc:0,
  name:{en:'Psychology & Social Work', hi:'मनोविज्ञान व समाज कार्य'},
  dur:{en:'3 + 2 years', hi:'3 + 2 वर्ष'},
  about:{en:'Counsellor, clinical psychologist, school psychologist, social worker, NGO and policy work. Grows steadily with rising focus on mental health.', hi:'काउंसलर, क्लिनिकल मनोवैज्ञानिक, स्कूल मनोवैज्ञानिक, सामाजिक कार्यकर्ता, NGO व नीति-कार्य। मानसिक स्वास्थ्य पर बढ़ते ध्यान से निरंतर विकास।'},
  elig:{en:'Class 12, any stream.', hi:'12वीं, कोई भी स्ट्रीम।'},
  exams:{en:'CUET-UG, TISS entrance (later)', hi:'CUET-UG, TISS प्रवेश (बाद में)'},
  path:{en:['Class 12','BA Psychology / BSW','MA / MSW / M.Sc','Counsellor, therapist, social worker'], hi:['12वीं','BA मनोविज्ञान / BSW','MA / MSW / M.Sc','काउंसलर, थेरेपिस्ट, सामाजिक कार्यकर्ता']},
  links:[['TISS','https://tiss.edu'],['Rehabilitation Council','https://rehabcouncil.nic.in']] },

{ id:'design-arts', ico:'🎨', lv:['12'], st:['any'], rs:'arts', ri:'ARE', ap:['spa','verb'], cost:2, earn:4, reloc:1,
  name:{en:'Design, Fine Arts & Performing Arts', hi:'डिज़ाइन, ललित कला व प्रदर्शन कला'},
  dur:{en:'3 – 4 years', hi:'3 – 4 वर्ष'},
  about:{en:'Product, fashion, graphic, UX and communication design; fine arts; music, dance and theatre. NID, IIT design programmes (UCEED), NIFT.', hi:'प्रोडक्ट, फ़ैशन, ग्राफ़िक, UX व कम्युनिकेशन डिज़ाइन; ललित कला; संगीत, नृत्य व रंगमंच। NID, IIT डिज़ाइन (UCEED), NIFT।'},
  elig:{en:'Class 12, any stream; drawing / creativity.', hi:'12वीं, कोई भी स्ट्रीम; चित्रकला / रचनात्मकता।'},
  exams:{en:'NID DAT, UCEED, NIFT entrance', hi:'NID DAT, UCEED, NIFT प्रवेश परीक्षा'},
  path:{en:['Class 12','NID DAT / UCEED / NIFT','B.Des / BFA (4 yrs)','Designer, artist, studio or freelance'], hi:['12वीं','NID DAT / UCEED / NIFT','B.Des / BFA (4 वर्ष)','डिज़ाइनर, कलाकार, स्टूडियो या फ़्रीलांस']},
  links:[['NID','https://nid.edu'],['UCEED','https://uceed.iitb.ac.in'],['NIFT','https://www.nift.ac.in']] },

{ id:'police', ico:'👮', lv:['12'], st:['any'], ri:'RSE', ap:['spa','log'], cost:1, earn:1, reloc:0,
  name:{en:'Police & Paramilitary', hi:'पुलिस व अर्धसैनिक बल'},
  dur:{en:'Selection + training', hi:'चयन + प्रशिक्षण'},
  about:{en:'Haryana Police constable / sub-inspector through HSSC, and CAPF / Delhi Police through SSC. Needs fitness and a clean record.', hi:'हरियाणा पुलिस कांस्टेबल/सब-इंस्पेक्टर HSSC के ज़रिए, तथा CAPF / दिल्ली पुलिस SSC के ज़रिए। फ़िटनेस व स्वच्छ रिकॉर्ड आवश्यक।'},
  elig:{en:'Class 12 (constable) / graduation (SI); physical standards.', hi:'12वीं (कांस्टेबल) / स्नातक (SI); शारीरिक मानक।'},
  exams:{en:'HSSC / SSC written test + physical (PST / PET)', hi:'HSSC / SSC लिखित + शारीरिक (PST / PET)'},
  path:{en:['Class 12','Written exam','Physical & medical','Training → posting'], hi:['12वीं','लिखित परीक्षा','शारीरिक व मेडिकल','प्रशिक्षण → नियुक्ति']},
  links:[['HSSC','https://hssc.gov.in'],['SSC','https://ssc.gov.in'],['Haryana Police','https://haryanapolice.gov.in']] }
];


/* Reference data section 03. */

/* =====================================================================
   CAREER TREE DATA
   A node is   { id, ico, c:'colour-class', name:{en,hi}, note:{en,hi}, kids:[ ... ] }
   A string inside kids (e.g. 'engineering') is a CAREER id from careers.js → clickable leaf.
   Every node with an id has its own detail page  #/branch/<id>  (text lives in branches.js).

   The same stream (e.g. Science-PCM) is used in BOTH trees, so it is written once as a
   variable (S.pcm) and re-used — change it here and both trees follow.
   A career can sit under several branches — just write its id in each kids:[] list.
   ===================================================================== */
window.TREE = {
    "10": {
      "name": {
        "en": "Class 10 passed",
        "hi": "कक्षा 10वीं उत्तीर्ण"
      },
      "kids": [
        {
          "id": "plus2",
          "name": {
            "en": "10+2 — continue school",
            "hi": "10+2 — स्कूल में पढ़ाई जारी"
          },
          "note": {
            "en": "Longest road, widest door: Science, Commerce, Arts or Vocational.",
            "hi": "सबसे लचीला मार्ग: विज्ञान, वाणिज्य, कला या व्यावसायिक।"
          },
          "ico": "🎓",
          "c": "c-blue",
          "kids": [
            {
              "id": "pcm",
              "name": {
                "en": "Science — PCM",
                "hi": "विज्ञान — PCM"
              },
              "note": {
                "en": "Physics + Chemistry + Maths",
                "hi": "भौतिकी + रसायन + गणित"
              },
              "ico": "🧪",
              "c": "c-blue",
              "kids": [
                {
                  "id": "g-eng",
                  "name": {
                    "en": "Engineering & technology",
                    "hi": "इंजीनियरिंग व तकनीक"
                  },
                  "note": null,
                  "ico": "⚙️",
                  "c": "",
                  "kids": [
                    "engineering",
                    "cs-ai",
                    "cyber",
                    "space",
                    "ev-green",
                    "drone"
                  ]
                },
                {
                  "id": "g-design",
                  "name": {
                    "en": "Design & planning",
                    "hi": "डिज़ाइन व योजना"
                  },
                  "note": null,
                  "ico": "📐",
                  "c": "",
                  "kids": [
                    "architecture"
                  ]
                },
                {
                  "id": "g-pure",
                  "name": {
                    "en": "Pure science & research",
                    "hi": "शुद्ध विज्ञान व अनुसंधान"
                  },
                  "note": null,
                  "ico": "🔬",
                  "c": "",
                  "kids": [
                    "science-research",
                    "space"
                  ]
                },
                {
                  "id": "g-def",
                  "name": {
                    "en": "Defence & armed forces",
                    "hi": "रक्षा व सशस्त्र सेनाएँ"
                  },
                  "note": null,
                  "ico": "🎖️",
                  "c": "",
                  "kids": [
                    "nda",
                    "agniveer"
                  ]
                }
              ]
            },
            {
              "id": "pcb",
              "name": {
                "en": "Science — PCB",
                "hi": "विज्ञान — PCB"
              },
              "note": {
                "en": "Physics + Chemistry + Biology",
                "hi": "भौतिकी + रसायन + जीवविज्ञान"
              },
              "ico": "🧬",
              "c": "c-teal",
              "kids": [
                {
                  "id": "g-health",
                  "name": {
                    "en": "Health & medicine",
                    "hi": "स्वास्थ्य व चिकित्सा"
                  },
                  "note": null,
                  "ico": "🏥",
                  "c": "",
                  "kids": [
                    "medicine",
                    "nursing",
                    "pharma",
                    "paramedical"
                  ]
                },
                {
                  "id": "g-agri",
                  "name": {
                    "en": "Agriculture & life science",
                    "hi": "कृषि व जीव-विज्ञान"
                  },
                  "note": null,
                  "ico": "🌾",
                  "c": "",
                  "kids": [
                    "agri-dairy",
                    "science-research",
                    "pharma"
                  ]
                },
                {
                  "id": "g-pure",
                  "name": {
                    "en": "Pure science & research",
                    "hi": "शुद्ध विज्ञान व अनुसंधान"
                  },
                  "note": null,
                  "ico": "🔬",
                  "c": "",
                  "kids": [
                    "science-research",
                    "space"
                  ]
                }
              ]
            },
            {
              "id": "com",
              "name": {
                "en": "Commerce",
                "hi": "वाणिज्य"
              },
              "note": {
                "en": "Accounts, business, economics",
                "hi": "लेखा, व्यवसाय, अर्थशास्त्र"
              },
              "ico": "📒",
              "c": "c-amber",
              "kids": [
                {
                  "id": "g-fin",
                  "name": {
                    "en": "Finance & accounting",
                    "hi": "फ़ाइनेंस व अकाउंटिंग"
                  },
                  "note": null,
                  "ico": "🏦",
                  "c": "",
                  "kids": [
                    "ca-cs",
                    "commerce-fin"
                  ]
                },
                {
                  "id": "g-biz",
                  "name": {
                    "en": "Business & management",
                    "hi": "व्यवसाय व प्रबंधन"
                  },
                  "note": null,
                  "ico": "📈",
                  "c": "",
                  "kids": [
                    "management",
                    "entrepreneur",
                    "hotel"
                  ]
                },
                {
                  "id": "g-tech",
                  "name": {
                    "en": "Tech with Commerce",
                    "hi": "कॉमर्स के साथ तकनीक"
                  },
                  "note": null,
                  "ico": "💻",
                  "c": "",
                  "kids": [
                    "cs-ai",
                    "cyber"
                  ]
                }
              ]
            },
            {
              "id": "arts",
              "name": {
                "en": "Arts / Humanities",
                "hi": "कला / मानविकी"
              },
              "note": {
                "en": "History, Polity, Geography, Psychology…",
                "hi": "इतिहास, राजनीति, भूगोल, मनोविज्ञान…"
              },
              "ico": "📚",
              "c": "c-magenta",
              "kids": [
                {
                  "id": "g-svc",
                  "name": {
                    "en": "Services, law & police",
                    "hi": "सेवाएँ, विधि व पुलिस"
                  },
                  "note": null,
                  "ico": "🏛️",
                  "c": "",
                  "kids": [
                    "civil-services",
                    "law",
                    "police",
                    "govjobs"
                  ]
                },
                {
                  "id": "g-media",
                  "name": {
                    "en": "Media, people & society",
                    "hi": "मीडिया, लोग व समाज"
                  },
                  "note": null,
                  "ico": "🎙️",
                  "c": "",
                  "kids": [
                    "media",
                    "psych-social",
                    "teaching"
                  ]
                },
                {
                  "id": "g-creative",
                  "name": {
                    "en": "Creative & sports",
                    "hi": "रचनात्मक व खेल"
                  },
                  "note": null,
                  "ico": "🎨",
                  "c": "",
                  "kids": [
                    "design-arts",
                    "avgc",
                    "sports",
                    "media"
                  ]
                }
              ]
            },
            {
              "id": "voc",
              "name": {
                "en": "Vocational stream",
                "hi": "व्यावसायिक स्ट्रीम"
              },
              "note": {
                "en": "Skill subjects with school (where offered)",
                "hi": "स्कूल के साथ कौशल विषय (जहाँ उपलब्ध)"
              },
              "ico": "🧰",
              "c": "c-orange",
              "kids": [
                {
                  "id": "g-skill",
                  "name": {
                    "en": "Skills & self-employment",
                    "hi": "कौशल व स्वरोज़गार"
                  },
                  "note": null,
                  "ico": "🛠️",
                  "c": "",
                  "kids": [
                    "shortterm",
                    "drone",
                    "ev-green",
                    "hotel",
                    "entrepreneur"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "poly",
          "name": {
            "en": "Polytechnic Diploma",
            "hi": "पॉलिटेक्निक डिप्लोमा"
          },
          "note": {
            "en": "3-year diploma; lateral entry to B.Tech in 2nd year.",
            "hi": "3 वर्ष का डिप्लोमा; B.Tech में दूसरे वर्ष में सीधा प्रवेश।"
          },
          "ico": "🏭",
          "c": "c-orange",
          "kids": [
            "polytechnic",
            "ev-green",
            "drone"
          ]
        },
        {
          "id": "iti",
          "name": {
            "en": "ITI Trades",
            "hi": "ITI ट्रेड"
          },
          "note": {
            "en": "Skills for work: 6 months to 2 years.",
            "hi": "हुनर से रोज़गार: 6 माह से 2 वर्ष।"
          },
          "ico": "🔧",
          "c": "c-teal",
          "kids": [
            "iti",
            "ev-green",
            "drone"
          ]
        },
        {
          "id": "para",
          "name": {
            "en": "Paramedical",
            "hi": "पैरामेडिकल"
          },
          "note": {
            "en": "Rising demand in hospitals.",
            "hi": "अस्पतालों में बढ़ती माँग।"
          },
          "ico": "🩺",
          "c": "c-green",
          "kids": [
            "paramedical"
          ]
        },
        {
          "id": "short",
          "name": {
            "en": "Short-term courses",
            "hi": "शॉर्ट-टर्म कोर्स"
          },
          "note": {
            "en": "Less time, direct work.",
            "hi": "कम समय, सीधा काम।"
          },
          "ico": "🛠️",
          "c": "c-amber",
          "kids": [
            "shortterm",
            "avgc",
            "entrepreneur",
            "sports",
            "hotel"
          ]
        },
        {
          "id": "jobs",
          "name": {
            "en": "Forces & government jobs",
            "hi": "सेना व सरकारी नौकरी"
          },
          "note": {
            "en": "Prepare alongside studies.",
            "hi": "पढ़ाई के साथ तैयारी।"
          },
          "ico": "🎖️",
          "c": "c-magenta",
          "kids": [
            {
              "id": "g-def",
              "name": {
                "en": "Defence & armed forces",
                "hi": "रक्षा व सशस्त्र सेनाएँ"
              },
              "note": null,
              "ico": "🎖️",
              "c": "",
              "kids": [
                "nda",
                "agniveer"
              ]
            },
            {
              "id": "g-jobs",
              "name": {
                "en": "Government jobs",
                "hi": "सरकारी नौकरियाँ"
              },
              "note": null,
              "ico": "📋",
              "c": "",
              "kids": [
                "govjobs",
                "police",
                "agniveer"
              ]
            }
          ]
        }
      ]
    },
    "12": {
      "name": {
        "en": "Class 12 passed",
        "hi": "कक्षा 12वीं उत्तीर्ण"
      },
      "kids": [
        {
          "id": "pcm",
          "name": {
            "en": "Science — PCM",
            "hi": "विज्ञान — PCM"
          },
          "note": {
            "en": "Physics + Chemistry + Maths",
            "hi": "भौतिकी + रसायन + गणित"
          },
          "ico": "🧪",
          "c": "c-blue",
          "kids": [
            {
              "id": "g-eng",
              "name": {
                "en": "Engineering & technology",
                "hi": "इंजीनियरिंग व तकनीक"
              },
              "note": null,
              "ico": "⚙️",
              "c": "",
              "kids": [
                "engineering",
                "cs-ai",
                "cyber",
                "space",
                "ev-green",
                "drone"
              ]
            },
            {
              "id": "g-design",
              "name": {
                "en": "Design & planning",
                "hi": "डिज़ाइन व योजना"
              },
              "note": null,
              "ico": "📐",
              "c": "",
              "kids": [
                "architecture"
              ]
            },
            {
              "id": "g-pure",
              "name": {
                "en": "Pure science & research",
                "hi": "शुद्ध विज्ञान व अनुसंधान"
              },
              "note": null,
              "ico": "🔬",
              "c": "",
              "kids": [
                "science-research",
                "space"
              ]
            },
            {
              "id": "g-def",
              "name": {
                "en": "Defence & armed forces",
                "hi": "रक्षा व सशस्त्र सेनाएँ"
              },
              "note": null,
              "ico": "🎖️",
              "c": "",
              "kids": [
                "nda",
                "agniveer"
              ]
            }
          ]
        },
        {
          "id": "pcb",
          "name": {
            "en": "Science — PCB",
            "hi": "विज्ञान — PCB"
          },
          "note": {
            "en": "Physics + Chemistry + Biology",
            "hi": "भौतिकी + रसायन + जीवविज्ञान"
          },
          "ico": "🧬",
          "c": "c-teal",
          "kids": [
            {
              "id": "g-health",
              "name": {
                "en": "Health & medicine",
                "hi": "स्वास्थ्य व चिकित्सा"
              },
              "note": null,
              "ico": "🏥",
              "c": "",
              "kids": [
                "medicine",
                "nursing",
                "pharma",
                "paramedical"
              ]
            },
            {
              "id": "g-agri",
              "name": {
                "en": "Agriculture & life science",
                "hi": "कृषि व जीव-विज्ञान"
              },
              "note": null,
              "ico": "🌾",
              "c": "",
              "kids": [
                "agri-dairy",
                "science-research",
                "pharma"
              ]
            },
            {
              "id": "g-pure",
              "name": {
                "en": "Pure science & research",
                "hi": "शुद्ध विज्ञान व अनुसंधान"
              },
              "note": null,
              "ico": "🔬",
              "c": "",
              "kids": [
                "science-research",
                "space"
              ]
            }
          ]
        },
        {
          "id": "com",
          "name": {
            "en": "Commerce",
            "hi": "वाणिज्य"
          },
          "note": {
            "en": "Accounts, business, economics",
            "hi": "लेखा, व्यवसाय, अर्थशास्त्र"
          },
          "ico": "📒",
          "c": "c-amber",
          "kids": [
            {
              "id": "g-fin",
              "name": {
                "en": "Finance & accounting",
                "hi": "फ़ाइनेंस व अकाउंटिंग"
              },
              "note": null,
              "ico": "🏦",
              "c": "",
              "kids": [
                "ca-cs",
                "commerce-fin"
              ]
            },
            {
              "id": "g-biz",
              "name": {
                "en": "Business & management",
                "hi": "व्यवसाय व प्रबंधन"
              },
              "note": null,
              "ico": "📈",
              "c": "",
              "kids": [
                "management",
                "entrepreneur",
                "hotel"
              ]
            },
            {
              "id": "g-tech",
              "name": {
                "en": "Tech with Commerce",
                "hi": "कॉमर्स के साथ तकनीक"
              },
              "note": null,
              "ico": "💻",
              "c": "",
              "kids": [
                "cs-ai",
                "cyber"
              ]
            }
          ]
        },
        {
          "id": "arts",
          "name": {
            "en": "Arts / Humanities",
            "hi": "कला / मानविकी"
          },
          "note": {
            "en": "History, Polity, Geography, Psychology…",
            "hi": "इतिहास, राजनीति, भूगोल, मनोविज्ञान…"
          },
          "ico": "📚",
          "c": "c-magenta",
          "kids": [
            {
              "id": "g-svc",
              "name": {
                "en": "Services, law & police",
                "hi": "सेवाएँ, विधि व पुलिस"
              },
              "note": null,
              "ico": "🏛️",
              "c": "",
              "kids": [
                "civil-services",
                "law",
                "police",
                "govjobs"
              ]
            },
            {
              "id": "g-media",
              "name": {
                "en": "Media, people & society",
                "hi": "मीडिया, लोग व समाज"
              },
              "note": null,
              "ico": "🎙️",
              "c": "",
              "kids": [
                "media",
                "psych-social",
                "teaching"
              ]
            },
            {
              "id": "g-creative",
              "name": {
                "en": "Creative & sports",
                "hi": "रचनात्मक व खेल"
              },
              "note": null,
              "ico": "🎨",
              "c": "",
              "kids": [
                "design-arts",
                "avgc",
                "sports",
                "media"
              ]
            }
          ]
        },
        {
          "id": "voc",
          "name": {
            "en": "Vocational stream",
            "hi": "व्यावसायिक स्ट्रीम"
          },
          "note": {
            "en": "Skill subjects with school (where offered)",
            "hi": "स्कूल के साथ कौशल विषय (जहाँ उपलब्ध)"
          },
          "ico": "🧰",
          "c": "c-orange",
          "kids": [
            {
              "id": "g-skill",
              "name": {
                "en": "Skills & self-employment",
                "hi": "कौशल व स्वरोज़गार"
              },
              "note": null,
              "ico": "🛠️",
              "c": "",
              "kids": [
                "shortterm",
                "drone",
                "ev-green",
                "hotel",
                "entrepreneur"
              ]
            }
          ]
        },
        {
          "id": "any",
          "name": {
            "en": "Open to any stream",
            "hi": "किसी भी स्ट्रीम से"
          },
          "note": {
            "en": "Skills, forces and jobs",
            "hi": "कौशल, सेना व नौकरी"
          },
          "ico": "🧭",
          "c": "c-orange",
          "kids": [
            {
              "id": "g-def",
              "name": {
                "en": "Defence & armed forces",
                "hi": "रक्षा व सशस्त्र सेनाएँ"
              },
              "note": null,
              "ico": "🎖️",
              "c": "",
              "kids": [
                "nda",
                "agniveer"
              ]
            },
            {
              "id": "g-jobs",
              "name": {
                "en": "Government jobs",
                "hi": "सरकारी नौकरियाँ"
              },
              "note": null,
              "ico": "📋",
              "c": "",
              "kids": [
                "govjobs",
                "police",
                "agniveer"
              ]
            },
            {
              "id": "g-skill",
              "name": {
                "en": "Skills & self-employment",
                "hi": "कौशल व स्वरोज़गार"
              },
              "note": null,
              "ico": "🛠️",
              "c": "",
              "kids": [
                "shortterm",
                "drone",
                "ev-green",
                "hotel",
                "entrepreneur"
              ]
            }
          ]
        }
      ]
    }
  };

window.BRANCHES = {
    "plus2": {
      "d": {
        "en": "Staying in school for Class 11–12 keeps every door open. You pick a stream — Science (PCM or PCB), Commerce, Arts / Humanities or Vocational — and then sit the Class 12 board exam. Most degree courses, entrance exams and many government jobs need Class 12.",
        "hi": "कक्षा 11–12 में स्कूल में पढ़ना सभी दरवाज़े खुले रखता है। आप स्ट्रीम चुनते हैं — विज्ञान (PCM या PCB), वाणिज्य, कला / मानविकी या व्यावसायिक — और फिर 12वीं बोर्ड परीक्षा देते हैं। अधिकांश डिग्री कोर्स, प्रवेश परीक्षाओं और कई सरकारी नौकरियों के लिए 12वीं ज़रूरी है।"
      },
      "study": {
        "en": [
          "Two languages (English + Hindi) and 3–4 stream subjects",
          "Board exam in Class 12 (BSEH or CBSE)",
          "Time to prepare for entrance exams alongside school"
        ],
        "hi": [
          "दो भाषाएँ (अंग्रेज़ी + हिंदी) और 3–4 स्ट्रीम विषय",
          "12वीं में बोर्ड परीक्षा (BSEH या CBSE)",
          "स्कूल के साथ प्रवेश परीक्षा की तैयारी का समय"
        ]
      },
      "elig": {
        "en": "Class 10 pass. Some schools ask for minimum marks in Maths / Science for the Science stream.",
        "hi": "10वीं उत्तीर्ण। कुछ स्कूल विज्ञान स्ट्रीम के लिए गणित / विज्ञान में न्यूनतम अंक माँगते हैं।"
      },
      "exams": {
        "en": "Admission to Class 11 is through your school / the state admission process.",
        "hi": "11वीं में प्रवेश आपके स्कूल / राज्य की प्रवेश प्रक्रिया से होता है।"
      },
      "tip": {
        "en": "Do not choose a stream only because friends did. Take the assessment and match the stream with your interests and the subjects you enjoy.",
        "hi": "सिर्फ़ दोस्तों के कारण स्ट्रीम न चुनें। आकलन दें और अपनी रुचि व पसंदीदा विषयों के अनुसार स्ट्रीम चुनें।"
      }
    },
    "poly": {
      "d": {
        "en": "A 3-year engineering diploma after Class 10 that is practical and job-oriented. After the diploma you can start work, or join B.Tech directly in the 2nd year (lateral entry).",
        "hi": "10वीं के बाद 3 वर्ष का व्यावहारिक व रोज़गारोन्मुख इंजीनियरिंग डिप्लोमा। डिप्लोमा के बाद नौकरी शुरू कर सकते हैं या B.Tech में सीधे दूसरे वर्ष में (लैटरल एंट्री) दाख़िला ले सकते हैं।"
      },
      "study": {
        "en": [
          "Mechanical, Civil, Electrical, Electronics, Computer / IT and other branches",
          "Workshop and lab practice, drawing, applied maths and science",
          "Industrial training / internship"
        ],
        "hi": [
          "मैकेनिकल, सिविल, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स, कंप्यूटर / IT आदि शाखाएँ",
          "वर्कशॉप व प्रयोगशाला अभ्यास, ड्रॉइंग, अनुप्रयुक्त गणित-विज्ञान",
          "औद्योगिक प्रशिक्षण / इंटर्नशिप"
        ]
      },
      "elig": {
        "en": "Class 10 pass (Maths and Science help).",
        "hi": "10वीं उत्तीर्ण (गणित व विज्ञान सहायक)।"
      },
      "exams": {
        "en": "Haryana polytechnic entrance through HSTES (Haryana State Technical Education Society).",
        "hi": "HSTES (हरियाणा राज्य तकनीकी शिक्षा सोसायटी) के माध्यम से हरियाणा पॉलिटेक्निक प्रवेश।"
      },
      "tip": {
        "en": "Choose the branch by interest (machines, buildings, electricity or computers), not only by cut-off.",
        "hi": "शाखा रुचि (मशीन, भवन, बिजली या कंप्यूटर) के आधार पर चुनें, केवल कट-ऑफ देखकर नहीं।"
      }
    },
    "iti": {
      "d": {
        "en": "Hands-on trade training from 6 months to 2 years — Electrician, Fitter, COPA (computer operator), Welder, Mechanic and new trades like Solar, Drone and EV technician. Fastest route to skilled work, apprenticeship and many technical government posts.",
        "hi": "6 माह से 2 वर्ष का हुनर-आधारित प्रशिक्षण — इलेक्ट्रीशियन, फिटर, COPA (कंप्यूटर ऑपरेटर), वेल्डर, मैकेनिक तथा सोलर, ड्रोन व EV तकनीशियन जैसे नए ट्रेड। कुशल कार्य, अप्रेंटिसशिप व कई तकनीकी सरकारी पदों का सबसे तेज़ रास्ता।"
      },
      "study": {
        "en": [
          "One trade in depth (practical about 70%)",
          "Trade theory, workshop calculation, engineering drawing",
          "Employability skills and safety"
        ],
        "hi": [
          "एक ट्रेड का गहन अभ्यास (लगभग 70% प्रैक्टिकल)",
          "ट्रेड थ्योरी, वर्कशॉप कैलकुलेशन, इंजीनियरिंग ड्रॉइंग",
          "रोज़गार-कौशल व सुरक्षा"
        ]
      },
      "elig": {
        "en": "Class 8 or Class 10 pass, depending on the trade.",
        "hi": "ट्रेड के अनुसार 8वीं या 10वीं उत्तीर्ण।"
      },
      "exams": {
        "en": "Merit-based online admission on the Haryana ITI admission portal.",
        "hi": "हरियाणा ITI प्रवेश पोर्टल पर मेरिट-आधारित ऑनलाइन दाख़िला।"
      },
      "tip": {
        "en": "After ITI, apprenticeship gives a stipend and a certificate; you can later do a diploma or open your own workshop.",
        "hi": "ITI के बाद अप्रेंटिसशिप में वज़ीफ़ा व प्रमाणपत्र मिलता है; आगे डिप्लोमा कर सकते हैं या अपनी वर्कशॉप खोल सकते हैं।"
      }
    },
    "para": {
      "d": {
        "en": "Paramedical staff are the technical team of a hospital: lab technician, X-ray / imaging assistant, OT assistant, dialysis and pharmacy assistant. Demand grows every year.",
        "hi": "पैरामेडिकल स्टाफ़ अस्पताल की तकनीकी टीम है: लैब तकनीशियन, X-Ray / इमेजिंग सहायक, OT असिस्टेंट, डायलिसिस व फ़ार्मेसी सहायक। हर वर्ष माँग बढ़ रही है।"
      },
      "study": {
        "en": [
          "Basic anatomy and physiology",
          "Hands-on lab / hospital training",
          "Patient handling and hygiene"
        ],
        "hi": [
          "मूल शरीर-रचना व शरीर-क्रिया विज्ञान",
          "लैब / अस्पताल में प्रैक्टिकल प्रशिक्षण",
          "रोगी देखभाल व स्वच्छता"
        ]
      },
      "elig": {
        "en": "A few certificate courses accept Class 10; most diploma / degree courses prefer Class 12 PCB.",
        "hi": "कुछ सर्टिफ़िकेट कोर्स 10वीं पर मिलते हैं; अधिकांश डिप्लोमा / डिग्री कोर्स 12वीं PCB पसंद करते हैं।"
      },
      "exams": {
        "en": "Admission by merit or institute entrance; check that the course is recognised by the state / national council.",
        "hi": "दाख़िला मेरिट या संस्थान की प्रवेश परीक्षा से; देखें कि कोर्स राज्य / राष्ट्रीय परिषद से मान्यता प्राप्त हो।"
      },
      "tip": {
        "en": "Always confirm recognition of the institute before paying any fee.",
        "hi": "कोई भी शुल्क देने से पहले संस्थान की मान्यता ज़रूर जाँचें।"
      }
    },
    "short": {
      "d": {
        "en": "Short courses (a few weeks to one year) that teach one job skill — digital marketing, tailoring, tally and accounts, mobile repair, beautician, animation, coaching and more. Good when you want to earn early.",
        "hi": "कुछ सप्ताह से एक वर्ष के कोर्स जो एक रोज़गार-कौशल सिखाते हैं — डिजिटल मार्केटिंग, सिलाई, टैली व अकाउंट्स, मोबाइल रिपेयर, ब्यूटीशियन, एनिमेशन, कोचिंग आदि। जल्दी कमाई शुरू करनी हो तो उपयोगी।"
      },
      "study": {
        "en": [
          "One focused skill with practice",
          "Customer handling and basic business sense"
        ],
        "hi": [
          "एक केंद्रित कौशल, अभ्यास सहित",
          "ग्राहक से व्यवहार व मूल व्यवसायिक समझ"
        ]
      },
      "elig": {
        "en": "Usually Class 8 / 10 pass; some accept anyone.",
        "hi": "प्रायः 8वीं / 10वीं उत्तीर्ण; कुछ में किसी के लिए भी।"
      },
      "exams": {
        "en": "No entrance exam in most cases. Look for courses under Skill India / NSDC / government training centres.",
        "hi": "अधिकांश में प्रवेश परीक्षा नहीं। Skill India / NSDC / सरकारी प्रशिक्षण केंद्रों के कोर्स देखें।"
      },
      "tip": {
        "en": "Choose a course that gives a recognised certificate and, if possible, placement or an apprenticeship.",
        "hi": "ऐसा कोर्स चुनें जो मान्यता प्राप्त प्रमाणपत्र दे और संभव हो तो प्लेसमेंट / अप्रेंटिसशिप भी।"
      }
    },
    "jobs": {
      "d": {
        "en": "Some forces and government posts are open right after Class 10 or Class 12. Preparation runs alongside studies, and age limits and physical standards matter.",
        "hi": "कुछ सेना व सरकारी पद 10वीं या 12वीं के तुरंत बाद उपलब्ध हैं। तैयारी पढ़ाई के साथ चलती है; आयु-सीमा व शारीरिक मानक महत्त्वपूर्ण हैं।"
      },
      "study": {
        "en": [
          "General awareness, reasoning, basic maths and English",
          "Physical fitness training for forces and police"
        ],
        "hi": [
          "सामान्य जागरूकता, रीज़निंग, मूल गणित व अंग्रेज़ी",
          "सेना व पुलिस के लिए शारीरिक फ़िटनेस प्रशिक्षण"
        ]
      },
      "elig": {
        "en": "Varies by post: Class 10 / 12 pass, age and fitness rules apply.",
        "hi": "पद के अनुसार: 10वीं / 12वीं उत्तीर्ण, आयु व फ़िटनेस नियम लागू।"
      },
      "exams": {
        "en": "Written test + physical test / interview. Haryana posts: HSSC CET. Agniveer: online common entrance.",
        "hi": "लिखित परीक्षा + शारीरिक परीक्षा / साक्षात्कार। हरियाणा के पद: HSSC CET। अग्निवीर: ऑनलाइन कॉमन एंट्रेंस।"
      },
      "tip": {
        "en": "Keep studying — Class 12 and a degree open higher posts and give a strong back-up plan.",
        "hi": "पढ़ाई जारी रखें — 12वीं व डिग्री से ऊँचे पद खुलते हैं और मज़बूत वैकल्पिक योजना बनती है।"
      }
    },
    "pcm": {
      "d": {
        "en": "Physics, Chemistry and Mathematics — the stream for people who like solving problems, building things and understanding how machines and technology work. It leads to engineering, computing, architecture, pure science and the defence services.",
        "hi": "भौतिकी, रसायन व गणित — उनके लिए जो समस्याएँ सुलझाना, चीज़ें बनाना और मशीन-तकनीक की समझ पसंद करते हैं। यह इंजीनियरिंग, कंप्यूटिंग, आर्किटेक्चर, शुद्ध विज्ञान और रक्षा सेवाओं तक ले जाता है।"
      },
      "study": {
        "en": [
          "Physics, Chemistry, Mathematics (+ English; optional Computer Science / Physical Education)",
          "Heavy on numerical problem solving"
        ],
        "hi": [
          "भौतिकी, रसायन, गणित (+ अंग्रेज़ी; वैकल्पिक कंप्यूटर साइंस / शारीरिक शिक्षा)",
          "संख्यात्मक प्रश्न-हल पर अधिक ज़ोर"
        ]
      },
      "elig": {
        "en": "Class 10 pass; good marks in Maths and Science make this easier.",
        "hi": "10वीं उत्तीर्ण; गणित व विज्ञान में अच्छे अंक सहायक।"
      },
      "exams": {
        "en": "JEE Main / JEE Advanced, state entrance (HSTES), NATA, NDA, CUET, university tests.",
        "hi": "JEE Main / JEE Advanced, राज्य प्रवेश (HSTES), NATA, NDA, CUET, विश्वविद्यालय परीक्षाएँ।"
      },
      "tip": {
        "en": "Maths-phobia is the biggest risk. If you dislike Maths but love Biology, PCB is the better road.",
        "hi": "सबसे बड़ा जोखिम गणित से डर है। गणित पसंद नहीं पर जीवविज्ञान पसंद है तो PCB बेहतर है।"
      }
    },
    "pcb": {
      "d": {
        "en": "Physics, Chemistry and Biology — for people curious about the human body, plants, animals and health. It leads to medicine, nursing, pharmacy, paramedical, agriculture, dairy and life sciences.",
        "hi": "भौतिकी, रसायन व जीवविज्ञान — मानव शरीर, पौधों, पशुओं व स्वास्थ्य के बारे में जिज्ञासु विद्यार्थियों के लिए। यह चिकित्सा, नर्सिंग, फ़ार्मेसी, पैरामेडिकल, कृषि, डेयरी व जीव-विज्ञान तक ले जाता है।"
      },
      "study": {
        "en": [
          "Physics, Chemistry, Biology (+ English; optional Physical Education)",
          "Lots of diagrams, terms and concepts to remember"
        ],
        "hi": [
          "भौतिकी, रसायन, जीवविज्ञान (+ अंग्रेज़ी; वैकल्पिक शारीरिक शिक्षा)",
          "याद करने के लिए बहुत से चित्र, शब्द व अवधारणाएँ"
        ]
      },
      "elig": {
        "en": "Class 10 pass; interest in Science and Biology.",
        "hi": "10वीं उत्तीर्ण; विज्ञान व जीवविज्ञान में रुचि।"
      },
      "exams": {
        "en": "NEET-UG (medical), state nursing / pharmacy entrance, CUET-UG (ICAR for agriculture), university tests.",
        "hi": "NEET-UG (चिकित्सा), राज्य नर्सिंग / फ़ार्मेसी प्रवेश, CUET-UG (कृषि हेतु ICAR), विश्वविद्यालय परीक्षाएँ।"
      },
      "tip": {
        "en": "Only a few thousand MBBS seats exist compared to lakhs of students — always keep a second career from this list as your Plan B.",
        "hi": "लाखों विद्यार्थियों की तुलना में MBBS की सीटें कम हैं — इस सूची से दूसरा करियर हमेशा प्लान B रखें।"
      }
    },
    "com": {
      "d": {
        "en": "The stream of business, money and markets. It leads to Chartered Accountancy, banking, finance, management, business ownership, hospitality and — with Computers — technology careers.",
        "hi": "व्यवसाय, धन व बाज़ार की स्ट्रीम। यह चार्टर्ड अकाउंटेंसी, बैंकिंग, फ़ाइनेंस, प्रबंधन, स्वयं का व्यवसाय, आतिथ्य और कंप्यूटर के साथ तकनीकी करियर तक ले जाती है।"
      },
      "study": {
        "en": [
          "Accountancy, Business Studies, Economics (+ Maths or Informatics Practices optional)",
          "English and a language"
        ],
        "hi": [
          "लेखाशास्त्र, व्यवसाय अध्ययन, अर्थशास्त्र (+ वैकल्पिक गणित या इन्फ़ॉर्मेटिक्स प्रैक्टिसेज़)",
          "अंग्रेज़ी व एक भाषा"
        ]
      },
      "elig": {
        "en": "Class 10 pass. Maths in Class 11–12 keeps more options open (e.g. economics, BBA, data careers).",
        "hi": "10वीं उत्तीर्ण। 11–12 में गणित लेने से अधिक विकल्प खुले रहते हैं (अर्थशास्त्र, BBA, डेटा करियर)।"
      },
      "exams": {
        "en": "CUET-UG, CA Foundation (ICAI), CS Foundation (ICSI), IPMAT, NCHM-JEE, university tests.",
        "hi": "CUET-UG, CA फ़ाउंडेशन (ICAI), CS फ़ाउंडेशन (ICSI), IPMAT, NCHM-JEE, विश्वविद्यालय परीक्षाएँ।"
      },
      "tip": {
        "en": "CA, CS and CMA courses can be started alongside a B.Com — plan your time early.",
        "hi": "CA, CS व CMA कोर्स B.Com के साथ शुरू किए जा सकते हैं — समय की योजना जल्दी बनाएँ।"
      }
    },
    "arts": {
      "d": {
        "en": "Humanities study people, society, law, government, language and culture. It is the main route to civil services, law, teaching, media, psychology, social work and the creative fields — and the stream with the most freedom to mix subjects.",
        "hi": "मानविकी लोगों, समाज, विधि, शासन, भाषा व संस्कृति का अध्ययन है। यह सिविल सेवा, विधि, शिक्षण, मीडिया, मनोविज्ञान, समाज-कार्य और रचनात्मक क्षेत्रों का मुख्य मार्ग है — और विषय मिलाने की सबसे अधिक स्वतंत्रता इसी में है।"
      },
      "study": {
        "en": [
          "History, Political Science, Geography, Economics, Sociology, Psychology, languages, Fine Arts, Home Science"
        ],
        "hi": [
          "इतिहास, राजनीति विज्ञान, भूगोल, अर्थशास्त्र, समाजशास्त्र, मनोविज्ञान, भाषाएँ, ललित कला, गृह विज्ञान"
        ]
      },
      "elig": {
        "en": "Class 10 pass; reading and writing interest.",
        "hi": "10वीं उत्तीर्ण; पढ़ने-लिखने में रुचि।"
      },
      "exams": {
        "en": "CUET-UG, CLAT (law), NID / NIFT / UCEED (design), UPSC & HCS after graduation, CTET / HTET for teaching.",
        "hi": "CUET-UG, CLAT (विधि), NID / NIFT / UCEED (डिज़ाइन), स्नातक के बाद UPSC व HCS, शिक्षण हेतु CTET / HTET।"
      },
      "tip": {
        "en": "Arts is not a \"weak\" stream — toppers of UPSC are mostly humanities graduates. Pair it with good English, current affairs and a skill.",
        "hi": "कला \"कमज़ोर\" स्ट्रीम नहीं है — UPSC के अधिकांश टॉपर मानविकी स्नातक होते हैं। इसके साथ अच्छी अंग्रेज़ी, समसामयिकी व एक कौशल जोड़ें।"
      }
    },
    "voc": {
      "d": {
        "en": "In selected government schools, vocational subjects (such as IT, retail, health care, agriculture, automotive, electronics) are taught with school subjects under NSQF. You finish Class 12 and also earn a skill certificate.",
        "hi": "चयनित सरकारी स्कूलों में व्यावसायिक विषय (जैसे IT, रिटेल, हेल्थकेयर, कृषि, ऑटोमोटिव, इलेक्ट्रॉनिक्स) NSQF के अंतर्गत स्कूली विषयों के साथ पढ़ाए जाते हैं। आप 12वीं भी पूरी करते हैं और कौशल प्रमाणपत्र भी पाते हैं।"
      },
      "study": {
        "en": [
          "English + language, one or two academic subjects",
          "One vocational trade with practicals and internship"
        ],
        "hi": [
          "अंग्रेज़ी + भाषा, एक-दो शैक्षणिक विषय",
          "एक व्यावसायिक ट्रेड — प्रैक्टिकल व इंटर्नशिप सहित"
        ]
      },
      "elig": {
        "en": "Class 10 pass; available only in schools that offer it — ask your school.",
        "hi": "10वीं उत्तीर्ण; केवल उन स्कूलों में जहाँ उपलब्ध है — अपने स्कूल से पूछें।"
      },
      "exams": {
        "en": "Class 12 board exam; later diploma, degree or direct job / apprenticeship.",
        "hi": "12वीं बोर्ड परीक्षा; आगे डिप्लोमा, डिग्री या सीधे नौकरी / अप्रेंटिसशिप।"
      },
      "tip": {
        "en": "A good middle path if you want to study and earn a skill together.",
        "hi": "पढ़ाई और कौशल साथ-साथ चाहें तो अच्छा मध्य मार्ग।"
      }
    },
    "any": {
      "d": {
        "en": "These routes do not depend on your stream — you can enter them from Science, Commerce or Arts alike: the forces, government jobs and skill-based self-employment.",
        "hi": "ये मार्ग आपकी स्ट्रीम पर निर्भर नहीं हैं — विज्ञान, वाणिज्य या कला, किसी भी स्ट्रीम से इनमें जा सकते हैं: सेना, सरकारी नौकरियाँ और कौशल-आधारित स्वरोज़गार।"
      },
      "study": {
        "en": [
          "Exam-specific preparation and physical fitness",
          "Skill training"
        ],
        "hi": [
          "परीक्षा-विशेष तैयारी व शारीरिक फ़िटनेस",
          "कौशल प्रशिक्षण"
        ]
      },
      "elig": {
        "en": "Class 12 pass (any stream), age limits apply.",
        "hi": "12वीं उत्तीर्ण (कोई भी स्ट्रीम), आयु-सीमा लागू।"
      },
      "exams": {
        "en": "Depends on the career — see each branch below.",
        "hi": "करियर के अनुसार — नीचे प्रत्येक शाखा देखें।"
      },
      "tip": {
        "en": "Combine one of these with a degree through open / regular college so you always have a back-up.",
        "hi": "इनमें से किसी को ओपन / रेगुलर कॉलेज की डिग्री के साथ जोड़ें ताकि हमेशा विकल्प रहे।"
      }
    },
    "g-eng": {
      "d": {
        "en": "Engineering turns science into products — machines, roads, circuits, software, vehicles and satellites. B.Tech / B.E. is a 4-year degree with branches such as Computer Science, Electronics, Mechanical, Civil, Electrical, Chemical and AI & Data Science.",
        "hi": "इंजीनियरिंग विज्ञान को उत्पादों में बदलती है — मशीन, सड़क, सर्किट, सॉफ़्टवेयर, वाहन व उपग्रह। B.Tech / B.E. 4 वर्ष की डिग्री है जिसकी शाखाएँ हैं — कंप्यूटर साइंस, इलेक्ट्रॉनिक्स, मैकेनिकल, सिविल, इलेक्ट्रिकल, केमिकल, AI व डेटा साइंस।"
      },
      "study": {
        "en": [
          "Maths, Physics, programming and core branch subjects",
          "Labs, projects and industrial internships"
        ],
        "hi": [
          "गणित, भौतिकी, प्रोग्रामिंग व मुख्य शाखा के विषय",
          "प्रयोगशाला, प्रोजेक्ट व औद्योगिक इंटर्नशिप"
        ]
      },
      "elig": {
        "en": "Class 12 with Physics, Chemistry and Maths (PCM).",
        "hi": "12वीं में भौतिकी, रसायन व गणित (PCM)।"
      },
      "exams": {
        "en": "JEE Main (NITs, IIITs, many universities) → JoSAA counselling; JEE Advanced (IITs); HSTES / state tests; university exams.",
        "hi": "JEE Main (NIT, IIIT, अनेक विश्वविद्यालय) → JoSAA काउंसलिंग; JEE Advanced (IIT); HSTES / राज्य परीक्षाएँ; विश्वविद्यालय परीक्षाएँ।"
      },
      "tip": {
        "en": "The college and the effort you put in matter more than the branch name. Learn programming and build projects from Class 11.",
        "hi": "शाखा के नाम से अधिक कॉलेज और आपकी मेहनत मायने रखती है। 11वीं से प्रोग्रामिंग सीखें और प्रोजेक्ट बनाएँ।"
      }
    },
    "g-design": {
      "d": {
        "en": "Designing buildings and spaces: Architecture (B.Arch, 5 years) combines drawing, maths and creativity; Planning (B.Plan) shapes cities and villages.",
        "hi": "भवनों व स्थानों की डिज़ाइन: आर्किटेक्चर (B.Arch, 5 वर्ष) में ड्रॉइंग, गणित व रचनात्मकता का मेल है; प्लानिंग (B.Plan) शहरों व गाँवों को आकार देती है।"
      },
      "study": {
        "en": [
          "Architectural design studio, drawing, building materials, structures, history of architecture"
        ],
        "hi": [
          "आर्किटेक्चरल डिज़ाइन स्टूडियो, ड्रॉइंग, भवन-सामग्री, संरचनाएँ, वास्तुकला का इतिहास"
        ]
      },
      "elig": {
        "en": "Class 12 with Maths; drawing aptitude.",
        "hi": "12वीं में गणित; ड्रॉइंग की अभिरुचि।"
      },
      "exams": {
        "en": "NATA or JEE Main Paper 2 → counselling (JoSAA / state).",
        "hi": "NATA या JEE Main पेपर 2 → काउंसलिंग (JoSAA / राज्य)।"
      },
      "tip": {
        "en": "Start sketching and observing buildings now — the aptitude test checks drawing and observation.",
        "hi": "अभी से स्केचिंग व भवनों का अवलोकन शुरू करें — परीक्षा में ड्रॉइंग व अवलोकन परखा जाता है।"
      }
    },
    "g-pure": {
      "d": {
        "en": "Pure science is for the curious — Physics, Chemistry, Maths, Biology, Biotechnology, Earth and Space science. Careers are in research labs, ISRO / DRDO / CSIR, universities, data science and teaching.",
        "hi": "शुद्ध विज्ञान जिज्ञासुओं के लिए है — भौतिकी, रसायन, गणित, जीव विज्ञान, बायोटेक्नोलॉजी, पृथ्वी व अंतरिक्ष विज्ञान। करियर शोध-प्रयोगशालाओं, ISRO / DRDO / CSIR, विश्वविद्यालयों, डेटा साइंस और शिक्षण में है।"
      },
      "study": {
        "en": [
          "B.Sc (3 years) or Integrated BS-MS (5 years)",
          "Strong theory plus lab research; M.Sc / PhD for research careers"
        ],
        "hi": [
          "B.Sc (3 वर्ष) या इंटीग्रेटेड BS-MS (5 वर्ष)",
          "मज़बूत सिद्धांत व प्रयोगशाला शोध; शोध करियर के लिए M.Sc / PhD"
        ]
      },
      "elig": {
        "en": "Class 12 Science (PCM or PCB depending on the subject).",
        "hi": "12वीं विज्ञान (विषय अनुसार PCM या PCB)।"
      },
      "exams": {
        "en": "CUET-UG, IISER Aptitude Test (IAT), NEST, JEE; later JAM / CSIR-NET for M.Sc and PhD.",
        "hi": "CUET-UG, IISER एप्टीट्यूड टेस्ट (IAT), NEST, JEE; बाद में M.Sc व PhD हेतु JAM / CSIR-NET।"
      },
      "tip": {
        "en": "Research pays late but gives deep satisfaction; keep patience, reading habit and English strong.",
        "hi": "शोध में कमाई देर से होती है पर संतोष गहरा मिलता है; धैर्य, पढ़ने की आदत व अंग्रेज़ी मज़बूत रखें।"
      }
    },
    "g-def": {
      "d": {
        "en": "Serve the nation in the Army, Navy or Air Force — as an officer (NDA, CDS) or as a soldier / sailor / airman (Agniveer). Training, discipline and fitness are central.",
        "hi": "सेना, नौसेना या वायुसेना में देश की सेवा — अधिकारी (NDA, CDS) या सैनिक / नाविक / वायुसैनिक (अग्निवीर) के रूप में। प्रशिक्षण, अनुशासन व फ़िटनेस केंद्रीय हैं।"
      },
      "study": {
        "en": [
          "Written exam subjects, SSB interview skills, physical training"
        ],
        "hi": [
          "लिखित परीक्षा के विषय, SSB साक्षात्कार कौशल, शारीरिक प्रशिक्षण"
        ]
      },
      "elig": {
        "en": "NDA: Class 12 (Maths + Physics for Air Force / Navy), unmarried, age 16.5–19.5. Agniveer: Class 10 / 12 depending on trade, age 17.5–21. Check the latest notice.",
        "hi": "NDA: 12वीं (वायुसेना / नौसेना हेतु गणित + भौतिकी), अविवाहित, आयु 16.5–19.5। अग्निवीर: ट्रेड अनुसार 10वीं / 12वीं, आयु 17.5–21। नवीनतम अधिसूचना देखें।"
      },
      "exams": {
        "en": "NDA exam (UPSC) + SSB; CDS after graduation; Agniveer online CEE + physical + medical.",
        "hi": "NDA परीक्षा (UPSC) + SSB; स्नातक के बाद CDS; अग्निवीर ऑनलाइन CEE + शारीरिक + चिकित्सा।"
      },
      "tip": {
        "en": "Begin running, push-ups and general-knowledge reading in Class 10–11 itself.",
        "hi": "10वीं–11वीं से ही दौड़, पुश-अप्स व सामान्य-ज्ञान पढ़ना शुरू करें।"
      }
    },
    "g-health": {
      "d": {
        "en": "The health sector offers many roads, not only “doctor”: MBBS, BDS, AYUSH (BAMS / BHMS), Nursing, Pharmacy, Physiotherapy, Lab and Imaging technology, Optometry and more.",
        "hi": "स्वास्थ्य क्षेत्र में केवल \"डॉक्टर\" ही नहीं, कई रास्ते हैं: MBBS, BDS, आयुष (BAMS / BHMS), नर्सिंग, फ़ार्मेसी, फ़िज़ियोथेरेपी, लैब व इमेजिंग तकनीक, ऑप्टोमेट्री आदि।"
      },
      "study": {
        "en": [
          "Anatomy, physiology, biochemistry, clinical training in hospitals"
        ],
        "hi": [
          "शरीर-रचना, शरीर-क्रिया, जैव-रसायन, अस्पतालों में नैदानिक प्रशिक्षण"
        ]
      },
      "elig": {
        "en": "Class 12 with Physics, Chemistry, Biology (PCB).",
        "hi": "12वीं में भौतिकी, रसायन, जीवविज्ञान (PCB)।"
      },
      "exams": {
        "en": "NEET-UG for MBBS / BDS / AYUSH / many nursing and allied courses → MCC or state counselling (DMER Haryana); state tests for some nursing / pharmacy courses.",
        "hi": "MBBS / BDS / आयुष / अनेक नर्सिंग व संबद्ध कोर्सों हेतु NEET-UG → MCC या राज्य काउंसलिंग (DMER हरियाणा); कुछ नर्सिंग / फ़ार्मेसी कोर्सों हेतु राज्य परीक्षाएँ।"
      },
      "tip": {
        "en": "Prepare a Plan B inside health itself (nursing, pharmacy, physiotherapy) — they are good careers, not “second choices”.",
        "hi": "स्वास्थ्य के भीतर ही प्लान B रखें (नर्सिंग, फ़ार्मेसी, फ़िज़ियोथेरेपी) — ये अच्छे करियर हैं, \"दूसरी पसंद\" नहीं।"
      }
    },
    "g-agri": {
      "d": {
        "en": "Agriculture, dairy, horticulture, food technology and biotechnology: modern farming, agri-business and research — important in Haryana, home of NDRI Karnal and CCS HAU Hisar.",
        "hi": "कृषि, डेयरी, बागवानी, खाद्य प्रौद्योगिकी व जैव-प्रौद्योगिकी: आधुनिक खेती, कृषि-व्यवसाय व शोध — हरियाणा में महत्त्वपूर्ण, जहाँ NDRI करनाल व CCS HAU हिसार हैं।"
      },
      "study": {
        "en": [
          "Crop science, soil, plant protection, animal science, farm technology, agri-economics"
        ],
        "hi": [
          "फ़सल विज्ञान, मृदा, पौध-संरक्षण, पशु विज्ञान, कृषि तकनीक, कृषि-अर्थशास्त्र"
        ]
      },
      "elig": {
        "en": "Class 12 PCB (or PCM for some courses).",
        "hi": "12वीं PCB (कुछ कोर्सों में PCM)।"
      },
      "exams": {
        "en": "CUET-UG (ICAR admissions), institute tests such as NDRI.",
        "hi": "CUET-UG (ICAR दाख़िले), NDRI जैसे संस्थानों की परीक्षाएँ।"
      },
      "tip": {
        "en": "Combine science with business thinking — agri-startups, food processing and dairy plants need both.",
        "hi": "विज्ञान के साथ व्यावसायिक सोच जोड़ें — एग्री-स्टार्टअप, फ़ूड प्रोसेसिंग व डेयरी प्लांट को दोनों चाहिए।"
      }
    },
    "g-fin": {
      "d": {
        "en": "Money careers: Chartered Accountant (CA), Company Secretary (CS), Cost Accountant (CMA), banking, insurance, investment and fintech.",
        "hi": "धन से जुड़े करियर: चार्टर्ड अकाउंटेंट (CA), कंपनी सेक्रेटरी (CS), कॉस्ट अकाउंटेंट (CMA), बैंकिंग, बीमा, निवेश व फ़िनटेक।"
      },
      "study": {
        "en": [
          "Accounting, taxation, auditing, company law, economics, financial markets"
        ],
        "hi": [
          "लेखा, कराधान, अंकेक्षण, कंपनी विधि, अर्थशास्त्र, वित्तीय बाज़ार"
        ]
      },
      "elig": {
        "en": "Class 12 Commerce (any stream can enrol for CA / CS).",
        "hi": "12वीं वाणिज्य (CA / CS में किसी भी स्ट्रीम से प्रवेश)।"
      },
      "exams": {
        "en": "CA / CS / CMA Foundation (ICAI, ICSI, ICMAI); CUET-UG for B.Com; IBPS / SBI exams after graduation.",
        "hi": "CA / CS / CMA फ़ाउंडेशन (ICAI, ICSI, ICMAI); B.Com हेतु CUET-UG; स्नातक के बाद IBPS / SBI परीक्षाएँ।"
      },
      "tip": {
        "en": "Professional courses need steady daily study for years — try the foundation syllabus before deciding.",
        "hi": "प्रोफ़ेशनल कोर्सों में वर्षों तक रोज़ नियमित पढ़ाई चाहिए — निर्णय से पहले फ़ाउंडेशन पाठ्यक्रम देखें।"
      }
    },
    "g-biz": {
      "d": {
        "en": "Business and management: lead teams, run companies, start your own venture, or work in hotels, tourism and events.",
        "hi": "व्यवसाय व प्रबंधन: टीमें चलाएँ, कंपनी संभालें, अपना उद्यम शुरू करें, या होटल, पर्यटन व इवेंट में काम करें।"
      },
      "study": {
        "en": [
          "BBA / BMS, Integrated Programme in Management (IPM), Hotel Management",
          "Marketing, finance, HR, operations, entrepreneurship"
        ],
        "hi": [
          "BBA / BMS, इंटीग्रेटेड मैनेजमेंट प्रोग्राम (IPM), होटल मैनेजमेंट",
          "मार्केटिंग, फ़ाइनेंस, HR, ऑपरेशन्स, उद्यमिता"
        ]
      },
      "elig": {
        "en": "Class 12 any stream (Commerce / Maths helps).",
        "hi": "12वीं किसी भी स्ट्रीम से (वाणिज्य / गणित सहायक)।"
      },
      "exams": {
        "en": "CUET-UG, IPMAT (IIM Rohtak / Indore), NCHM-JEE (hotel management), university tests; CAT / MAT after graduation for MBA.",
        "hi": "CUET-UG, IPMAT (IIM रोहतक / इंदौर), NCHM-JEE (होटल मैनेजमेंट), विश्वविद्यालय परीक्षाएँ; MBA हेतु स्नातक के बाद CAT / MAT।"
      },
      "tip": {
        "en": "Communication, leadership and real small ventures (even a school fest stall) build the best profile.",
        "hi": "संवाद, नेतृत्व और छोटे वास्तविक उद्यम (स्कूल मेले का स्टॉल भी) सबसे अच्छी प्रोफ़ाइल बनाते हैं।"
      }
    },
    "g-tech": {
      "d": {
        "en": "Commerce students can enter technology too — BCA, B.Sc Computer Science, data analytics, cyber security — especially if they took Maths or Informatics Practices in Class 11–12.",
        "hi": "वाणिज्य के विद्यार्थी भी तकनीक में जा सकते हैं — BCA, B.Sc कंप्यूटर साइंस, डेटा एनालिटिक्स, साइबर सुरक्षा — विशेषकर यदि 11–12 में गणित या इन्फ़ॉर्मेटिक्स प्रैक्टिसेज़ लिया हो।"
      },
      "study": {
        "en": [
          "Programming, databases, networks, statistics, web / app development"
        ],
        "hi": [
          "प्रोग्रामिंग, डेटाबेस, नेटवर्क, सांख्यिकी, वेब / ऐप विकास"
        ]
      },
      "elig": {
        "en": "Class 12 Commerce (Maths preferred) for BCA / B.Sc; B.Tech needs PCM.",
        "hi": "12वीं वाणिज्य (गणित बेहतर) — BCA / B.Sc हेतु; B.Tech हेतु PCM आवश्यक।"
      },
      "exams": {
        "en": "CUET-UG, university entrance tests, NIELIT courses.",
        "hi": "CUET-UG, विश्वविद्यालय प्रवेश परीक्षाएँ, NIELIT कोर्स।"
      },
      "tip": {
        "en": "Free online courses and small projects matter as much as the degree in this field.",
        "hi": "इस क्षेत्र में मुफ़्त ऑनलाइन कोर्स व छोटे प्रोजेक्ट डिग्री जितने ही महत्त्वपूर्ण हैं।"
      }
    },
    "g-svc": {
      "d": {
        "en": "Public service, justice and safety: IAS / IPS / HCS officers, lawyers and judges, police and paramilitary, and other government posts.",
        "hi": "जनसेवा, न्याय व सुरक्षा: IAS / IPS / HCS अधिकारी, वकील व न्यायाधीश, पुलिस व अर्धसैनिक बल तथा अन्य सरकारी पद।"
      },
      "study": {
        "en": [
          "BA / BA LLB; polity, history, geography, economics, current affairs, law subjects"
        ],
        "hi": [
          "BA / BA LLB; राजनीति, इतिहास, भूगोल, अर्थशास्त्र, समसामयिकी, विधि विषय"
        ]
      },
      "elig": {
        "en": "Class 12 any stream. UPSC / HCS need a graduate degree; Police constable needs Class 12; Sub-Inspector needs graduation.",
        "hi": "12वीं किसी भी स्ट्रीम से। UPSC / HCS हेतु स्नातक; पुलिस कांस्टेबल हेतु 12वीं; सब-इंस्पेक्टर हेतु स्नातक।"
      },
      "exams": {
        "en": "CLAT / CUET (law), UPSC Civil Services, HPSC (HCS), HSSC CET, SSC, Police recruitment exams.",
        "hi": "CLAT / CUET (विधि), UPSC सिविल सेवा, HPSC (HCS), HSSC CET, SSC, पुलिस भर्ती परीक्षाएँ।"
      },
      "tip": {
        "en": "Read a newspaper daily and keep a graduation degree as your base while preparing.",
        "hi": "रोज़ अख़बार पढ़ें और तैयारी के साथ स्नातक की डिग्री आधार रखें।"
      }
    },
    "g-media": {
      "d": {
        "en": "Careers with people and ideas: journalism and mass communication, teaching, psychology, counselling and social work.",
        "hi": "लोगों व विचारों के साथ करियर: पत्रकारिता व जनसंचार, शिक्षण, मनोविज्ञान, काउंसलिंग व समाज-कार्य।"
      },
      "study": {
        "en": [
          "BA / BJMC / BA Psychology / BSW / B.Ed (4-year ITEP)",
          "Writing, speaking, research, human behaviour"
        ],
        "hi": [
          "BA / BJMC / BA मनोविज्ञान / BSW / B.Ed (4-वर्षीय ITEP)",
          "लेखन, वक्तृत्व, शोध, मानव-व्यवहार"
        ]
      },
      "elig": {
        "en": "Class 12 any stream.",
        "hi": "12वीं किसी भी स्ट्रीम से।"
      },
      "exams": {
        "en": "CUET-UG, IIMC entrance, university tests; CTET / HTET for teachers.",
        "hi": "CUET-UG, IIMC प्रवेश, विश्वविद्यालय परीक्षाएँ; शिक्षकों हेतु CTET / HTET।"
      },
      "tip": {
        "en": "Start a school newsletter, YouTube channel or peer-counselling circle — real work counts.",
        "hi": "स्कूल न्यूज़लेटर, यूट्यूब चैनल या साथी-परामर्श समूह शुरू करें — असली काम गिना जाता है।"
      }
    },
    "g-creative": {
      "d": {
        "en": "For creative minds and athletes: design, fine and performing arts, animation / gaming / digital content (AVGC), film and sports with coaching and fitness careers.",
        "hi": "रचनात्मक मन व खिलाड़ियों के लिए: डिज़ाइन, ललित व प्रदर्शन कला, एनिमेशन / गेमिंग / डिजिटल कंटेंट (AVGC), फ़िल्म तथा कोचिंग व फ़िटनेस करियर के साथ खेल।"
      },
      "study": {
        "en": [
          "B.Des / BFA / BA / diploma programmes; portfolio-based learning",
          "Sports: training, sports science and coaching courses"
        ],
        "hi": [
          "B.Des / BFA / BA / डिप्लोमा कार्यक्रम; पोर्टफ़ोलियो-आधारित सीख",
          "खेल: प्रशिक्षण, स्पोर्ट्स साइंस व कोचिंग कोर्स"
        ]
      },
      "elig": {
        "en": "Class 12 any stream; talent shown through portfolio, audition or sports record.",
        "hi": "12वीं किसी भी स्ट्रीम से; प्रतिभा पोर्टफ़ोलियो, ऑडिशन या खेल-रिकॉर्ड से।"
      },
      "exams": {
        "en": "NID DAT, NIFT, UCEED, CUET, institute auditions; sports quota and LNIPE tests.",
        "hi": "NID DAT, NIFT, UCEED, CUET, संस्थान ऑडिशन; खेल कोटा व LNIPE परीक्षाएँ।"
      },
      "tip": {
        "en": "Build a portfolio from today — 10 good pieces of work beat any certificate.",
        "hi": "आज से पोर्टफ़ोलियो बनाएँ — 10 अच्छे कार्य किसी भी प्रमाणपत्र से बेहतर हैं।"
      }
    },
    "g-jobs": {
      "d": {
        "en": "Government jobs at different levels: Haryana (HSSC CET Group C / D), central (SSC, Railways), police and forces. Each cycle has its own exam, age limit and syllabus.",
        "hi": "विभिन्न स्तरों की सरकारी नौकरियाँ: हरियाणा (HSSC CET ग्रुप C / D), केंद्र (SSC, रेलवे), पुलिस व सेनाएँ। प्रत्येक भर्ती की अपनी परीक्षा, आयु-सीमा व पाठ्यक्रम होता है।"
      },
      "study": {
        "en": [
          "Reasoning, quantitative aptitude, general knowledge / awareness, language"
        ],
        "hi": [
          "रीज़निंग, संख्यात्मक अभिरुचि, सामान्य ज्ञान / जागरूकता, भाषा"
        ]
      },
      "elig": {
        "en": "Class 10 / 12 / graduation depending on the post.",
        "hi": "पद के अनुसार 10वीं / 12वीं / स्नातक।"
      },
      "exams": {
        "en": "HSSC CET, SSC (CHSL, CGL, GD, MTS), RRB, Police tests. Apply only through official sites.",
        "hi": "HSSC CET, SSC (CHSL, CGL, GD, MTS), RRB, पुलिस परीक्षाएँ। आवेदन केवल आधिकारिक साइटों से करें।"
      },
      "tip": {
        "en": "Never pay anyone for a “guaranteed job”. All recruitment is free to apply on official portals.",
        "hi": "\"पक्की नौकरी\" के लिए किसी को पैसे न दें। सभी भर्तियाँ आधिकारिक पोर्टल पर निःशुल्क आवेदन से होती हैं।"
      }
    },
    "g-skill": {
      "d": {
        "en": "Skill-based careers and self-employment: drone pilot, solar and EV technician, hospitality, digital skills, short certificate courses and your own business.",
        "hi": "कौशल-आधारित करियर व स्वरोज़गार: ड्रोन पायलट, सोलर व EV तकनीशियन, आतिथ्य, डिजिटल कौशल, शॉर्ट सर्टिफ़िकेट कोर्स और अपना व्यवसाय।"
      },
      "study": {
        "en": [
          "Practical training with certificate (NSQF levels)",
          "Basic business, money and customer skills"
        ],
        "hi": [
          "प्रमाणपत्र सहित व्यावहारिक प्रशिक्षण (NSQF स्तर)",
          "मूल व्यवसाय, धन व ग्राहक कौशल"
        ]
      },
      "elig": {
        "en": "Class 10 / 12 pass, depends on course.",
        "hi": "कोर्स के अनुसार 10वीं / 12वीं उत्तीर्ण।"
      },
      "exams": {
        "en": "Mostly no entrance exam; look for Skill India / NSDC / PMKVY / state skill-mission centres and loans like MUDRA for business.",
        "hi": "अधिकांश में प्रवेश परीक्षा नहीं; Skill India / NSDC / PMKVY / राज्य कौशल मिशन केंद्र तथा व्यवसाय हेतु मुद्रा जैसे ऋण देखें।"
      },
      "tip": {
        "en": "Pick a skill that people around you pay for today, then add the next skill every year.",
        "hi": "ऐसा कौशल चुनें जिसके लिए आसपास के लोग आज पैसे देते हैं; फिर हर वर्ष अगला कौशल जोड़ें।"
      }
    }
  }
/* Reference data section 05. */

/* COLLEGES — a starter list. The full lists are in the Patrika (pages 40–50).
   region: hry (Haryana) | ind (rest of India)
   type:   eng | med | uni | mgmt | law | agri | design | sci | other */
window.COLLEGE_TYPES = {
 eng:{en:'Engineering & Technology',hi:'इंजीनियरिंग व तकनीक'}, med:{en:'Medical & Health',hi:'चिकित्सा व स्वास्थ्य'},
 uni:{en:'Universities / Arts-Commerce-Science',hi:'विश्वविद्यालय / कला-वाणिज्य-विज्ञान'}, mgmt:{en:'Management',hi:'प्रबंधन'},
 law:{en:'Law',hi:'विधि'}, agri:{en:'Agriculture & Dairy',hi:'कृषि व डेयरी'}, design:{en:'Design, Media & Hospitality',hi:'डिज़ाइन, मीडिया व आतिथ्य'},
 edu:{en:'Education (B.Ed / teacher training)',hi:'शिक्षा (B.Ed / शिक्षक प्रशिक्षण)'},
 sci:{en:'Science & Research',hi:'विज्ञान व अनुसंधान'}, other:{en:'Skill & Sports',hi:'कौशल व खेल'} };
window.COLLEGES = [
 /* ---- Haryana ---- */
 { n:{en:'NIT Kurukshetra',hi:'NIT कुरुक्षेत्र'}, city:{en:'Kurukshetra',hi:'कुरुक्षेत्र'}, region:'hry', type:'eng', exam:'JEE Main / JoSAA', url:'https://www.nitkkr.ac.in' },
 { n:{en:'IIIT Sonepat',hi:'IIIT सोनीपत'}, city:{en:'Sonipat',hi:'सोनीपत'}, region:'hry', type:'eng', exam:'JEE Main / JoSAA', url:'https://iiitsonepat.ac.in' },
 { n:{en:'DCRUST Murthal',hi:'दीनबंधु छोटू राम विज्ञान एवं प्रौद्योगिकी विश्वविद्यालय, मुरथल'}, city:{en:'Sonipat',hi:'सोनीपत'}, region:'hry', type:'eng', exam:'JEE Main / HSTES', url:'https://dcrustm.ac.in' },
 { n:{en:'Guru Jambheshwar University (GJUST)',hi:'गुरु जम्भेश्वर विश्वविद्यालय (GJUST)'}, city:{en:'Hisar',hi:'हिसार'}, region:'hry', type:'eng', exam:'CUET / HSTES / university test', url:'https://www.gjust.ac.in' },
 { n:{en:'IIM Rohtak',hi:'IIM रोहतक'}, city:{en:'Rohtak',hi:'रोहतक'}, region:'hry', type:'mgmt', exam:'IPMAT (5-yr IPM) / CAT', url:'https://www.iimrohtak.ac.in' },
 { n:{en:'Kurukshetra University',hi:'कुरुक्षेत्र विश्वविद्यालय'}, city:{en:'Kurukshetra',hi:'कुरुक्षेत्र'}, region:'hry', type:'uni', exam:'CUET / merit', url:'https://kuk.ac.in' },
 { n:{en:'Maharshi Dayanand University (MDU)',hi:'महर्षि दयानंद विश्वविद्यालय (MDU)'}, city:{en:'Rohtak',hi:'रोहतक'}, region:'hry', type:'uni', exam:'CUET / merit', url:'https://mdu.ac.in' },
 { n:{en:'Central University of Haryana',hi:'हरियाणा केंद्रीय विश्वविद्यालय'}, city:{en:'Mahendragarh',hi:'महेंद्रगढ़'}, region:'hry', type:'uni', exam:'CUET-UG', url:'https://cuh.ac.in' },
 { n:{en:'Indira Gandhi University',hi:'इंदिरा गांधी विश्वविद्यालय'}, city:{en:'Meerpur, Rewari',hi:'मीरपुर, रेवाड़ी'}, region:'hry', type:'uni', exam:'CUET / merit', url:'https://igu.ac.in' },
 { n:{en:'University of Health Sciences / PGIMS',hi:'स्वास्थ्य विज्ञान विश्वविद्यालय / PGIMS'}, city:{en:'Rohtak',hi:'रोहतक'}, region:'hry', type:'med', exam:'NEET-UG / DMER counselling', url:'https://uhsr.ac.in' },
 { n:{en:'NDRI — National Dairy Research Institute',hi:'NDRI — राष्ट्रीय डेयरी अनुसंधान संस्थान'}, city:{en:'Karnal',hi:'करनाल'}, region:'hry', type:'agri', exam:'CUET-UG (ICAR) / NDRI test', url:'https://ndri.res.in' },
 { n:{en:'CCS Haryana Agricultural University',hi:'चौ. चरण सिंह हरियाणा कृषि विश्वविद्यालय'}, city:{en:'Hisar',hi:'हिसार'}, region:'hry', type:'agri', exam:'CUET-UG (ICAR)', url:'https://www.hau.ac.in' },
 { n:{en:'Government Polytechnics of Haryana',hi:'हरियाणा के राजकीय पॉलिटेक्निक'}, city:{en:'Across Haryana',hi:'हरियाणा भर में'}, region:'hry', type:'other', exam:'HSTES entrance', url:'https://hstes.org.in' },
 { n:{en:'Government ITIs of Haryana',hi:'हरियाणा के राजकीय ITI'}, city:{en:'Across Haryana',hi:'हरियाणा भर में'}, region:'hry', type:'other', exam:'Merit (online)', url:'https://itiharyana.gov.in' },
 { n:{en:'Haryana Govt. Colleges (incl. Karnal district)',hi:'हरियाणा के राजकीय महाविद्यालय (करनाल सहित)'}, city:{en:'Across Haryana',hi:'हरियाणा भर में'}, region:'hry', type:'uni', exam:'Merit / CUET (online portal)', url:'https://admissions.highereduhry.ac.in' },
 /* ---- India ---- */
 { n:{en:'IIT Delhi',hi:'IIT दिल्ली'}, city:{en:'New Delhi',hi:'नई दिल्ली'}, region:'ind', type:'eng', exam:'JEE Advanced / JoSAA', url:'https://home.iitd.ac.in' },
 { n:{en:'IIT Bombay',hi:'IIT मुंबई'}, city:{en:'Mumbai',hi:'मुंबई'}, region:'ind', type:'eng', exam:'JEE Advanced / JoSAA', url:'https://www.iitb.ac.in' },
 { n:{en:'IIT Madras',hi:'IIT मद्रास'}, city:{en:'Chennai',hi:'चेन्नई'}, region:'ind', type:'eng', exam:'JEE Advanced / JoSAA', url:'https://www.iitm.ac.in' },
 { n:{en:'IIT Roorkee',hi:'IIT रुड़की'}, city:{en:'Roorkee',hi:'रुड़की'}, region:'ind', type:'eng', exam:'JEE Advanced / JoSAA', url:'https://www.iitr.ac.in' },
 { n:{en:'Punjab Engineering College',hi:'पंजाब इंजीनियरिंग कॉलेज'}, city:{en:'Chandigarh',hi:'चंडीगढ़'}, region:'ind', type:'eng', exam:'JEE Main / JoSAA', url:'https://pec.ac.in' },
 { n:{en:'IISc Bengaluru',hi:'IISc बेंगलुरु'}, city:{en:'Bengaluru',hi:'बेंगलुरु'}, region:'ind', type:'sci', exam:'JEE / NEET / KVPY-linked / CUET*', url:'https://iisc.ac.in' },
 { n:{en:'IISER Mohali',hi:'IISER मोहाली'}, city:{en:'Mohali',hi:'मोहाली'}, region:'ind', type:'sci', exam:'IISER Aptitude Test / JEE', url:'https://www.iisermohali.ac.in' },
 { n:{en:'Indian Statistical Institute',hi:'भारतीय सांख्यिकी संस्थान'}, city:{en:'Kolkata / Delhi',hi:'कोलकाता / दिल्ली'}, region:'ind', type:'sci', exam:'ISI admission test', url:'https://www.isical.ac.in' },
 { n:{en:'AIIMS Delhi',hi:'AIIMS दिल्ली'}, city:{en:'New Delhi',hi:'नई दिल्ली'}, region:'ind', type:'med', exam:'NEET-UG', url:'https://www.aiims.edu' },
 { n:{en:'PGIMER Chandigarh',hi:'PGIMER चंडीगढ़'}, city:{en:'Chandigarh',hi:'चंडीगढ़'}, region:'ind', type:'med', exam:'NEET (PG) / nursing & allied tests', url:'https://pgimer.edu.in' },
 { n:{en:'Armed Forces Medical College',hi:'सशस्त्र बल चिकित्सा महाविद्यालय'}, city:{en:'Pune',hi:'पुणे'}, region:'ind', type:'med', exam:'NEET-UG', url:'https://afmc.nic.in' },
 { n:{en:'University of Delhi',hi:'दिल्ली विश्वविद्यालय'}, city:{en:'New Delhi',hi:'नई दिल्ली'}, region:'ind', type:'uni', exam:'CUET-UG', url:'https://www.du.ac.in' },
 { n:{en:'Banaras Hindu University',hi:'काशी हिंदू विश्वविद्यालय'}, city:{en:'Varanasi',hi:'वाराणसी'}, region:'ind', type:'uni', exam:'CUET-UG', url:'https://www.bhu.ac.in' },
 { n:{en:'Jawaharlal Nehru University',hi:'जवाहरलाल नेहरू विश्वविद्यालय'}, city:{en:'New Delhi',hi:'नई दिल्ली'}, region:'ind', type:'uni', exam:'CUET-UG', url:'https://www.jnu.ac.in' },
 { n:{en:'Panjab University',hi:'पंजाब विश्वविद्यालय'}, city:{en:'Chandigarh',hi:'चंडीगढ़'}, region:'ind', type:'uni', exam:'CUET-UG / PU test', url:'https://puchd.ac.in' },
 { n:{en:'IIM Ahmedabad',hi:'IIM अहमदाबाद'}, city:{en:'Ahmedabad',hi:'अहमदाबाद'}, region:'ind', type:'mgmt', exam:'CAT / IPMAT', url:'https://www.iima.ac.in' },
 { n:{en:'NLSIU Bengaluru',hi:'NLSIU बेंगलुरु'}, city:{en:'Bengaluru',hi:'बेंगलुरु'}, region:'ind', type:'law', exam:'CLAT', url:'https://www.nls.ac.in' },
 { n:{en:'National Law University Delhi',hi:'राष्ट्रीय विधि विश्वविद्यालय दिल्ली'}, city:{en:'New Delhi',hi:'नई दिल्ली'}, region:'ind', type:'law', exam:'AILET', url:'https://nludelhi.ac.in' },
 { n:{en:'National Institute of Design',hi:'राष्ट्रीय डिज़ाइन संस्थान'}, city:{en:'Ahmedabad & others',hi:'अहमदाबाद व अन्य'}, region:'ind', type:'design', exam:'NID DAT', url:'https://www.nid.edu' },
 { n:{en:'NIFT (fashion & design)',hi:'NIFT (फ़ैशन व डिज़ाइन)'}, city:{en:'Delhi, Kangra & others',hi:'दिल्ली, कांगड़ा व अन्य'}, region:'ind', type:'design', exam:'NIFT entrance', url:'https://www.nift.ac.in' },
 { n:{en:'Indian Institute of Mass Communication',hi:'भारतीय जनसंचार संस्थान'}, city:{en:'New Delhi & others',hi:'नई दिल्ली व अन्य'}, region:'ind', type:'design', exam:'IIMC entrance', url:'https://iimc.gov.in' },
 { n:{en:'Institutes of Hotel Management (NCHM)',hi:'होटल प्रबंधन संस्थान (NCHM)'}, city:{en:'Pusa Delhi & many cities',hi:'पूसा दिल्ली व कई शहर'}, region:'ind', type:'design', exam:'NCHM JEE', url:'https://nchm.nic.in' },
 { n:{en:'IARI (ICAR) Pusa',hi:'IARI (ICAR) पूसा'}, city:{en:'New Delhi',hi:'नई दिल्ली'}, region:'ind', type:'agri', exam:'CUET / ICAR', url:'https://www.iari.res.in' },
 { n:{en:'LNIPE (sports education)',hi:'LNIPE (खेल शिक्षा)'}, city:{en:'Gwalior',hi:'ग्वालियर'}, region:'ind', type:'other', exam:'LNIPE entrance', url:'https://lnipe.edu.in' }
];


/* Reference data section 06. */

/* SCHOLARSHIPS — first 8 rows follow the Patrika (page 37). Last 2 are additions: verify before publishing.
   tags: all | girls | sc | bc | disabled | merit | income | stem | loan | inst
   from: lowest class the scheme applies to (8, 9, 11, 12) */
window.SCHOLARSHIPS = [
 { id:'nsp', from:9, tags:['all','income','merit'], url:'https://scholarships.gov.in', site:'scholarships.gov.in',
   name:{en:'National Scholarship Portal (NSP)', hi:'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)'},
   who:{en:'Pre/post-matric, merit-cum-means and most Centre-run scholarships — one portal for all.', hi:'प्री/पोस्ट-मैट्रिक, मेरिट-कम-मीन्स समेत केंद्र की अधिकांश छात्रवृत्तियाँ — एक ही पोर्टल।'} },
 { id:'hry-post', from:11, tags:['sc','bc','income'], url:'https://saralharyana.gov.in', site:'saralharyana.gov.in',
   name:{en:'Haryana Post-Matric Scholarship', hi:'हरियाणा पोस्ट-मैट्रिक छात्रवृत्ति'},
   who:{en:'SC / BC and other eligible category students (through the state portal).', hi:'SC/BC व पात्र वर्गों के विद्यार्थी (राज्य पोर्टल से)।'} },
 { id:'csss', from:12, tags:['merit','income'], url:'https://scholarships.gov.in', site:'scholarships.gov.in',
   name:{en:'PM-USP / CSSS', hi:'PM-USP / CSSS'},
   who:{en:'Meritorious Class 12 students going to college (income limit applies).', hi:'12वीं के मेधावी विद्यार्थियों को कॉलेज-छात्रवृत्ति (आय-सीमा लागू)।'} },
 { id:'inspire', from:12, tags:['merit','stem'], url:'https://online-inspire.gov.in', site:'online-inspire.gov.in',
   name:{en:'INSPIRE (SHE)', hi:'INSPIRE (SHE)'},
   who:{en:'Top Class 12 students pursuing B.Sc / BS (basic sciences) — up to ₹80,000 per year.', hi:'12वीं के शीर्ष विद्यार्थी जो B.Sc/BS (बेसिक साइंस) पढ़ें — ₹80,000/वर्ष तक।'} },
 { id:'pragati', from:12, tags:['girls','stem'], url:'https://www.aicte-india.org', site:'aicte-india.org',
   name:{en:'AICTE Pragati (for girls)', hi:'AICTE प्रगति (छात्राएँ)'},
   who:{en:'Girls in technical degree / diploma programmes.', hi:'तकनीकी डिग्री/डिप्लोमा की छात्राओं हेतु।'} },
 { id:'vidyalaxmi', from:12, tags:['loan','all'], url:'https://www.vidyalakshmi.co.in', site:'vidyalakshmi.co.in',
   name:{en:'PM Vidyalaxmi / Vidya Lakshmi', hi:'PM विद्यालक्ष्मी / विद्या लक्ष्मी'},
   who:{en:'Collateral-free education loan with interest support for higher education; one common portal for many banks.', hi:'उच्च शिक्षा हेतु बिना गारंटी शिक्षा-ऋण व ब्याज-सहायता; बैंकों का साझा पोर्टल।'} },
 { id:'nmms', from:8, tags:['merit','income'], url:'https://scholarships.gov.in', site:'scholarships.gov.in',
   name:{en:'National Means-cum-Merit (NMMS)', hi:'राष्ट्रीय मीन्स-कम-मेरिट (NMMS)'},
   who:{en:'Exam in Class 8 → scholarship for Classes 9–12.', hi:'कक्षा 8 में परीक्षा → कक्षा 9–12 तक छात्रवृत्ति।'} },
 { id:'inst', from:12, tags:['inst','income'], url:'', site:'',
   name:{en:'Institute\'s own aid', hi:'संस्थानों की अपनी सहायता'},
   who:{en:'Fee waivers at IITs / NITs, central universities (income-based), KVPY-converted schemes etc. — ask the institute.', hi:'IIT/NIT, केंद्रीय विश्वविद्यालयों में फ़ीस-माफ़ी (आय-आधारित), KVPY-रूपांतरित योजनाएँ आदि — संबंधित संस्थान।'} },
 /* additions (not in the Patrika) */
 { id:'yasasvi', from:9, tags:['bc','income'], url:'https://scholarships.gov.in', site:'scholarships.gov.in',
   name:{en:'PM YASASVI (OBC / EBC / DNT)', hi:'PM यशस्वी (OBC / EBC / DNT)'},
   who:{en:'Students of OBC, EBC and denotified tribes — school and post-school levels, via NSP.', hi:'OBC, EBC व विमुक्त जनजातियों के विद्यार्थी — स्कूल व स्कूल-पश्चात स्तर, NSP के माध्यम से।'} },
 { id:'saksham', from:12, tags:['disabled','stem'], url:'https://www.aicte-india.org', site:'aicte-india.org',
   name:{en:'AICTE Saksham (differently-abled)', hi:'AICTE सक्षम (दिव्यांग)'},
   who:{en:'Differently-abled students in AICTE-approved technical programmes.', hi:'AICTE-मान्य तकनीकी पाठ्यक्रमों में दिव्यांग विद्यार्थी।'} }
];
window.SCH_RULES = {
 en:['Keep documents ready: family ID, income / caste certificate, bank account (Aadhaar-linked), marksheets.',
     'Do not wait for the last date — portals slow down at the end.',
     'After applying, school / institute-level verification must be completed.',
     'Anyone asking money in the name of a scholarship is a fraud — government portals charge no fee.'],
 hi:['दस्तावेज़ तैयार रखें: परिवार पहचान-पत्र, आय/जाति प्रमाणपत्र, बैंक खाता (आधार-लिंक), अंक-तालिकाएँ।',
     'अंतिम तिथि का इंतज़ार न करें — पोर्टल अंत में धीमे चलते हैं।',
     'आवेदन के बाद स्कूल/संस्थान-स्तर का सत्यापन ज़रूर पूरा कराएँ।',
     'छात्रवृत्ति के नाम पर पैसे माँगने वाला हर व्यक्ति/वेबसाइट फ़र्ज़ी है — सरकारी पोर्टल कोई शुल्क नहीं लेते।']
};


/* Reference data section 07. */

/* EXAM CALENDAR — from the Patrika (page 39). m = months (1-12) when the exam usually happens ([] = year-round) */
window.CALENDAR = [
 { m:[1],   exam:{en:'JEE Main (Session 1)', hi:'JEE Main (सत्र-1)'}, apply:{en:'Oct–Nov', hi:'अक्टू–नवं'}, site:[['jeemain.nta.nic.in','https://jeemain.nta.nic.in']] },
 { m:[2,3], exam:{en:'Board exams (HBSE / CBSE)', hi:'बोर्ड परीक्षाएँ (HBSE / CBSE)'}, apply:{en:'—', hi:'—'}, site:[['bseh.org.in','https://bseh.org.in']] },
 { m:[4],   exam:{en:'JEE Main (Session 2), NDA-I', hi:'JEE Main (सत्र-2), NDA-I'}, apply:{en:'Feb–Mar / Dec–Jan', hi:'फ़र–मार्च / दिसं–जन'}, site:[['nta.ac.in','https://nta.ac.in'],['upsc.gov.in','https://upsc.gov.in']] },
 { m:[5],   exam:{en:'NEET-UG, CUET-UG', hi:'NEET-UG, CUET-UG'}, apply:{en:'Feb–Mar', hi:'फ़र–मार्च'}, site:[['neet.nta.nic.in','https://neet.nta.nic.in'],['cuet.nta.nic.in','https://cuet.nta.nic.in']] },
 { m:[5,6], exam:{en:'JEE Advanced; CA Foundation; Agniveer CEE', hi:'JEE Advanced; CA Foundation; अग्निवीर CEE'}, apply:{en:'—', hi:'—'}, site:[['jeeadv.ac.in','https://jeeadv.ac.in'],['icai.org','https://www.icai.org']] },
 { m:[6,7], exam:{en:'Counselling: JoSAA, HSTES, DMER, higher-education portal', hi:'काउंसलिंग: JoSAA, HSTES, DMER, उच्च शिक्षा पोर्टल'}, apply:{en:'—', hi:'—'}, site:[['josaa.nic.in','https://josaa.nic.in']] },
 { m:[8,9], exam:{en:'NDA-II; scholarship portals open', hi:'NDA-II; छात्रवृत्ति पोर्टल खुलते हैं'}, apply:{en:'Mar–Jun', hi:'मार्च–जून'}, site:[['upsc.gov.in','https://upsc.gov.in'],['scholarships.gov.in','https://scholarships.gov.in']] },
 { m:[10,11], exam:{en:'CLAT (next session); Haryana CET (as notified)', hi:'CLAT (अगले सत्र हेतु); हरियाणा CET (अधिसूचना-अनुसार)'}, apply:{en:'Jul–Oct', hi:'जुलाई–अक्टू'}, site:[['consortiumofnlus.ac.in','https://consortiumofnlus.ac.in'],['hssc.gov.in','https://hssc.gov.in']] },
 { m:[12],  exam:{en:'NID DAT / UCEED (Jan); IPMAT, Chakr begin', hi:'NID-DAT / UCEED (जन); IPMAT, चक्र आरंभ'}, apply:{en:'Oct–Nov', hi:'अक्टू–नवं'}, site:[['nid.edu','https://nid.edu'],['uceed.iitb.ac.in','https://uceed.iitb.ac.in']] },
 { m:[],    exam:{en:'SSC / RRB / HSSC recruitment, SWAYAM sessions, apprenticeships', hi:'SSC / RRB / HSSC भर्तियाँ, SWAYAM सत्र, अप्रेंटिसशिप'}, apply:{en:'As notified', hi:'अधिसूचना-अनुसार'}, site:[['ssc.gov.in','https://ssc.gov.in']] }
];
window.TIMELINE = [
 { t:{en:'Class 9–10', hi:'कक्षा 9–10'}, d:{en:'Take talent-search tests like NMMS and NTSE; discover your interests.', hi:'NMMS, NTSE जैसी प्रतिभा-खोज परीक्षाएँ दें; रुचियाँ पहचानें।'} },
 { t:{en:'Class 11', hi:'कक्षा 11'}, d:{en:'Choose your target exam; make NCERT strong.', hi:'लक्ष्य-परीक्षा चुनें; NCERT मज़बूत करें।'} },
 { t:{en:'Class 12 (Jul–Dec)', hi:'कक्षा 12 (जुलाई–दिसं)'}, d:{en:'Watch application dates; Board + entrance preparation together.', hi:'आवेदन-तिथियों पर नज़र; बोर्ड + प्रवेश-परीक्षा साथ।'} },
 { t:{en:'Class 12 (Jan–Jun)', hi:'कक्षा 12 (जन–जून)'}, d:{en:'Exams and counselling — keep your documents ready.', hi:'परीक्षाएँ व काउंसलिंग — दस्तावेज़ तैयार रखें।'} }
];


/* Reference data section 08. */

/* GOVERNMENT LINKS — Patrika page 56 + a few more. g = group */
window.LINKS = [
 { g:'exam',  name:{en:'NTA — JEE / NEET / CUET', hi:'NTA — JEE / NEET / CUET'}, url:'https://nta.ac.in', ico:'📝' },
 { g:'exam',  name:{en:'CUET-UG (university entrance)', hi:'CUET-UG (विश्वविद्यालय प्रवेश)'}, url:'https://cuet.nta.nic.in', ico:'🎓' },
 { g:'exam',  name:{en:'JoSAA (IIT / NIT counselling)', hi:'JoSAA (IIT / NIT काउंसलिंग)'}, url:'https://josaa.nic.in', ico:'🏫' },
 { g:'exam',  name:{en:'HSTES — Polytechnic / B.Tech Haryana', hi:'HSTES — पॉलिटेक्निक / B.Tech हरियाणा'}, url:'https://hstes.org.in', ico:'🏭' },
 { g:'exam',  name:{en:'Haryana College Admissions', hi:'हरियाणा कॉलेज दाख़िला'}, url:'https://admissions.highereduhry.ac.in', ico:'🏛️' },
 { g:'exam',  name:{en:'BSEH — Haryana Board', hi:'BSEH — हरियाणा बोर्ड'}, url:'https://bseh.org.in', ico:'📚' },
 { g:'exam',  name:{en:'CLAT (Law)', hi:'CLAT (लॉ)'}, url:'https://consortiumofnlus.ac.in', ico:'⚖️' },
 { g:'job',   name:{en:'UPSC (NDA / CDS / Civil Services)', hi:'UPSC (NDA / CDS / सिविल सेवा)'}, url:'https://upsc.gov.in', ico:'🏛️' },
 { g:'job',   name:{en:'HPSC (HCS etc.)', hi:'HPSC (HCS आदि)'}, url:'https://hpsc.gov.in', ico:'🏛️' },
 { g:'job',   name:{en:'SSC (Central recruitment)', hi:'SSC (केंद्र की भर्तियाँ)'}, url:'https://ssc.gov.in', ico:'📋' },
 { g:'job',   name:{en:'HSSC — CET & recruitment', hi:'HSSC — CET व भर्तियाँ'}, url:'https://hssc.gov.in', ico:'📋' },
 { g:'job',   name:{en:'HRex — Haryana employment registration', hi:'HRex — रोज़गार पंजीकरण (हरियाणा)'}, url:'https://hrex.gov.in', ico:'🧾' },
 { g:'job',   name:{en:'National Career Service (NCS)', hi:'नेशनल करियर सर्विस (NCS)'}, url:'https://www.ncs.gov.in', ico:'🧭' },
 { g:'job',   name:{en:'Indian Army', hi:'भारतीय थलसेना'}, url:'https://joinindianarmy.nic.in', ico:'🎖️' },
 { g:'job',   name:{en:'Indian Navy', hi:'भारतीय नौसेना'}, url:'https://joinindiannavy.gov.in', ico:'⚓' },
 { g:'job',   name:{en:'Indian Air Force (Agniveer Vayu)', hi:'वायुसेना (अग्निवीर वायु)'}, url:'https://agnipathvayu.cdac.in', ico:'✈️' },
 { g:'learn', name:{en:'SWAYAM — free online courses', hi:'SWAYAM — मुफ़्त ऑनलाइन कोर्स'}, url:'https://swayam.gov.in', ico:'💻' },
 { g:'learn', name:{en:'Skill India Digital', hi:'स्किल इंडिया डिजिटल'}, url:'https://skillindiadigital.gov.in', ico:'🛠️' },
 { g:'learn', name:{en:'Apprenticeship India', hi:'अप्रेंटिसशिप इंडिया'}, url:'https://apprenticeshipindia.gov.in', ico:'🔧' },
 { g:'learn', name:{en:'DIKSHA — NCERT learning', hi:'DIKSHA — NCERT अध्ययन-सामग्री'}, url:'https://diksha.gov.in', ico:'📖' },
 { g:'learn', name:{en:'Digital Sky (Drone)', hi:'डिजिटल स्काई (ड्रोन)'}, url:'https://digitalsky.dgca.gov.in', ico:'🚁' },
 { g:'learn', name:{en:'CA / CS / CMA — ICAI', hi:'CA / CS / CMA — ICAI'}, url:'https://www.icai.org', ico:'📊' },
 { g:'money', name:{en:'National Scholarship Portal', hi:'राष्ट्रीय छात्रवृत्ति पोर्टल'}, url:'https://scholarships.gov.in', ico:'🎁' },
 { g:'money', name:{en:'Saral Haryana (state schemes)', hi:'सरल हरियाणा (राज्य योजनाएँ)'}, url:'https://saralharyana.gov.in', ico:'🧾' },
 { g:'money', name:{en:'Vidya Lakshmi — education loan', hi:'विद्या लक्ष्मी — शिक्षा-ऋण'}, url:'https://www.vidyalakshmi.co.in', ico:'🏦' },
 { g:'money', name:{en:'INSPIRE-SHE', hi:'INSPIRE-SHE'}, url:'https://online-inspire.gov.in', ico:'🔬' },
 { g:'money', name:{en:'AICTE', hi:'AICTE'}, url:'https://www.aicte-india.org', ico:'🏫' },
 { g:'money', name:{en:'DigiLocker — keep documents safe', hi:'डिजिलॉकर — दस्तावेज़ सुरक्षित रखें'}, url:'https://www.digilocker.gov.in', ico:'🔐' }
];


/* Reference data section 09. */

/* =====================================================================
   ASSESSMENT CONTENT
   1. Interests  – Holland RIASEC (3 statements × 6 types = 18 items, 1–5 scale)
   2. Aptitude   – 8 quick questions: numerical, logical, verbal, spatial
   3. Learning   – 4 questions (visual / auditory / read-write / hands-on)  → study tips only
   4. Situation  – economic & personal context (NOT scored as ability; used to adapt the advice)
   ===================================================================== */
window.RIASEC = {
 R:{ c:'#e0701b', name:{en:'Realistic — Doer',hi:'यथार्थवादी — करने वाला'}, d:{en:'You like hands-on work with tools, machines, nature or sports.',hi:'आपको औज़ारों, मशीनों, प्रकृति या खेल के साथ हाथ से काम करना पसंद है।'} },
 I:{ c:'#2b6cd4', name:{en:'Investigative — Thinker',hi:'अन्वेषी — सोचने वाला'}, d:{en:'You like to understand how things work, solve problems and research.',hi:'आपको चीज़ें कैसे काम करती हैं समझना, समस्याएँ सुलझाना और शोध करना पसंद है।'} },
 A:{ c:'#b0357d', name:{en:'Artistic — Creator',hi:'कलात्मक — रचनाकार'}, d:{en:'You like creating — art, writing, music, design, new ideas.',hi:'आपको कुछ रचना पसंद है — कला, लेखन, संगीत, डिज़ाइन, नए विचार।'} },
 S:{ c:'#16947f', name:{en:'Social — Helper',hi:'सामाजिक — मददगार'}, d:{en:'You like teaching, caring for and working with people.',hi:'आपको लोगों को सिखाना, उनकी देखभाल करना और उनके साथ काम करना पसंद है।'} },
 E:{ c:'#d89114', name:{en:'Enterprising — Leader',hi:'उद्यमी — नेतृत्वकर्ता'}, d:{en:'You like leading, persuading, taking risks and starting things.',hi:'आपको नेतृत्व करना, मनाना, जोखिम लेना और नई शुरुआत करना पसंद है।'} },
 C:{ c:'#5b6b8c', name:{en:'Conventional — Organiser',hi:'व्यवस्थित — संयोजक'}, d:{en:'You like order, numbers, records and clear procedures.',hi:'आपको व्यवस्था, संख्याएँ, रिकॉर्ड और स्पष्ट प्रक्रियाएँ पसंद हैं।'} }
};
window.INTEREST_ITEMS = [
 ['R',{en:'Repairing a bike, fan or mobile phone',hi:'साइकिल, पंखा या मोबाइल की मरम्मत करना'}],
 ['I',{en:'Doing experiments to find out why something happens',hi:'प्रयोग करके पता लगाना कि कोई चीज़ क्यों होती है'}],
 ['A',{en:'Drawing, designing or making videos',hi:'चित्र बनाना, डिज़ाइन करना या वीडियो बनाना'}],
 ['S',{en:'Helping classmates understand a lesson',hi:'सहपाठियों को पाठ समझाने में मदद करना'}],
 ['E',{en:'Leading a team or standing for a school election',hi:'टीम का नेतृत्व करना या स्कूल चुनाव लड़ना'}],
 ['C',{en:'Keeping accounts, records or files neat and correct',hi:'हिसाब, रिकॉर्ड या फ़ाइलें साफ़ और सही रखना'}],
 ['R',{en:'Working outdoors — farm, workshop, sports ground',hi:'खुले में काम करना — खेत, वर्कशॉप, खेल का मैदान'}],
 ['I',{en:'Solving tough maths or logic puzzles',hi:'कठिन गणित या तर्क की पहेलियाँ सुलझाना'}],
 ['A',{en:'Writing stories, poems or songs',hi:'कहानी, कविता या गीत लिखना'}],
 ['S',{en:'Caring for sick or elderly people',hi:'बीमार या बुज़ुर्ग लोगों की देखभाल करना'}],
 ['E',{en:'Starting a small business and selling things',hi:'छोटा कारोबार शुरू करके सामान बेचना'}],
 ['C',{en:'Organising data in a spreadsheet or register',hi:'स्प्रेडशीट या रजिस्टर में डेटा व्यवस्थित करना'}],
 ['R',{en:'Operating machines, vehicles, drones or electrical equipment',hi:'मशीन, वाहन, ड्रोन या बिजली के उपकरण चलाना'}],
 ['I',{en:'Reading about science discoveries and new technology',hi:'विज्ञान की खोजों और नई तकनीक के बारे में पढ़ना'}],
 ['A',{en:'Acting, dancing or playing music in front of people',hi:'लोगों के सामने अभिनय, नृत्य या संगीत प्रस्तुत करना'}],
 ['S',{en:'Volunteering for village or community work',hi:'गाँव या समाज के काम में स्वयंसेवा करना'}],
 ['E',{en:'Convincing others to accept my idea',hi:'दूसरों को अपने विचार पर राज़ी करना'}],
 ['C',{en:'Following clear rules and schedules to finish a task',hi:'स्पष्ट नियमों और समय-सारणी से काम पूरा करना'}]
];
/* a = index of the correct option; k = skill area */
window.APTITUDE_ITEMS = [
 { k:'num', q:{en:'What is 15% of 240?',hi:'240 का 15% कितना होता है?'}, o:[{en:'24',hi:'24'},{en:'30',hi:'30'},{en:'36',hi:'36'},{en:'40',hi:'40'}], a:2 },
 { k:'num', q:{en:'A ₹400 shirt is sold for ₹350. What is the discount percentage?',hi:'₹400 की कमीज़ ₹350 में बिकी। छूट कितने प्रतिशत है?'}, o:[{en:'10%',hi:'10%'},{en:'12.5%',hi:'12.5%'},{en:'15%',hi:'15%'},{en:'20%',hi:'20%'}], a:1 },
 { k:'log', q:{en:'Find the next number: 2, 6, 12, 20, 30, ?',hi:'अगली संख्या बताइए: 2, 6, 12, 20, 30, ?'}, o:[{en:'36',hi:'36'},{en:'40',hi:'40'},{en:'42',hi:'42'},{en:'44',hi:'44'}], a:2 },
 { k:'log', q:{en:'Today is Friday. What day will it be after 10 days?',hi:'आज शुक्रवार है। 10 दिन बाद कौन सा दिन होगा?'}, o:[{en:'Sunday',hi:'रविवार'},{en:'Monday',hi:'सोमवार'},{en:'Tuesday',hi:'मंगलवार'},{en:'Wednesday',hi:'बुधवार'}], a:1 },
 { k:'verb', q:{en:'Book : Reading :: Fork : ?',hi:'किताब : पढ़ना :: काँटा (फ़ोर्क) : ?'}, o:[{en:'Cooking',hi:'पकाना'},{en:'Eating',hi:'खाना'},{en:'Writing',hi:'लिखना'},{en:'Cutting',hi:'काटना'}], a:1 },
 { k:'verb', q:{en:'Which word is closest in meaning to “abundant”?',hi:'“प्रचुर” का सबसे निकट अर्थ कौन सा है?'}, o:[{en:'Rare',hi:'दुर्लभ'},{en:'Plentiful',hi:'भरपूर'},{en:'Small',hi:'छोटा'},{en:'Costly',hi:'महँगा'}], a:1 },
 { k:'spa', q:{en:'Two gears touch each other. If gear A turns clockwise, gear B turns…',hi:'दो गियर आपस में जुड़े हैं। गियर A घड़ी की दिशा में घूमे तो गियर B…'}, o:[{en:'Clockwise',hi:'घड़ी की दिशा में'},{en:'Anticlockwise',hi:'घड़ी की उलटी दिशा में'},{en:'Does not move',hi:'नहीं घूमेगा'},{en:'Moves up and down',hi:'ऊपर-नीचे जाएगा'}], a:1 },
 { k:'spa', q:{en:'How many edges does a cube have?',hi:'एक घन (क्यूब) में कितनी कोरें (edges) होती हैं?'}, o:[{en:'6',hi:'6'},{en:'8',hi:'8'},{en:'12',hi:'12'},{en:'16',hi:'16'}], a:2 }
];
window.APTITUDE_NAMES = {
 num:{en:'Numbers',hi:'संख्या'}, log:{en:'Logic',hi:'तर्क'}, verb:{en:'Language',hi:'भाषा'}, spa:{en:'Spatial / Mechanical',hi:'स्थान / यांत्रिक'} };
/* learning-style items: 4 options mapped to V A R K */
window.LEARN_ITEMS = [
 { q:{en:'To learn something new, I prefer to…',hi:'कुछ नया सीखने के लिए मैं पसंद करता/करती हूँ…'}, o:[
   ['V',{en:'watch a video or diagram',hi:'वीडियो या चित्र/आरेख देखना'}],['A',{en:'listen to someone explain',hi:'किसी से समझाते हुए सुनना'}],['R',{en:'read notes or a book',hi:'नोट्स या किताब पढ़ना'}],['K',{en:'try it myself',hi:'खुद करके देखना'}] ] },
 { q:{en:'When I revise for exams, I…',hi:'परीक्षा की तैयारी में मैं…'}, o:[
   ['V',{en:'make charts and colour-code',hi:'चार्ट बनाता/बनाती हूँ और रंग भरता/भरती हूँ'}],['A',{en:'discuss with friends or recite aloud',hi:'दोस्तों से चर्चा करता/करती हूँ या ज़ोर से दोहराता/दोहराती हूँ'}],['R',{en:'write summaries again and again',hi:'बार-बार सार लिखता/लिखती हूँ'}],['K',{en:'solve practice problems / models',hi:'अभ्यास-प्रश्न / मॉडल हल करता/करती हूँ'}] ] },
 { q:{en:'To find a new place, I…',hi:'किसी नई जगह जाने के लिए मैं…'}, o:[
   ['V',{en:'look at a map',hi:'नक़्शा देखता/देखती हूँ'}],['A',{en:'ask someone for directions',hi:'किसी से रास्ता पूछता/पूछती हूँ'}],['R',{en:'read written directions',hi:'लिखे निर्देश पढ़ता/पढ़ती हूँ'}],['K',{en:'just go and figure it out',hi:'सीधे चल पड़ता/पड़ती हूँ और रास्ता खोज लेता/लेती हूँ'}] ] },
 { q:{en:'I remember best what I…',hi:'मुझे सबसे अच्छा याद रहता है जो मैं…'}, o:[
   ['V',{en:'saw',hi:'देखता/देखती हूँ'}],['A',{en:'heard',hi:'सुनता/सुनती हूँ'}],['R',{en:'read or wrote',hi:'पढ़ता/पढ़ती या लिखता/लिखती हूँ'}],['K',{en:'did with my hands',hi:'हाथ से करता/करती हूँ'}] ] }
];
window.LEARN_STYLES = {
 V:{ ico:'👁️', name:{en:'Visual learner',hi:'दृश्य शिक्षार्थी'}, tip:{en:'Use diagrams, mind-maps, colour-coding, educational videos (DIKSHA, SWAYAM).',hi:'आरेख, माइंड-मैप, रंग-कोडिंग, शैक्षिक वीडियो (DIKSHA, SWAYAM) अपनाएँ।'} },
 A:{ ico:'👂', name:{en:'Auditory learner',hi:'श्रवण शिक्षार्थी'}, tip:{en:'Study in groups, explain aloud, use audio lectures and podcasts.',hi:'समूह में पढ़ें, ज़ोर से समझाएँ, ऑडियो-व्याख्यान व पॉडकास्ट सुनें।'} },
 R:{ ico:'📖', name:{en:'Read / write learner',hi:'पठन-लेखन शिक्षार्थी'}, tip:{en:'Make your own notes, summaries and lists; NCERT books suit you well.',hi:'अपने नोट्स, सार व सूचियाँ बनाएँ; NCERT की किताबें आपके लिए उपयुक्त हैं।'} },
 K:{ ico:'🛠️', name:{en:'Hands-on learner',hi:'करके सीखने वाला'}, tip:{en:'Learn by doing: labs, projects, practice tests, internships, skill courses.',hi:'करके सीखें: प्रयोगशाला, प्रोजेक्ट, अभ्यास-परीक्षा, इंटर्नशिप, कौशल-कोर्स।'} }
};
/* Situation form. group = chip buttons. value is stored in profile[id] */
window.PROFILE_FIELDS = [
 { id:'cls', q:{en:'Which class are you in (or have passed)?',hi:'आप किस कक्षा में हैं (या उत्तीर्ण की है)?'}, o:[['10',{en:'Class 10',hi:'कक्षा 10'}],['12',{en:'Class 12',hi:'कक्षा 12'}]] },
 { id:'stream', q:{en:'Your Class 12 stream',hi:'आपकी 12वीं की स्ट्रीम'}, only:{cls:'12'}, o:[['pcm',{en:'Science PCM',hi:'विज्ञान PCM'}],['pcb',{en:'Science PCB',hi:'विज्ञान PCB'}],['commerce',{en:'Commerce',hi:'वाणिज्य'}],['arts',{en:'Arts',hi:'कला'}]] },
 { id:'gender', q:{en:'I am a…',hi:'मैं हूँ…'}, hint:{en:'Helps show girls-specific schemes.',hi:'छात्राओं की विशेष योजनाएँ दिखाने हेतु।'}, o:[['f',{en:'Girl',hi:'लड़की'}],['m',{en:'Boy',hi:'लड़का'}],['o',{en:'Prefer not to say',hi:'बताना नहीं चाहता/चाहती'}]] },
 { id:'cat', q:{en:'Category',hi:'वर्ग'}, hint:{en:'Only to match scholarships. Nothing is stored on any server.',hi:'केवल छात्रवृत्ति मिलान हेतु। कोई जानकारी सर्वर पर संग्रहीत नहीं होती।'}, o:[['gen',{en:'General',hi:'सामान्य'}],['ews',{en:'EWS',hi:'EWS'}],['bc',{en:'BC / OBC',hi:'BC / OBC'}],['sc',{en:'SC',hi:'SC'}],['st',{en:'ST / Other',hi:'ST / अन्य'}]] },
 { id:'dis', q:{en:'Do you have a disability (PwD)?',hi:'क्या आप दिव्यांग हैं?'}, o:[['n',{en:'No',hi:'नहीं'}],['y',{en:'Yes',hi:'हाँ'}]] },
 { id:'income', q:{en:'Approximate yearly family income',hi:'परिवार की अनुमानित वार्षिक आय'}, o:[['1',{en:'Below ₹1 lakh',hi:'₹1 लाख से कम'}],['2',{en:'₹1 – 2.5 lakh',hi:'₹1 – 2.5 लाख'}],['3',{en:'₹2.5 – 8 lakh',hi:'₹2.5 – 8 लाख'}],['4',{en:'Above ₹8 lakh',hi:'₹8 लाख से अधिक'}]] },
 { id:'earn', q:{en:'How soon do you need to start earning?',hi:'आपको कमाई कब तक शुरू करनी है?'}, o:[['soon',{en:'Within 1–2 years',hi:'1–2 वर्ष में'}],['mid',{en:'In 3–4 years',hi:'3–4 वर्ष में'}],['long',{en:'I can study 5+ years',hi:'मैं 5+ वर्ष पढ़ सकता/सकती हूँ'}]] },
 { id:'away', q:{en:'Can you study away from home?',hi:'क्या आप घर से दूर पढ़ सकते हैं?'}, o:[['yes',{en:'Yes, anywhere in India',hi:'हाँ, भारत में कहीं भी'}],['state',{en:'Within Haryana / nearby',hi:'हरियाणा / आसपास'}],['no',{en:'Only near home',hi:'केवल घर के पास'}]] },
 { id:'loan', q:{en:'If needed, are you open to an education loan?',hi:'ज़रूरत हो तो क्या आप शिक्षा-ऋण लेने को तैयार हैं?'}, o:[['yes',{en:'Yes',hi:'हाँ'}],['maybe',{en:'Maybe',hi:'शायद'}],['no',{en:'No',hi:'नहीं'}]] },
 { id:'net', q:{en:'Internet & device at home',hi:'घर पर इंटरनेट व उपकरण'}, o:[['pc',{en:'Computer / laptop + internet',hi:'कंप्यूटर/लैपटॉप + इंटरनेट'}],['phone',{en:'Smartphone only',hi:'केवल स्मार्टफ़ोन'}],['none',{en:'Limited / none',hi:'सीमित / नहीं'}]] }
];

