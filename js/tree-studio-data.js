/* Class-specific career pathways and bilingual guidance for the redesigned tree studio. */
(function () {
  'use strict';
  function P(en, hi) { return { en: en, hi: hi }; }
  function careerNode(id, en, hi, shortEn, shortHi, icon) {
    return { kind: 'career', id: id, name: P(en, hi), short: P(shortEn, shortHi), icon: icon };
  }
  function pathNode(id, en, hi, shortEn, shortHi, icon, description, subjects, eligibility, admission, next, careerIds) {
    return { kind: 'path', id: id, name: P(en, hi), short: P(shortEn, shortHi), icon: icon, description: description,
      subjects: subjects, eligibility: eligibility, admission: admission, next: next, careerIds: careerIds || [] };
  }
  window.TREE_DATA_HELPERS = { P: P, careerNode: careerNode, pathNode: pathNode };
  window.TREE_STUDIO = {
    class10: {
      root: P('After Class 10', 'कक्षा 10 के बाद'),
      rootShort: P('Choose your starting point', 'अपना आरंभ बिंदु चुनें'),
      introduction: P('Class 10 is a starting point, not a final decision. Compare school streams, diplomas, ITI, health, digital skills and defence routes before choosing.', 'कक्षा 10 एक शुरुआत है, अंतिम निर्णय नहीं। चयन से पहले स्कूली स्ट्रीम, डिप्लोमा, ITI, स्वास्थ्य, डिजिटल कौशल और रक्षा मार्गों की तुलना करें।'),
      branches: [
        {
          id: 'c10-plus2', name: P('Continue in Class 11–12', 'कक्षा 11–12 में पढ़ाई'), short: P('Science · Commerce · Arts', 'विज्ञान · वाणिज्य · कला'), icon: 'school', color: 'maroon',
          description: P('Continue school and choose a stream based on your interests, subject strengths and the careers you want to keep open.', 'स्कूल में पढ़ाई जारी रखें और अपनी रुचि, विषयों की समझ तथा भविष्य के करियर को ध्यान में रखकर स्ट्रीम चुनें।'),
          ideal: P(['Students who want degree, professional or higher-education options.', 'Students willing to continue board or equivalent school education.'], ['डिग्री, व्यावसायिक कोर्स या उच्च शिक्षा के विकल्प चाहने वाले विद्यार्थी।', 'बोर्ड या समकक्ष स्कूली शिक्षा जारी रखने के इच्छुक विद्यार्थी।']),
          subjects: P(['Science: Physics, Chemistry with Maths or Biology', 'Commerce: Accountancy, Business Studies and Economics', 'Humanities: social sciences, languages and elective subjects'], ['विज्ञान: भौतिकी, रसायन के साथ गणित या जीवविज्ञान', 'वाणिज्य: लेखाशास्त्र, व्यवसाय अध्ययन और अर्थशास्त्र', 'मानविकी: सामाजिक विज्ञान, भाषाएँ और चुने हुए विषय']),
          eligibility: P('Class 10 pass. Individual schools may set subject or mark requirements for particular streams.', '10वीं उत्तीर्ण। अलग-अलग स्कूल किसी स्ट्रीम के लिए विषय या अंकों की शर्त रख सकते हैं।'),
          admission: P('Apply through your school or the applicable Haryana school-admission process. Confirm subjects and availability before submitting the form.', 'अपने स्कूल या लागू हरियाणा स्कूल प्रवेश प्रक्रिया से आवेदन करें। फ़ॉर्म जमा करने से पहले विषय और उपलब्धता की पुष्टि करें।'),
          next: P(['Compare your marks and interest in Maths, Science, languages and social science.', 'Speak to the school career-guidance teacher and two subject teachers.', 'Keep one alternative stream or institution in your plan.'], ['गणित, विज्ञान, भाषा और सामाजिक विज्ञान में अपने अंक व रुचि की तुलना करें।', 'स्कूल के करियर मार्गदर्शन शिक्षक और दो विषय-शिक्षकों से बात करें।', 'अपनी योजना में एक वैकल्पिक स्ट्रीम या संस्थान रखें।']),
          questions: P(['Which subjects do I understand and enjoy, not only score in?', 'Which stream keeps my preferred careers open?', 'Is the subject combination available in my school or a nearby government school?'], ['मुझे कौन-से विषय समझ भी आते हैं और अच्छे भी लगते हैं?', 'कौन-सी स्ट्रीम मेरे पसंदीदा करियर के विकल्प खुले रखती है?', 'क्या यह विषय-संयोजन मेरे स्कूल या पास के सरकारी स्कूल में उपलब्ध है?']),
          ai: P('AI changes careers, but strong subject fundamentals, language, reasoning and digital literacy remain valuable in every stream.', 'एआई से करियर बदल रहे हैं, लेकिन हर स्ट्रीम में विषयों की मूल समझ, भाषा, तर्क और डिजिटल साक्षरता का महत्त्व बना रहता है।'),
          careers: ['engineering', 'medicine', 'science-research', 'ca-cs', 'commerce-fin', 'management', 'civil-services', 'law', 'media', 'design-arts', 'teaching'],
          nodes: [
            pathNode('c10-science', 'Science — PCM / PCB', 'विज्ञान — PCM / PCB', 'Engineering · Medical · Research', 'इंजीनियरिंग · चिकित्सा · शोध', 'flask',
              P('Choose PCM for engineering, architecture, technology and physical sciences. Choose PCB for medicine, nursing, pharmacy and life sciences. PCMB keeps both directions open where available.', 'इंजीनियरिंग, आर्किटेक्चर, तकनीक व भौतिक विज्ञान हेतु PCM चुनें। चिकित्सा, नर्सिंग, फ़ार्मेसी व जीव-विज्ञान हेतु PCB चुनें। जहाँ उपलब्ध हो, PCMB दोनों दिशाएँ खुली रखता है।'),
              P(['Physics, Chemistry, Mathematics or Biology', 'English and the school-prescribed language', 'Computer Science where available'], ['भौतिकी, रसायन, गणित या जीवविज्ञान', 'अंग्रेज़ी और स्कूल द्वारा निर्धारित भाषा', 'जहाँ उपलब्ध हो, कंप्यूटर विज्ञान']),
              P('Class 10 pass; some schools may ask for minimum marks in Science or Mathematics.', '10वीं उत्तीर्ण; कुछ स्कूल विज्ञान या गणित में न्यूनतम अंक माँग सकते हैं।'),
              P('School or state Class 11 admission. Later entrances may include JEE, NEET, CUET or institute-specific tests.', 'स्कूल या राज्य की कक्षा 11 प्रवेश प्रक्रिया। आगे JEE, NEET, CUET या संस्थान-विशिष्ट प्रवेश-परीक्षाएँ हो सकती हैं।'),
              P(['Check your comfort with numerical problems and regular practical work.', 'Compare PCM, PCB and PCMB subject loads.', 'List two careers from each option and verify their current eligibility rules.'], ['संख्यात्मक प्रश्नों और नियमित प्रयोगात्मक कार्य में अपनी सहजता जाँचें।', 'PCM, PCB और PCMB के विषय-भार की तुलना करें।', 'हर विकल्प से दो करियर लिखें और उनकी वर्तमान पात्रता जाँचें।']),
              ['engineering', 'cs-ai', 'medicine', 'science-research']),
            pathNode('c10-commerce', 'Commerce', 'वाणिज्य', 'Accounts · Business · Economics', 'लेखा · व्यवसाय · अर्थशास्त्र', 'chart',
              P('Commerce suits students interested in accounts, business, finance, economics and enterprise. Mathematics can widen options in economics, finance and some technology courses.', 'लेखा, व्यवसाय, वित्त, अर्थशास्त्र और उद्यम में रुचि रखने वाले विद्यार्थियों के लिए वाणिज्य उपयुक्त है। गणित से अर्थशास्त्र, वित्त व कुछ तकनीकी कोर्सों के विकल्प बढ़ सकते हैं।'),
              P(['Accountancy and Business Studies', 'Economics, with Mathematics where available', 'English and the school-prescribed language'], ['लेखाशास्त्र और व्यवसाय अध्ययन', 'अर्थशास्त्र, जहाँ उपलब्ध हो वहाँ गणित', 'अंग्रेज़ी और स्कूल द्वारा निर्धारित भाषा']),
              P('Class 10 pass; school-specific subject rules may apply.', '10वीं उत्तीर्ण; स्कूल-विशिष्ट विषय नियम लागू हो सकते हैं।'),
              P('School admission to Class 11. Professional routes later may include CA, CS, CMA, CUET, IPMAT or university admission.', 'कक्षा 11 में स्कूल प्रवेश। आगे व्यावसायिक मार्गों में CA, CS, CMA, CUET, IPMAT या विश्वविद्यालय प्रवेश शामिल हो सकते हैं।'),
              P(['Try basic accounts, budgeting and business-case activities before choosing.', 'Decide whether Mathematics supports your intended course list.', 'Meet a commerce teacher and discuss CA, B.Com, BBA and economics routes.'], ['चयन से पहले बुनियादी लेखा, बजट और व्यवसायिक उदाहरण आज़माएँ।', 'तय करें कि गणित आपके इच्छित कोर्सों में सहायक है या नहीं।', 'वाणिज्य शिक्षक से मिलकर CA, B.Com, BBA व अर्थशास्त्र मार्गों पर चर्चा करें।']),
              ['ca-cs', 'commerce-fin', 'management', 'entrepreneur']),
            pathNode('c10-arts', 'Arts & Humanities', 'कला व मानविकी', 'Society · Language · Creativity', 'समाज · भाषा · रचनात्मकता', 'palette',
              P('Humanities supports careers in public service, law, education, media, psychology, design and social research. It is a broad academic route, not a limited option.', 'मानविकी लोकसेवा, विधि, शिक्षा, मीडिया, मनोविज्ञान, डिज़ाइन और सामाजिक शोध के करियर की नींव है। यह व्यापक शैक्षणिक मार्ग है, सीमित विकल्प नहीं।'),
              P(['History, Political Science, Geography, Sociology or Psychology', 'Hindi, English and other languages', 'Fine arts, music, legal studies or other available electives'], ['इतिहास, राजनीति विज्ञान, भूगोल, समाजशास्त्र या मनोविज्ञान', 'हिंदी, अंग्रेज़ी और अन्य भाषाएँ', 'ललित कला, संगीत, विधि अध्ययन या अन्य उपलब्ध विषय']),
              P('Class 10 pass; confirm the school’s subject combinations.', '10वीं उत्तीर्ण; स्कूल के विषय-संयोजन की पुष्टि करें।'),
              P('School admission to Class 11. Later routes may use CUET, CLAT, design entrances, teacher eligibility tests or independent recruitment.', 'कक्षा 11 में स्कूल प्रवेश। आगे CUET, CLAT, डिज़ाइन प्रवेश, शिक्षक पात्रता परीक्षा या स्वतंत्र भर्ती मार्ग हो सकते हैं।'),
              P(['Choose subjects by reading, discussion and writing interests.', 'Connect each subject to two possible careers.', 'Build a reading habit and join debate, writing, art or community activities.'], ['पढ़ने, चर्चा और लेखन की रुचि के आधार पर विषय चुनें।', 'हर विषय को दो संभावित करियर से जोड़ें।', 'पढ़ने की आदत बनाएँ और वाद-विवाद, लेखन, कला या सामुदायिक गतिविधियों से जुड़ें।']),
              ['civil-services', 'law', 'media', 'teaching', 'design-arts', 'psych-social'])
          ]
        },
        {
          id: 'c10-polytechnic', name: P('Polytechnic Diploma', 'पॉलिटेक्निक डिप्लोमा'), short: P('Practical engineering · 3 years', 'व्यावहारिक इंजीनियरिंग · 3 वर्ष'), icon: 'engineering', color: 'blue',
          description: P('A diploma route for students who prefer practical technical learning after Class 10. It can lead to work, apprenticeship or later lateral entry into engineering degree study.', '10वीं के बाद व्यावहारिक तकनीकी पढ़ाई चाहने वाले विद्यार्थियों के लिए डिप्लोमा मार्ग। इससे नौकरी, अप्रेंटिसशिप या बाद में इंजीनियरिंग डिग्री के दूसरे वर्ष में प्रवेश के विकल्प मिल सकते हैं।'),
          ideal: P(['Students who enjoy machines, construction, electronics or technical drawing.', 'Students seeking an earlier, practice-focused route into technical work.'], ['मशीन, भवन-निर्माण, इलेक्ट्रॉनिक्स या तकनीकी ड्रॉइंग में रुचि रखने वाले विद्यार्थी।', 'तकनीकी काम में जल्दी और अभ्यास-आधारित प्रवेश चाहने वाले विद्यार्थी।']),
          subjects: P(['Mechanical, Civil, Electrical, Electronics, Computer and other branches', 'Workshop practice, drawing, applied science and mathematics', 'Industrial training or apprenticeship components'], ['मैकेनिकल, सिविल, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स, कंप्यूटर आदि शाखाएँ', 'वर्कशॉप अभ्यास, ड्रॉइंग, अनुप्रयुक्त विज्ञान व गणित', 'औद्योगिक प्रशिक्षण या अप्रेंटिसशिप']),
          eligibility: P('Class 10 pass. Confirm current branch-wise rules with HSTES and the chosen polytechnic.', '10वीं उत्तीर्ण। वर्तमान शाखा-वार नियम HSTES और चुने हुए पॉलिटेक्निक से जाँचें।'),
          admission: P('Haryana diploma admission is generally handled through the state technical-education process. Check the current HSTES notice, counselling schedule and document list.', 'हरियाणा डिप्लोमा प्रवेश सामान्यतः राज्य तकनीकी शिक्षा प्रक्रिया से होता है। वर्तमान HSTES सूचना, काउंसलिंग कार्यक्रम और दस्तावेज़ सूची जाँचें।'),
          next: P(['Visit a polytechnic workshop and compare branches by interest.', 'Calculate total fees, travel and hostel costs.', 'Check lateral-entry and apprenticeship options before finalising.'], ['पॉलिटेक्निक की वर्कशॉप देखें और रुचि के अनुसार शाखाओं की तुलना करें।', 'कुल शुल्क, यात्रा और छात्रावास का ख़र्च जोड़ें।', 'अंतिम निर्णय से पहले लैटरल एंट्री और अप्रेंटिसशिप विकल्प जाँचें।']),
          questions: P(['Do I prefer workshop and laboratory learning?', 'Which diploma branch matches the equipment I enjoy using?', 'Is the institute recognised and what is its recent placement or apprenticeship support?'], ['क्या मुझे वर्कशॉप और प्रयोगशाला में सीखना पसंद है?', 'मेरी पसंद के उपकरणों से कौन-सी डिप्लोमा शाखा मेल खाती है?', 'क्या संस्थान मान्यता प्राप्त है और हाल के प्लेसमेंट या अप्रेंटिसशिप सहायता कैसी है?']),
          ai: P('Modern diploma students benefit from CAD, basic coding, sensors, renewable-energy systems and data-aware maintenance skills.', 'आधुनिक डिप्लोमा विद्यार्थियों के लिए CAD, बुनियादी कोडिंग, सेंसर, नवीकरणीय ऊर्जा प्रणाली और डेटा-आधारित रखरखाव कौशल उपयोगी हैं।'),
          careers: ['polytechnic', 'ev-green', 'drone', 'engineering'],
          nodes: [
            careerNode('polytechnic', 'Engineering Diploma', 'इंजीनियरिंग डिप्लोमा', 'Diploma → work or lateral entry', 'डिप्लोमा → नौकरी या लैटरल एंट्री', 'engineering'),
            careerNode('ev-green', 'EV & Green Energy', 'ईवी व हरित ऊर्जा', 'Solar · Battery · EV', 'सोलर · बैटरी · ईवी', 'leaf'),
            careerNode('drone', 'Drone Technology', 'ड्रोन तकनीक', 'Pilot · Service · Mapping', 'पायलट · सर्विस · मैपिंग', 'drone')
          ]
        },
        {
          id: 'c10-iti', name: P('ITI & Job Skills', 'ITI व रोज़गार कौशल'), short: P('Trade training · Apprenticeship', 'ट्रेड प्रशिक्षण · अप्रेंटिसशिप'), icon: 'tools', color: 'orange',
          description: P('Short, practical trade routes for students who want hands-on skills, apprenticeship and an earlier entry into work or self-employment.', 'कम अवधि के व्यावहारिक ट्रेड मार्ग, जो हाथ से काम सीखने, अप्रेंटिसशिप और जल्दी नौकरी या स्वरोज़गार की ओर बढ़ने में सहायक हैं।'),
          ideal: P(['Students who learn best through tools, machines and supervised practice.', 'Students seeking a focused trade rather than a long academic route.'], ['औज़ार, मशीन और प्रशिक्षित अभ्यास से बेहतर सीखने वाले विद्यार्थी।', 'लंबे शैक्षणिक मार्ग के बजाय एक केंद्रित ट्रेड चाहने वाले विद्यार्थी।']),
          subjects: P(['Trade theory and workshop calculation', 'Practical workshop training and safety', 'Employability skills and apprenticeship preparation'], ['ट्रेड थ्योरी और वर्कशॉप गणना', 'व्यावहारिक वर्कशॉप प्रशिक्षण और सुरक्षा', 'रोज़गार कौशल और अप्रेंटिसशिप की तैयारी']),
          eligibility: P('Requirements vary by trade; Class 8 or Class 10 pass may be required.', 'आवश्यकताएँ ट्रेड के अनुसार बदलती हैं; 8वीं या 10वीं उत्तीर्ण होना आवश्यक हो सकता है।'),
          admission: P('Use the current Haryana ITI admission portal or the notified institute process. Compare government, aided and private institutes carefully.', 'वर्तमान हरियाणा ITI प्रवेश पोर्टल या अधिसूचित संस्थान प्रक्रिया का उपयोग करें। सरकारी, सहायता प्राप्त व निजी संस्थानों की ध्यान से तुलना करें।'),
          next: P(['Compare trades, not only institutes or labels.', 'Ask about workshops, instructors, apprenticeship links and total fees.', 'Plan the next certificate, diploma or self-employment step after training.'], ['केवल संस्थान या नाम नहीं, ट्रेडों की तुलना करें।', 'वर्कशॉप, प्रशिक्षक, अप्रेंटिसशिप संबंध और कुल शुल्क के बारे में पूछें।', 'प्रशिक्षण के बाद अगले प्रमाणपत्र, डिप्लोमा या स्वरोज़गार क़दम की योजना बनाएँ।']),
          questions: P(['Which trade matches the work I can imagine doing regularly?', 'Does the institute have enough equipment and practical time?', 'What apprenticeship or further-study options follow this trade?'], ['मैं किस ट्रेड का काम नियमित रूप से करते हुए अपने आपको देख सकता/सकती हूँ?', 'क्या संस्थान में पर्याप्त उपकरण और व्यावहारिक अभ्यास का समय है?', 'इस ट्रेड के बाद कौन-सी अप्रेंटिसशिप या आगे की पढ़ाई के विकल्प हैं?']),
          ai: P('Electricians, fitters, technicians and other trades increasingly use digital diagnostics, solar systems, automation and online service platforms.', 'इलेक्ट्रीशियन, फिटर, तकनीशियन व अन्य ट्रेडों में डिजिटल डायग्नोस्टिक्स, सोलर सिस्टम, ऑटोमेशन और ऑनलाइन सेवा प्लेटफ़ॉर्म का उपयोग बढ़ रहा है।'),
          careers: ['iti', 'shortterm', 'ev-green', 'drone', 'entrepreneur'],
          nodes: [
            careerNode('iti', 'ITI Trades', 'ITI ट्रेड', 'Electrician · Fitter · Technician', 'इलेक्ट्रीशियन · फिटर · तकनीशियन', 'tools'),
            careerNode('shortterm', 'Short-term Skills', 'शॉर्ट-टर्म कौशल', 'Certificate · Job-ready skills', 'प्रमाणपत्र · रोज़गार कौशल', 'certificate'),
            careerNode('entrepreneur', 'Self-employment', 'स्वरोज़गार', 'Workshop · Service · Business', 'वर्कशॉप · सेवा · व्यवसाय', 'store')
          ]
        },
        {
          id: 'c10-health', name: P('Health & Care', 'स्वास्थ्य व देखभाल'), short: P('Paramedical · Care · Fitness', 'पैरामेडिकल · देखभाल · फ़िटनेस'), icon: 'health', color: 'green',
          description: P('Health includes clinical, laboratory, nursing, care and fitness roles. The correct entry point depends on the course and whether it begins after Class 10 or Class 12.', 'स्वास्थ्य क्षेत्र में नैदानिक, प्रयोगशाला, नर्सिंग, देखभाल और फ़िटनेस से जुड़ी भूमिकाएँ हैं। सही प्रवेश बिंदु कोर्स तथा 10वीं या 12वीं के बाद उपलब्धता पर निर्भर करता है।'),
          ideal: P(['Students interested in patient care, laboratories, hygiene and community health.', 'Students who show patience, communication and careful practical work.'], ['रोगी देखभाल, प्रयोगशाला, स्वच्छता और सामुदायिक स्वास्थ्य में रुचि रखने वाले विद्यार्थी।', 'धैर्य, संवाद और सावधानीपूर्वक व्यावहारिक काम करने वाले विद्यार्थी।']),
          subjects: P(['Basic anatomy, physiology and health science', 'Laboratory or patient-care skills according to the course', 'Communication, hygiene and safety'], ['बुनियादी शरीर-रचना, शरीर-क्रिया और स्वास्थ्य विज्ञान', 'कोर्स के अनुसार प्रयोगशाला या रोगी-देखभाल कौशल', 'संवाद, स्वच्छता और सुरक्षा']),
          eligibility: P('Some certificate routes accept Class 10. Most nursing and many diploma or degree health courses require Class 12, often with PCB.', 'कुछ प्रमाणपत्र मार्ग 10वीं के बाद उपलब्ध हैं। अधिकांश नर्सिंग तथा कई डिप्लोमा/डिग्री स्वास्थ्य कोर्सों में 12वीं, अक्सर PCB, आवश्यक है।'),
          admission: P('Verify recognition, clinical-training arrangements, entrance requirements and the current state or institute admission notice.', 'मान्यता, नैदानिक प्रशिक्षण व्यवस्था, प्रवेश आवश्यकता और वर्तमान राज्य या संस्थान प्रवेश सूचना जाँचें।'),
          next: P(['Distinguish Class 10 certificate routes from Class 12 diploma and degree routes.', 'Visit a recognised institute and inspect laboratories or training facilities.', 'Speak with a health professional about daily work and shift requirements.'], ['10वीं के प्रमाणपत्र मार्ग और 12वीं के डिप्लोमा/डिग्री मार्ग अलग समझें।', 'मान्यता प्राप्त संस्थान जाकर प्रयोगशाला या प्रशिक्षण सुविधा देखें।', 'स्वास्थ्य पेशेवर से दैनिक काम और पाली की आवश्यकताओं पर बात करें।']),
          questions: P(['Do I feel comfortable in care and clinical environments?', 'Is this course recognised and where will practical training happen?', 'Does the role involve nights, shifts or emotional demands?'], ['क्या मैं देखभाल और नैदानिक वातावरण में सहज हूँ?', 'क्या यह कोर्स मान्यता प्राप्त है और व्यावहारिक प्रशिक्षण कहाँ होगा?', 'क्या इस काम में रात, पाली या भावनात्मक चुनौतियाँ शामिल हैं?']),
          ai: P('Digital records, diagnostic equipment and telehealth are growing, while empathy, ethics and careful clinical practice remain essential.', 'डिजिटल रिकॉर्ड, जाँच उपकरण और टेलीहेल्थ बढ़ रहे हैं, जबकि संवेदनशीलता, नैतिकता और सावधान नैदानिक अभ्यास आवश्यक रहते हैं।'),
          careers: ['paramedical', 'nursing', 'medicine', 'pharma', 'sports'],
          nodes: [
            careerNode('paramedical', 'Paramedical', 'पैरामेडिकल', 'Lab · Imaging · Care', 'लैब · इमेजिंग · देखभाल', 'health'),
            careerNode('nursing', 'Nursing', 'नर्सिंग', 'PCB → B.Sc / GNM', 'PCB → B.Sc / GNM', 'nursing'),
            careerNode('sports', 'Sports & Fitness', 'खेल व फ़िटनेस', 'Coaching · Fitness · Sports', 'कोचिंग · फ़िटनेस · खेल', 'sports')
          ]
        },
        {
          id: 'c10-digital', name: P('Digital & Creative Skills', 'डिजिटल व रचनात्मक कौशल'), short: P('AI · Design · Digital media', 'एआई · डिज़ाइन · डिजिटल मीडिया'), icon: 'digital', color: 'purple',
          description: P('Students can begin digital literacy, design, content creation and small projects early. Degree and professional requirements still vary by the career chosen later.', 'विद्यार्थी डिजिटल साक्षरता, डिज़ाइन, कंटेंट निर्माण और छोटे प्रोजेक्ट जल्दी शुरू कर सकते हैं। आगे चुने गए करियर के अनुसार डिग्री व व्यावसायिक आवश्यकताएँ अलग होती हैं।'),
          ideal: P(['Students who enjoy computers, visual communication, making videos or solving digital problems.', 'Students willing to practise consistently and build a small portfolio.'], ['कंप्यूटर, दृश्य संवाद, वीडियो निर्माण या डिजिटल समस्याएँ सुलझाने में रुचि रखने वाले विद्यार्थी।', 'नियमित अभ्यास और छोटा पोर्टफ़ोलियो बनाने के इच्छुक विद्यार्थी।']),
          subjects: P(['Digital literacy, productivity tools and online safety', 'Design, animation, writing, video or basic coding', 'Portfolio projects and responsible use of AI tools'], ['डिजिटल साक्षरता, उत्पादकता उपकरण और ऑनलाइन सुरक्षा', 'डिज़ाइन, एनिमेशन, लेखन, वीडियो या बुनियादी कोडिंग', 'पोर्टफ़ोलियो प्रोजेक्ट और एआई उपकरणों का ज़िम्मेदार उपयोग']),
          eligibility: P('Basic skills can be started after Class 10. Professional roles and degree courses have their own later eligibility rules.', 'बुनियादी कौशल 10वीं के बाद शुरू किए जा सकते हैं। व्यावसायिक भूमिकाओं और डिग्री कोर्सों के अपने आगे के पात्रता नियम हैं।'),
          admission: P('Choose recognised skill centres or credible learning resources. For formal AVGC, computer or design courses, verify eligibility and admission notices.', 'मान्यता प्राप्त कौशल केंद्र या विश्वसनीय शिक्षण संसाधन चुनें। औपचारिक AVGC, कंप्यूटर या डिज़ाइन कोर्स हेतु पात्रता और प्रवेश सूचना जाँचें।'),
          next: P(['Learn one tool well instead of collecting many certificates.', 'Create three small projects and record what you learned.', 'Keep continuing education and official course eligibility in view.'], ['कई प्रमाणपत्र लेने के बजाय एक उपकरण अच्छी तरह सीखें।', 'तीन छोटे प्रोजेक्ट बनाएँ और अपनी सीख दर्ज करें।', 'आगे की पढ़ाई और आधिकारिक कोर्स पात्रता को ध्यान में रखें।']),
          questions: P(['Do I enjoy making things with a computer or explaining ideas visually?', 'Can I protect my accounts, data and online identity?', 'Which formal qualification will I need for my target role?'], ['क्या मुझे कंप्यूटर पर कुछ बनाना या विचारों को दृश्य रूप में समझाना पसंद है?', 'क्या मैं अपने खाते, डेटा और ऑनलाइन पहचान सुरक्षित रख सकता/सकती हूँ?', 'लक्षित भूमिका के लिए मुझे कौन-सी औपचारिक योग्यता चाहिए?']),
          ai: P('AI can assist creative and technical work, but originality, verification, privacy, communication and real project experience matter more than shortcuts.', 'एआई रचनात्मक और तकनीकी काम में सहायता कर सकता है, लेकिन मौलिकता, सत्यापन, गोपनीयता, संवाद और वास्तविक प्रोजेक्ट अनुभव शॉर्टकट से अधिक महत्त्वपूर्ण हैं।'),
          careers: ['avgc', 'cs-ai', 'cyber', 'drone', 'entrepreneur', 'shortterm'],
          nodes: [
            careerNode('avgc', 'Digital Creator', 'डिजिटल क्रिएटर', 'Animation · Video · Design', 'एनिमेशन · वीडियो · डिज़ाइन', 'design'),
            careerNode('cs-ai', 'AI & Coding', 'एआई व कोडिंग', 'Foundation now · Degree later', 'अभी नींव · आगे डिग्री', 'ai'),
            careerNode('entrepreneur', 'Digital Enterprise', 'डिजिटल उद्यम', 'Online service · Own business', 'ऑनलाइन सेवा · अपना व्यवसाय', 'store')
          ]
        },
        {
          id: 'c10-govt', name: P('Defence & Government', 'रक्षा व सरकारी नौकरी'), short: P('Agniveer · Police · Public service', 'अग्निवीर · पुलिस · लोकसेवा'), icon: 'govt', color: 'teal',
          description: P('Some defence and recruitment routes begin after Class 10, while many uniformed and government roles require Class 12 or graduation. Read each official notice carefully.', 'कुछ रक्षा व भर्ती मार्ग 10वीं के बाद शुरू होते हैं, जबकि कई सशस्त्र और सरकारी भूमिकाओं के लिए 12वीं या स्नातक आवश्यक है। हर आधिकारिक सूचना ध्यान से पढ़ें।'),
          ideal: P(['Students interested in disciplined service, public duty and physical or written challenges.', 'Students willing to prepare consistently and verify eligibility from official notifications.'], ['अनुशासित सेवा, सार्वजनिक कर्तव्य और शारीरिक या लिखित चुनौतियों में रुचि रखने वाले विद्यार्थी।', 'नियमित तैयारी और आधिकारिक सूचना से पात्रता जाँचने वाले विद्यार्थी।']),
          subjects: P(['General awareness, reasoning and language', 'Trade or academic requirements according to the post', 'Physical fitness and medical standards where applicable'], ['सामान्य जागरूकता, रीज़निंग और भाषा', 'पद के अनुसार ट्रेड या शैक्षणिक आवश्यकता', 'जहाँ लागू हो, शारीरिक फ़िटनेस और चिकित्सा मानक']),
          eligibility: P('Varies by post. Age, education, physical and medical standards must be checked in the current official notice.', 'पद के अनुसार अलग। आयु, शिक्षा, शारीरिक और चिकित्सा मानक वर्तमान आधिकारिक सूचना से जाँचें।'),
          admission: P('Apply only through the notified official recruitment website. The portal does not accept applications or promise selection.', 'आवेदन केवल अधिसूचित आधिकारिक भर्ती वेबसाइट से करें। यह पोर्टल आवेदन स्वीकार नहीं करता और चयन का वादा नहीं करता।'),
          next: P(['Keep studying or building a skill alongside recruitment preparation.', 'Create a steady routine for reasoning, language and current affairs.', 'Have a second career plan and never pay for a guaranteed job.'], ['भर्ती की तैयारी के साथ पढ़ाई या कौशल निर्माण जारी रखें।', 'रीज़निंग, भाषा और समसामयिकी की नियमित दिनचर्या बनाएँ।', 'दूसरा करियर विकल्प रखें और पक्की नौकरी के नाम पर पैसे कभी न दें।']),
          questions: P(['Does the current notification match my age and education?', 'Am I prepared for the physical, medical and documentation requirements?', 'What study or skill will I continue if selection is delayed?'], ['क्या वर्तमान सूचना मेरी आयु और शिक्षा से मेल खाती है?', 'क्या मैं शारीरिक, चिकित्सा और दस्तावेज़ आवश्यकताओं के लिए तैयार हूँ?', 'चयन में देरी होने पर मैं कौन-सी पढ़ाई या कौशल जारी रखूँगा/रखूँगी?']),
          ai: P('Digital governance and data skills are growing, but recruitment still depends on official rules, preparation, fitness and verified documents.', 'डिजिटल गवर्नेंस और डेटा कौशल बढ़ रहे हैं, लेकिन भर्ती अब भी आधिकारिक नियम, तैयारी, फ़िटनेस और सत्यापित दस्तावेज़ों पर निर्भर है।'),
          careers: ['agniveer', 'govjobs', 'police', 'nda', 'civil-services'],
          nodes: [
            careerNode('agniveer', 'Agniveer', 'अग्निवीर', 'Army · Navy · Air Force', 'सेना · नौसेना · वायुसेना', 'shield'),
            careerNode('govjobs', 'Government Jobs', 'सरकारी नौकरियाँ', 'HSSC · SSC · Railways', 'HSSC · SSC · रेलवे', 'govt'),
            careerNode('police', 'Police & Paramilitary', 'पुलिस व अर्धसैनिक बल', 'Eligibility varies by post', 'पद के अनुसार पात्रता', 'shield')
          ]
        }
      ]
    }
  };
})();
