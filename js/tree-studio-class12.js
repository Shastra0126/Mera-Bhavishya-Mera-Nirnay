/* Class 12 pathway content. Uses the shared bilingual helpers from tree-studio-data.js. */
(function () {
  'use strict';
  const P = window.TREE_DATA_HELPERS.P;
  const careerNode = window.TREE_DATA_HELPERS.careerNode;
  window.TREE_STUDIO.class12 = {
    root: P('After Class 12', 'कक्षा 12 के बाद'),
    rootShort: P('Choose a career direction', 'करियर की दिशा चुनें'),
    introduction: P('Class 12 opens several directions. Compare your stream, interests, course eligibility, admission route, cost and long-term growth before choosing.', 'कक्षा 12 के बाद कई दिशाएँ खुलती हैं। चयन से पहले अपनी स्ट्रीम, रुचि, कोर्स पात्रता, प्रवेश मार्ग, ख़र्च और दीर्घकालीन विकास की तुलना करें।'),
    branches: [
      {
        id: 'c12-science', name: P('Science & Technology', 'विज्ञान व तकनीक'), short: P('PCM · PCB · PCMB', 'PCM · PCB · PCMB'), icon: 'flask', color: 'blue',
        description: P('Science includes engineering, computing, medicine, health, research, agriculture and space-related study. Your subjects determine which doors are open.', 'विज्ञान में इंजीनियरिंग, कंप्यूटिंग, चिकित्सा, स्वास्थ्य, शोध, कृषि और अंतरिक्ष संबंधी पढ़ाई शामिल हैं। आपके विषय तय करते हैं कि कौन-से विकल्प खुले हैं।'),
        ideal: P(['Students who enjoy scientific questions, mathematics, experiments or living systems.', 'Students ready for sustained study, laboratory work or technical problem-solving.'], ['वैज्ञानिक प्रश्न, गणित, प्रयोग या जीवित प्रणालियों में रुचि रखने वाले विद्यार्थी।', 'लगातार पढ़ाई, प्रयोगशाला या तकनीकी समस्या-समाधान के लिए तैयार विद्यार्थी।']),
        subjects: P(['PCM: engineering, architecture, computing and physical sciences', 'PCB: medicine, nursing, pharmacy and life sciences', 'PCMB or eligible combinations: wider science options'], ['PCM: इंजीनियरिंग, आर्किटेक्चर, कंप्यूटिंग व भौतिक विज्ञान', 'PCB: चिकित्सा, नर्सिंग, फ़ार्मेसी व जीव-विज्ञान', 'PCMB या पात्र संयोजन: विज्ञान के व्यापक विकल्प']),
        eligibility: P('Class 12 with the subject combination required by the chosen course. Professional courses may have age, entrance and counselling rules.', 'चुने हुए कोर्स के अनुसार विषय-संयोजन के साथ 12वीं। व्यावसायिक कोर्सों में आयु, प्रवेश-परीक्षा व काउंसलिंग नियम हो सकते हैं।'),
        admission: P('Routes can include JEE, NEET, CUET, NATA or institute/state counselling. Verify the current official information bulletin.', 'JEE, NEET, CUET, NATA या संस्थान/राज्य काउंसलिंग जैसे मार्ग हो सकते हैं। वर्तमान आधिकारिक सूचना-पुस्तिका जाँचें।'),
        next: P(['Separate PCM, PCB and any-stream options clearly.', 'Compare the course curriculum, total cost and admission calendar.', 'Keep a suitable Plan B in the same broad field.'], ['PCM, PCB और किसी भी स्ट्रीम वाले विकल्प स्पष्ट रूप से अलग करें।', 'कोर्स पाठ्यक्रम, कुल ख़र्च और प्रवेश कैलेंडर की तुलना करें।', 'इसी व्यापक क्षेत्र में उपयुक्त प्लान B रखें।']),
        questions: P(['Do I enjoy the actual subjects and daily work, or only the career title?', 'Which entrance and subject combination does the course require?', 'What are the government and private options within my budget?'], ['क्या मुझे वास्तविक विषय और दैनिक काम पसंद है या केवल करियर का नाम?', 'कोर्स के लिए कौन-सी प्रवेश-परीक्षा और विषय-संयोजन आवश्यक है?', 'मेरे बजट में सरकारी और निजी विकल्प क्या हैं?']),
        ai: P('AI is transforming science and technology. Mathematics, computing, domain knowledge, experimentation and ethical use of AI create stronger profiles.', 'एआई विज्ञान व तकनीक को बदल रहा है। गणित, कंप्यूटिंग, विषय-ज्ञान, प्रयोग और एआई का नैतिक उपयोग मजबूत प्रोफ़ाइल बनाते हैं।'),
        careers: ['engineering', 'cs-ai', 'cyber', 'space', 'architecture', 'science-research', 'medicine', 'nursing', 'pharma', 'agri-dairy', 'ev-green', 'drone'],
        nodes: [
          careerNode('engineering', 'Engineering & AI', 'इंजीनियरिंग व एआई', 'B.Tech · AI · Technology', 'B.Tech · एआई · तकनीक', 'engineering'),
          careerNode('medicine', 'Medicine & Health', 'चिकित्सा व स्वास्थ्य', 'MBBS · BDS · AYUSH', 'MBBS · BDS · आयुष', 'health'),
          careerNode('science-research', 'Research & Space', 'शोध व अंतरिक्ष', 'Pure science · Aerospace', 'शुद्ध विज्ञान · एयरोस्पेस', 'research')
        ]
      },
      {
        id: 'c12-commerce', name: P('Commerce & Enterprise', 'वाणिज्य व उद्यमिता'), short: P('Accounts · Finance · Business', 'लेखा · वित्त · व्यवसाय'), icon: 'chart', color: 'green',
        description: P('Commerce and enterprise cover accounting, banking, finance, management, hospitality and self-employment. Several professional routes also accept students from other streams.', 'वाणिज्य व उद्यमिता में लेखा, बैंकिंग, वित्त, प्रबंधन, आतिथ्य और स्वरोज़गार शामिल हैं। कई व्यावसायिक मार्ग अन्य स्ट्रीम के विद्यार्थियों के लिए भी खुले हैं।'),
        ideal: P(['Students interested in money, markets, accounts, organisations or building a business.', 'Students comfortable with numbers, communication and practical decision-making.'], ['धन, बाज़ार, लेखा, संगठन या व्यवसाय बनाने में रुचि रखने वाले विद्यार्थी।', 'संख्याओं, संवाद और व्यावहारिक निर्णयों में सहज विद्यार्थी।']),
        subjects: P(['Accountancy, taxation, finance and business law', 'Economics, banking, management and entrepreneurship', 'Communication, digital tools and data interpretation'], ['लेखाशास्त्र, कराधान, वित्त और व्यवसाय विधि', 'अर्थशास्त्र, बैंकिंग, प्रबंधन और उद्यमिता', 'संवाद, डिजिटल उपकरण और डेटा व्याख्या']),
        eligibility: P('Class 12 pass. CA/CS routes and several degree courses may accept other streams; mathematics can be required or helpful for specific courses.', '12वीं उत्तीर्ण। CA/CS और कई डिग्री कोर्स अन्य स्ट्रीम से भी प्रवेश दे सकते हैं; कुछ कोर्सों में गणित आवश्यक या सहायक हो सकता है।'),
        admission: P('Check the relevant professional body, university, CUET or institute notice. Banking and management entrances may occur after graduation.', 'संबंधित व्यावसायिक संस्था, विश्वविद्यालय, CUET या संस्थान सूचना जाँचें। बैंकिंग और प्रबंधन की परीक्षाएँ स्नातक के बाद हो सकती हैं।'),
        next: P(['Compare CA/CS/CMA, B.Com, BBA, economics and entrepreneurship routes.', 'Inspect the full professional-course cost and training requirements.', 'Build spreadsheet, communication and basic financial-literacy skills.'], ['CA/CS/CMA, B.Com, BBA, अर्थशास्त्र और उद्यमिता मार्गों की तुलना करें।', 'व्यावसायिक कोर्स की पूरी लागत और प्रशिक्षण आवश्यकताएँ देखें।', 'स्प्रेडशीट, संवाद और बुनियादी वित्तीय साक्षरता कौशल बनाएँ।']),
        questions: P(['Do I like detailed financial work or leading people and projects?', 'Can I sustain the study and training required by a professional course?', 'Would I prefer employment, professional practice or my own enterprise?'], ['क्या मुझे विस्तृत वित्तीय काम पसंद है या लोगों व परियोजनाओं का नेतृत्व?', 'क्या मैं व्यावसायिक कोर्स की पढ़ाई और प्रशिक्षण लगातार कर सकता/सकती हूँ?', 'मैं नौकरी, व्यावसायिक अभ्यास या अपना उद्यम क्या पसंद करूँगा/करूँगी?']),
        ai: P('Automation handles routine transactions; interpretation, advisory ability, risk awareness, fintech and human business judgment are increasingly important.', 'ऑटोमेशन नियमित लेन-देन संभालता है; व्याख्या, सलाह देने की क्षमता, जोखिम समझ, फ़िनटेक और मानवीय व्यावसायिक निर्णय का महत्त्व बढ़ रहा है।'),
        careers: ['ca-cs', 'commerce-fin', 'management', 'hotel', 'entrepreneur'],
        nodes: [
          careerNode('ca-cs', 'CA, CS & CMA', 'CA, CS व CMA', 'Accounting · Compliance', 'लेखा · अनुपालन', 'calculator'),
          careerNode('commerce-fin', 'Banking & Finance', 'बैंकिंग व वित्त', 'B.Com · Banking · Fintech', 'B.Com · बैंकिंग · फ़िनटेक', 'bank'),
          careerNode('management', 'Management', 'प्रबंधन', 'BBA · IPM · Enterprise', 'BBA · IPM · उद्यम', 'briefcase')
        ]
      },
      {
        id: 'c12-arts', name: P('Arts, Law & Society', 'कला, विधि व समाज'), short: P('Humanities · Law · Public service', 'मानविकी · विधि · लोकसेवा'), icon: 'arts', color: 'gold',
        description: P('Humanities and creative fields lead to law, civil services, education, media, design, psychology and community work. Many courses accept students from more than one stream.', 'मानविकी व रचनात्मक क्षेत्र विधि, लोकसेवा, शिक्षा, मीडिया, डिज़ाइन, मनोविज्ञान और सामुदायिक कार्य की ओर ले जाते हैं। कई कोर्स एक से अधिक स्ट्रीम के विद्यार्थियों को स्वीकार करते हैं।'),
        ideal: P(['Students who enjoy society, language, ideas, people, justice or creative expression.', 'Students with strong reading, writing, discussion or portfolio-based skills.'], ['समाज, भाषा, विचार, लोग, न्याय या रचनात्मक अभिव्यक्ति में रुचि रखने वाले विद्यार्थी।', 'पढ़ने, लिखने, चर्चा या पोर्टफ़ोलियो आधारित कौशल रखने वाले विद्यार्थी।']),
        subjects: P(['Humanities, languages and social sciences', 'Law, governance and public-policy foundations', 'Media, education, psychology, design and performing arts'], ['मानविकी, भाषाएँ और सामाजिक विज्ञान', 'विधि, शासन और लोकनीति की नींव', 'मीडिया, शिक्षा, मनोविज्ञान, डिज़ाइन व प्रदर्शन कला']),
        eligibility: P('Class 12 pass. Specific subjects, entrance tests, portfolios, auditions or age rules may apply.', '12वीं उत्तीर्ण। विशेष विषय, प्रवेश-परीक्षा, पोर्टफ़ोलियो, ऑडिशन या आयु नियम लागू हो सकते हैं।'),
        admission: P('Depending on the course, routes may include CUET, CLAT, design tests, auditions, university admission or later recruitment examinations.', 'कोर्स के अनुसार CUET, CLAT, डिज़ाइन परीक्षा, ऑडिशन, विश्वविद्यालय प्रवेश या आगे की भर्ती परीक्षाएँ हो सकती हैं।'),
        next: P(['Connect each course with its actual work setting.', 'Build writing, speaking, research or portfolio evidence.', 'Plan a qualification that can also support an alternative career.'], ['हर कोर्स को उसके वास्तविक कार्यस्थल से जोड़ें।', 'लेखन, वक्तृत्व, शोध या पोर्टफ़ोलियो का प्रमाण बनाएँ।', 'ऐसी योग्यता की योजना बनाएँ जो वैकल्पिक करियर में भी सहायक हो।']),
        questions: P(['Do I enjoy sustained reading, writing, discussion or creative practice?', 'Does the course require an entrance, portfolio, audition or particular subject?', 'What qualification and experience will I need after the degree?'], ['क्या मुझे लगातार पढ़ना, लिखना, चर्चा या रचनात्मक अभ्यास पसंद है?', 'क्या कोर्स में प्रवेश-परीक्षा, पोर्टफ़ोलियो, ऑडिशन या विशेष विषय आवश्यक है?', 'डिग्री के बाद मुझे कौन-सी योग्यता और अनुभव चाहिए?']),
        ai: P('AI can support research and content production, but context, ethics, original thinking, language and human understanding are central to these fields.', 'एआई शोध व कंटेंट निर्माण में सहायता कर सकता है, लेकिन संदर्भ, नैतिकता, मौलिक सोच, भाषा और मानव समझ इन क्षेत्रों के केंद्र में हैं।'),
        careers: ['civil-services', 'law', 'teaching', 'media', 'psych-social', 'design-arts'],
        nodes: [
          careerNode('civil-services', 'Civil Services', 'सिविल सेवाएँ', 'UPSC · HCS · Public policy', 'UPSC · HCS · लोकनीति', 'govt'),
          careerNode('law', 'Law & Justice', 'विधि व न्याय', 'CLAT · LLB · Legal service', 'CLAT · LLB · विधिक सेवा', 'law'),
          careerNode('design-arts', 'Design & Media', 'डिज़ाइन व मीडिया', 'Creative · Communication', 'रचनात्मक · संवाद', 'palette')
        ]
      },
      {
        id: 'c12-skills', name: P('Skills & Vocational', 'कौशल व व्यावसायिक'), short: P('Job-ready · Practical · Flexible', 'रोज़गारोन्मुख · व्यावहारिक · लचीला'), icon: 'tools', color: 'orange',
        description: P('Skill routes combine focused training with practical work. They suit students who want applied learning, apprenticeships, employment or self-employment.', 'कौशल मार्ग केंद्रित प्रशिक्षण को व्यावहारिक काम से जोड़ते हैं। ये अनुप्रयुक्त सीख, अप्रेंटिसशिप, रोज़गार या स्वरोज़गार चाहने वाले विद्यार्थियों के लिए उपयुक्त हैं।'),
        ideal: P(['Students who prefer workshops, studios, kitchens, field work or supervised practice.', 'Students who value a clear skill and a shorter or flexible route into work.'], ['वर्कशॉप, स्टूडियो, रसोई, फ़ील्डवर्क या प्रशिक्षित अभ्यास पसंद करने वाले विद्यार्थी।', 'स्पष्ट कौशल और कम अवधि या लचीले रोज़गार मार्ग को महत्त्व देने वाले विद्यार्थी।']),
        subjects: P(['Trade, certificate or diploma curriculum', 'Safety, quality, customer service and workplace practice', 'Digital tools, communication and entrepreneurship'], ['ट्रेड, प्रमाणपत्र या डिप्लोमा पाठ्यक्रम', 'सुरक्षा, गुणवत्ता, ग्राहक सेवा और कार्यस्थल अभ्यास', 'डिजिटल उपकरण, संवाद और उद्यमिता']),
        eligibility: P('Class 12 pass; exact requirements vary by course and provider.', '12वीं उत्तीर्ण; सटीक आवश्यकताएँ कोर्स और प्रदाता के अनुसार बदलती हैं।'),
        admission: P('Prefer recognised institutes and current official admission notices. Examine equipment, trainer quality, practical hours, fees and certification.', 'मान्यता प्राप्त संस्थान और वर्तमान आधिकारिक प्रवेश सूचना को प्राथमिकता दें। उपकरण, प्रशिक्षक गुणवत्ता, व्यावहारिक घंटे, शुल्क और प्रमाणन जाँचें।'),
        next: P(['Choose a skill that matches both interest and real local or regional demand.', 'Complete an internship, apprenticeship or supervised project where possible.', 'Plan further certificates, degree pathways or business support.'], ['ऐसा कौशल चुनें जो रुचि तथा स्थानीय या क्षेत्रीय माँग दोनों से मेल खाए।', 'जहाँ संभव हो, इंटर्नशिप, अप्रेंटिसशिप या प्रशिक्षित प्रोजेक्ट पूरा करें।', 'आगे के प्रमाणपत्र, डिग्री मार्ग या व्यवसाय सहायता की योजना बनाएँ।']),
        questions: P(['Can I see the actual workshop, equipment and student work?', 'Is the certificate recognised and what does it allow me to do?', 'What is the complete cost, including tools, travel and examination fees?'], ['क्या मैं वास्तविक वर्कशॉप, उपकरण और विद्यार्थियों का काम देख सकता/सकती हूँ?', 'क्या प्रमाणपत्र मान्यता प्राप्त है और उससे मैं क्या कर सकता/सकती हूँ?', 'उपकरण, यात्रा और परीक्षा शुल्क सहित पूरा ख़र्च कितना है?']),
        ai: P('Vocational work is becoming more technology-enabled. Hands-on competence, digital literacy, safety and adaptability remain valuable.', 'व्यावसायिक काम अधिक तकनीक-सक्षम हो रहा है। हाथ से काम करने की दक्षता, डिजिटल साक्षरता, सुरक्षा और अनुकूलन क्षमता महत्त्वपूर्ण हैं।'),
        careers: ['shortterm', 'hotel', 'sports', 'avgc', 'paramedical', 'iti', 'ev-green', 'drone'],
        nodes: [
          careerNode('hotel', 'Hospitality', 'आतिथ्य', 'Hotel · Tourism · Service', 'होटल · पर्यटन · सेवा', 'hotel'),
          careerNode('sports', 'Sports & Fitness', 'खेल व फ़िटनेस', 'Coaching · Sports science', 'कोचिंग · खेल विज्ञान', 'sports'),
          careerNode('shortterm', 'Certificate Skills', 'प्रमाणपत्र कौशल', 'Focused · Job-ready', 'केंद्रित · रोज़गारोन्मुख', 'certificate')
        ]
      },
      {
        id: 'c12-digital', name: P('AI & Digital Careers', 'एआई व डिजिटल करियर'), short: P('Code · Data · Cyber · Creative', 'कोड · डेटा · साइबर · क्रिएटिव'), icon: 'ai', color: 'purple',
        description: P('Digital careers include software, AI, data, cybersecurity, design, animation and technology-enabled services. Strong projects and continuous learning matter alongside qualifications.', 'डिजिटल करियर में सॉफ्टवेयर, एआई, डेटा, साइबर सुरक्षा, डिज़ाइन, एनिमेशन और तकनीक-सक्षम सेवाएँ शामिल हैं। योग्यता के साथ मजबूत प्रोजेक्ट और निरंतर सीखना महत्त्वपूर्ण है।'),
        ideal: P(['Students who enjoy logical problem-solving, computers, data or making digital experiences.', 'Students willing to build, test, improve and explain their work.'], ['तार्किक समस्या-समाधान, कंप्यूटर, डेटा या डिजिटल अनुभव बनाने में रुचि रखने वाले विद्यार्थी।', 'काम बनाने, जाँचने, सुधारने और समझाने के इच्छुक विद्यार्थी।']),
        subjects: P(['Programming, mathematics, statistics and data handling', 'Cybersecurity, networks, databases and responsible technology', 'Design, animation, content and user experience'], ['प्रोग्रामिंग, गणित, सांख्यिकी और डेटा प्रबंधन', 'साइबर सुरक्षा, नेटवर्क, डेटाबेस और ज़िम्मेदार तकनीक', 'डिज़ाइन, एनिमेशन, कंटेंट और उपयोगकर्ता अनुभव']),
        eligibility: P('Class 12 pass. PCM is required for some engineering routes; BCA, design, certificate and other routes may accept different combinations.', '12वीं उत्तीर्ण। कुछ इंजीनियरिंग मार्गों में PCM आवश्यक है; BCA, डिज़ाइन, प्रमाणपत्र व अन्य मार्ग अलग विषय-संयोजन स्वीकार कर सकते हैं।'),
        admission: P('Check the course-specific entrance, CUET, state counselling or institute process. Avoid providers promising jobs without transparent admission and fee information.', 'कोर्स-विशिष्ट प्रवेश, CUET, राज्य काउंसलिंग या संस्थान प्रक्रिया जाँचें। पारदर्शी प्रवेश व शुल्क जानकारी के बिना नौकरी का वादा करने वाले प्रदाताओं से सावधान रहें।'),
        next: P(['Build a small portfolio of original, well-documented projects.', 'Learn to verify AI output and protect personal data.', 'Balance online learning with recognised qualifications where required.'], ['मौलिक और अच्छी तरह दर्ज छोटे प्रोजेक्टों का पोर्टफ़ोलियो बनाएँ।', 'एआई के परिणाम सत्यापित करना और निजी डेटा सुरक्षित रखना सीखें।', 'ऑनलाइन सीख के साथ आवश्यकतानुसार मान्यता प्राप्त योग्यता जोड़ें।']),
        questions: P(['Do I enjoy the process of building and debugging?', 'Which roles require a degree and which can begin with skills and a portfolio?', 'How will I keep my knowledge current as tools change?'], ['क्या मुझे बनाने और त्रुटियाँ सुधारने की प्रक्रिया पसंद है?', 'किन भूमिकाओं के लिए डिग्री और किनमें कौशल व पोर्टफ़ोलियो से शुरुआत हो सकती है?', 'उपकरण बदलने पर मैं अपना ज्ञान कैसे अद्यतन रखूँगा/रखूँगी?']),
        ai: P('AI is a tool and a career domain. Learn its foundations, limitations, verification, bias, privacy and responsible use—not only prompt writing.', 'एआई एक उपकरण भी है और करियर क्षेत्र भी। केवल प्रॉम्प्ट लेखन नहीं, उसकी नींव, सीमाएँ, सत्यापन, पक्षपात, गोपनीयता और ज़िम्मेदार उपयोग सीखें।'),
        careers: ['cs-ai', 'cyber', 'avgc', 'drone', 'ev-green', 'entrepreneur'],
        nodes: [
          careerNode('cs-ai', 'AI & Data Science', 'एआई व डेटा साइंस', 'Computing · Analytics', 'कंप्यूटिंग · एनालिटिक्स', 'ai'),
          careerNode('cyber', 'Cyber Security', 'साइबर सुरक्षा', 'Security · Networks · Ethics', 'सुरक्षा · नेटवर्क · नैतिकता', 'cyber'),
          careerNode('avgc', 'Digital Design', 'डिजिटल डिज़ाइन', 'UI · Animation · Content', 'UI · एनिमेशन · कंटेंट', 'design')
        ]
      },
      {
        id: 'c12-govt', name: P('Government & Defence', 'सरकारी नौकरी व रक्षा'), short: P('Public service · Uniformed careers', 'लोकसेवा · सशस्त्र करियर'), icon: 'shield', color: 'teal',
        description: P('Government and defence routes include civil services, armed forces, police and other public roles. Eligibility and recruitment are post-specific and notice-driven.', 'सरकारी व रक्षा मार्गों में सिविल सेवा, सशस्त्र बल, पुलिस व अन्य सार्वजनिक भूमिकाएँ शामिल हैं। पात्रता और भर्ती पद के अनुसार आधिकारिक सूचना से तय होती है।'),
        ideal: P(['Students motivated by public service, discipline, leadership and structured preparation.', 'Students ready for written, physical, medical or interview stages where applicable.'], ['लोकसेवा, अनुशासन, नेतृत्व और व्यवस्थित तैयारी से प्रेरित विद्यार्थी।', 'जहाँ लागू हो, लिखित, शारीरिक, चिकित्सा या साक्षात्कार चरणों के लिए तैयार विद्यार्थी।']),
        subjects: P(['General studies, reasoning, quantitative aptitude and language', 'Defence-specific academic and physical preparation', 'Law, public administration or a relevant graduation route'], ['सामान्य अध्ययन, रीज़निंग, संख्यात्मक अभिरुचि और भाषा', 'रक्षा-विशिष्ट शैक्षणिक और शारीरिक तैयारी', 'विधि, लोक प्रशासन या संबंधित स्नातक मार्ग']),
        eligibility: P('Class 12 or graduation, depending on the post. Age, physical, medical and nationality rules must be verified in the current notice.', 'पद के अनुसार 12वीं या स्नातक। आयु, शारीरिक, चिकित्सा व राष्ट्रीयता नियम वर्तमान सूचना से जाँचें।'),
        admission: P('Apply through the official UPSC, SSC, HSSC, police or defence recruitment portal named in the notice.', 'सूचना में बताए गए आधिकारिक UPSC, SSC, HSSC, पुलिस या रक्षा भर्ती पोर्टल से आवेदन करें।'),
        next: P(['Choose a graduation or skill route that also supports a second career.', 'Prepare from the official syllabus and previous papers.', 'Keep fitness, documents and application deadlines organised.'], ['ऐसा स्नातक या कौशल मार्ग चुनें जो दूसरे करियर में भी सहायक हो।', 'आधिकारिक पाठ्यक्रम और पिछले प्रश्नपत्रों से तैयारी करें।', 'फ़िटनेस, दस्तावेज़ और आवेदन तिथियाँ व्यवस्थित रखें।']),
        questions: P(['Am I choosing service and daily work, or only job security and status?', 'Does my age, education and physical profile match the current notice?', 'What is my alternative study or employment plan?'], ['क्या मैं सेवा और दैनिक काम चुन रहा/रही हूँ या केवल नौकरी की सुरक्षा और प्रतिष्ठा?', 'क्या मेरी आयु, शिक्षा और शारीरिक स्थिति वर्तमान सूचना से मेल खाती है?', 'मेरी वैकल्पिक पढ़ाई या रोज़गार योजना क्या है?']),
        ai: P('Public services increasingly use digital systems and data. Ethical judgment, ground-level understanding, language and accountability remain essential.', 'लोकसेवाओं में डिजिटल प्रणाली और डेटा का उपयोग बढ़ रहा है। नैतिक निर्णय, जमीनी समझ, भाषा और जवाबदेही आवश्यक हैं।'),
        careers: ['nda', 'agniveer', 'civil-services', 'govjobs', 'police', 'law'],
        nodes: [
          careerNode('nda', 'Defence Officer', 'रक्षा अधिकारी', 'NDA · CDS · Leadership', 'NDA · CDS · नेतृत्व', 'shield'),
          careerNode('civil-services', 'Civil Services', 'सिविल सेवाएँ', 'UPSC · HCS · Administration', 'UPSC · HCS · प्रशासन', 'govt'),
          careerNode('govjobs', 'Government Jobs', 'सरकारी नौकरियाँ', 'SSC · HSSC · Railways', 'SSC · HSSC · रेलवे', 'bank')
        ]
      }
    ]
  };
})();
