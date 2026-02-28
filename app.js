/* ===================================================
   NUSK — Your Trusted Umrah Guide
   Application Logic & Data
   =================================================== */

// =============================================
// DATA: Organizations & Their Umrah Guides
// =============================================

const ORGANIZATIONS = [
  {
    id: 'diyanet',
    name: 'Diyanet İşleri Başkanlığı',
    nameEn: 'Presidency of Religious Affairs',
    country: 'Türkiye',
    flag: '🇹🇷',
    school: 'Hanafi',
    color: '#C8102E',
    sourceUrl: 'https://www.diyanet.gov.tr/en-US/Content/PrintDetail/11091',
    sourceLabel: 'Diyanet Official Umrah Guide',
    description: 'Turkey\'s official religious authority, providing Umrah guidance rooted in the Hanafi school of jurisprudence. Serves the largest Muslim population in Europe.',
    guide: [
      {
        id: 'ihram',
        titleAr: 'الإحرام',
        titleEn: 'Ihram',
        titleLocal: 'İhram',
        preparation: {
          overview: 'Ihram is the sacred state a pilgrim must enter before performing Umrah. According to Diyanet\'s guidance, rooted in the Hanafi school, entering Ihram requires both the intention (niyyah) and the Talbiyah recitation together. Neither the intention alone nor the Talbiyah alone is sufficient to enter the state of Ihram.',
          details: [
            'Perform ghusl (full ablution) or at minimum wudu before reaching the Miqat.',
            'Men wear two white unstitched cloths: the Izar (lower garment) and the Rida (upper garment). Women wear their normal modest clothing.',
            'It is recommended (mustahabb) to pray two rak\'at of Ihram prayer at the Miqat.',
            'After the prayer, make your intention: "O Allah, I intend to perform Umrah. Make it easy for me and accept it from me."',
            'Then immediately begin reciting the Talbiyah. In Hanafi jurisprudence, the Ihram becomes binding upon the combination of niyyah and Talbiyah.',
            'From this point, all Ihram prohibitions apply: no cutting hair or nails, no perfume, no covering the head (men), no quarreling.',
          ],
          checklist: [
            'Ihram garments prepared and clean',
            'Ghusl or wudu performed',
            'Know your Miqat point',
            'Learned the Talbiyah by heart',
            'Aware of Ihram prohibitions',
          ],
        },
        performance: {
          instruction: 'At the Miqat, ensure you are in a state of wudu. Put on your Ihram garments. Make your niyyah (intention) for Umrah and immediately begin the Talbiyah. Continue reciting the Talbiyah frequently until you begin Tawaf.',
          duas: [
            {
              label: 'Talbiyah',
              arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
              transliteration: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak',
              translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace, and sovereignty belong to You. You have no partner.',
            },
          ],
          tips: [
            'In Hanafi tradition, both niyyah and Talbiyah are required together to enter Ihram.',
            'Men should recite the Talbiyah aloud; women should recite it quietly.',
            'Continue the Talbiyah throughout your journey to Al-Masjid al-Haram.',
          ],
        },
        note: 'Hanafi distinction: The intention alone does not establish Ihram. The Talbiyah must be recited together with (or immediately after) the intention to complete the entry into Ihram.',
      },
      {
        id: 'tawaf',
        titleAr: 'الطواف',
        titleEn: 'Tawaf',
        titleLocal: 'Tavaf',
        preparation: {
          overview: 'Tawaf consists of seven counterclockwise circuits around the Kaaba. Diyanet emphasizes that Tawaf requires a state of wudu throughout, and that Raml (walking briskly with short steps) in the first three circuits is a sunnah for men performing Tawaf al-Umrah.',
          details: [
            'Ensure you are in a state of wudu. If wudu breaks during Tawaf, you must renew it and resume from where you stopped.',
            'Men should perform Idtiba (uncovering the right shoulder by passing the upper Ihram cloth under the right arm and over the left shoulder) during Tawaf only.',
            'Begin at the Black Stone (Hajar al-Aswad). Face it, raise your hands (as in prayer), say "Bismillahi Allahu Akbar," and if possible, touch or kiss it. If crowded, simply point toward it with your right hand.',
            'Walk counterclockwise, keeping the Kaaba to your left.',
            'Men perform Raml (brisk walking) in the first three circuits and walk normally in the last four.',
            'Between the Yemeni Corner and the Black Stone, recite the supplication: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar."',
            'There is no specific mandatory dua for each circuit. You may make any supplication or dhikr.',
            'After completing seven circuits, pray two rak\'at behind Maqam Ibrahim if possible, or anywhere in the mosque.',
          ],
          checklist: [
            'In a state of wudu',
            'Men: Idtiba arranged for Tawaf',
            'Know the starting point (Black Stone)',
            'Memorized the supplication between Yemeni Corner and Black Stone',
          ],
        },
        performance: {
          instruction: 'Begin at the Black Stone. Face it, say "Bismillahi Allahu Akbar," and point with your right hand. Walk counterclockwise around the Kaaba, keeping it to your left. Complete 7 circuits. Men: walk briskly in the first 3 rounds.',
          duas: [
            {
              label: 'At the Black Stone (each round)',
              arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
              transliteration: 'Bismillahi, Allahu Akbar',
              translation: 'In the name of Allah, Allah is the Greatest.',
            },
            {
              label: 'Between Yemeni Corner & Black Stone',
              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
              transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar',
              translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the torment of the Fire.',
            },
          ],
          tips: [
            'Keep count of your circuits carefully.',
            'If you lose count, take the lower number you are sure of.',
            'You may make any personal dua during Tawaf.',
            'Stay in wudu throughout. If it breaks, renew and resume.',
          ],
        },
        note: 'Hanafi school: Wudu is a wajib (necessary) condition for Tawaf, not merely sunnah. Breaking wudu during Tawaf means you must stop, renew wudu, and continue from where you left off.',
      },
      {
        id: 'salah',
        titleAr: 'صلاة ركعتين',
        titleEn: 'Prayer at Maqam Ibrahim',
        titleLocal: 'Makam-ı İbrahim\'de Namaz',
        preparation: {
          overview: 'After completing Tawaf, it is wajib (necessary) in the Hanafi school to pray two rak\'at. This prayer should ideally be offered behind Maqam Ibrahim (the Station of Ibrahim), but may be prayed anywhere in Al-Masjid al-Haram if the area is crowded.',
          details: [
            'After completing your seventh circuit, proceed to a spot behind Maqam Ibrahim.',
            'Recite the verse: "And take the Maqam Ibrahim as a place of prayer" (Quran 2:125).',
            'Pray two rak\'at. In the first rak\'ah, it is sunnah to recite Surah Al-Kafirun after Al-Fatiha. In the second rak\'ah, recite Surah Al-Ikhlas after Al-Fatiha.',
            'After the prayer, make dua as you wish.',
            'If the area behind Maqam Ibrahim is too crowded, pray anywhere in the mosque.',
          ],
          checklist: [
            'Completed 7 circuits of Tawaf',
            'Know Surah Al-Kafirun and Surah Al-Ikhlas',
          ],
        },
        performance: {
          instruction: 'Go behind Maqam Ibrahim. Recite "Wattakhidhu min maqami Ibrahima musalla" (And take the Maqam Ibrahim as a place of prayer). Pray 2 rak\'at: Surah Al-Kafirun in the first, Surah Al-Ikhlas in the second.',
          duas: [
            {
              label: 'Before the prayer',
              arabic: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى',
              transliteration: 'Wattakhidhu min maqami Ibrahima musalla',
              translation: 'And take the Station of Ibrahim as a place of prayer. (Quran 2:125)',
            },
          ],
          tips: [
            'If crowded, pray anywhere in the mosque. The prayer is still valid.',
            'Make personal dua after the prayer.',
            'Men should fix their Rida (upper garment) to cover both shoulders now (end of Idtiba).',
          ],
        },
        note: 'In the Hanafi school, this two-rak\'at prayer is wajib (necessary), not merely sunnah. Missing it requires a compensatory sacrifice (dam).',
      },
      {
        id: 'zamzam',
        titleAr: 'شرب ماء زمزم',
        titleEn: 'Drink Zamzam Water',
        titleLocal: 'Zemzem Suyu İçmek',
        preparation: {
          overview: 'After the two rak\'at prayer, proceed to drink Zamzam water. The Prophet (peace be upon him) said: "The water of Zamzam is for whatever purpose it is drunk for." Drinking Zamzam at this point is a recommended act (sunnah).',
          details: [
            'Zamzam water coolers are available throughout Al-Masjid al-Haram.',
            'Face the Qibla (the Kaaba) while drinking.',
            'Say "Bismillah" before drinking.',
            'Drink your fill, as this is sunnah.',
            'Make dua while drinking, as supplications are accepted at this time.',
            'Pour some water on your head and body if you wish.',
          ],
          checklist: [
            'Completed Tawaf prayer',
            'Locate Zamzam water stations',
          ],
        },
        performance: {
          instruction: 'Go to the Zamzam water stations. Face the Qibla. Say "Bismillah." Drink your fill and make dua while drinking.',
          duas: [
            {
              label: 'Before drinking Zamzam',
              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
              transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
              translation: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
            },
          ],
          tips: [
            'There is no limit to how much you may drink.',
            'Make a sincere dua; the Prophet (pbuh) said Zamzam is for whatever it is drunk for.',
          ],
        },
        note: null,
      },
      {
        id: 'sai',
        titleAr: 'السعي',
        titleEn: 'Sa\'i',
        titleLocal: 'Sa\'y',
        preparation: {
          overview: 'Sa\'i is the ritual of walking seven times between the hills of Safa and Marwa, commemorating Hajar\'s search for water for her son Isma\'il. In the Hanafi school, Sa\'i is wajib (necessary). The journey from Safa to Marwa counts as one trip, and from Marwa to Safa as another. You begin at Safa and end at Marwa after seven trips.',
          details: [
            'Exit toward the Safa hill. Upon seeing the Kaaba from Safa (if possible), face it and raise your hands in supplication.',
            'Recite: "Indeed, Safa and Marwa are among the symbols of Allah" (Quran 2:158). This is recited only once, at the beginning.',
            'Then say: "I begin with what Allah began with" and make dua.',
            'Walk from Safa toward Marwa. This is trip 1.',
            'Men should walk briskly (jog lightly) between the two green markers. Women walk at a normal pace throughout.',
            'Upon reaching Marwa, face the Qibla if possible, raise your hands, and make dua.',
            'Walk back to Safa (trip 2). Continue until you complete 7 trips, ending at Marwa.',
            'You may make any dua or dhikr during Sa\'i. There are no specific mandatory supplications for each trip.',
          ],
          checklist: [
            'Completed Tawaf and its prayer',
            'Drank Zamzam water',
            'Know the location of Safa and Marwa',
            'Memorized the opening verse of Sa\'i',
          ],
        },
        performance: {
          instruction: 'Start at Safa. Face the Kaaba if visible, recite the verse, and make dua. Walk to Marwa (trip 1). Men jog between the green markers. At Marwa, face Qibla and make dua. Walk back. Repeat until 7 trips are done (ending at Marwa).',
          duas: [
            {
              label: 'At Safa (first time only)',
              arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
              transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah',
              translation: 'Indeed, Safa and Marwa are among the symbols of Allah. (Quran 2:158)',
            },
            {
              label: 'Then say',
              arabic: 'أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
              transliteration: 'Abda\'u bima bada\'Allahu bih',
              translation: 'I begin with what Allah began with.',
            },
          ],
          tips: [
            'Safa to Marwa = trip 1. Marwa to Safa = trip 2. You must end on trip 7 at Marwa.',
            'Men jog lightly between the green fluorescent markers.',
            'Wudu is recommended but not required for Sa\'i in the Hanafi school.',
            'You may rest on Safa or Marwa if tired.',
          ],
        },
        note: 'Hanafi distinction: Sa\'i is wajib (necessary), not a rukn (pillar). Missing it requires a compensatory sacrifice, but the Umrah is not invalidated.',
      },
      {
        id: 'halq',
        titleAr: 'الحلق أو التقصير',
        titleEn: 'Halq or Taqsir',
        titleLocal: 'Tıraş veya Saç Kısaltma',
        preparation: {
          overview: 'The final step of Umrah is shaving the head (Halq) or trimming the hair (Taqsir). For men, shaving the entire head is preferred (more rewarding). Women trim approximately a fingertip\'s length from the ends of their hair. After this, you exit the state of Ihram and all Ihram restrictions are lifted.',
          details: [
            'Halq (shaving) is more virtuous for men. The Prophet (pbuh) made dua three times for those who shave and once for those who trim.',
            'Taqsir (trimming) means cutting hair from all parts of the head by at least a fingertip\'s length.',
            'Women must only trim (approximately 2-3 cm from the tips of their hair). Women do not shave.',
            'After Halq or Taqsir, you have completed Umrah and exited Ihram.',
            'All previously prohibited actions (perfume, regular clothing, etc.) are now permitted.',
            'Barber shops are available near Al-Masjid al-Haram.',
          ],
          checklist: [
            'Completed Sa\'i',
            'Located a barber or have scissors ready',
          ],
        },
        performance: {
          instruction: 'After completing Sa\'i at Marwa, proceed to have your hair shaved (Halq, preferred for men) or trimmed (Taqsir). Women trim about a fingertip\'s length. You have now completed Umrah. All Ihram restrictions are lifted. Alhamdulillah!',
          duas: [],
          tips: [
            'Men: Halq (full shave) is preferred and more rewarding.',
            'Women: Trim only. Gather your hair and cut about 2-3 cm from the tips.',
            'Barbers are available outside the mosque. Prices are modest.',
            'After this step, change into your regular clothes and offer thanks to Allah.',
          ],
        },
        note: null,
      },
    ],
  },
  {
    id: 'morocco',
    name: 'Ministère des Habous et des Affaires Islamiques',
    nameEn: 'Ministry of Habous and Islamic Affairs',
    country: 'Morocco',
    flag: '🇲🇦',
    school: 'Maliki',
    color: '#006233',
    sourceUrl: 'https://www.habous.gov.ma/',
    sourceLabel: 'Ministry of Habous - Official Guide',
    description: 'Morocco\'s official religious authority, providing guidance according to the Maliki school of jurisprudence. Serves Moroccan pilgrims and the wider Maliki-following North African community.',
    guide: [
      {
        id: 'ihram',
        titleAr: 'الإحرام',
        titleEn: 'Ihram',
        titleLocal: 'Al-Ihram',
        preparation: {
          overview: 'In the Maliki school, the intention (niyyah) alone is sufficient to enter the state of Ihram. The Talbiyah is a strongly recommended sunnah but is not a condition for the validity of Ihram. This is a key distinction from the Hanafi position.',
          details: [
            'Perform ghusl before reaching the Miqat. This is a strongly emphasized sunnah.',
            'Men put on the two white Ihram cloths. Women wear their regular modest clothing with no face veil (niqab) or gloves during Ihram.',
            'It is recommended to pray two rak\'at before making the intention.',
            'Make your intention (niyyah) for Umrah. In the Maliki school, this intention alone establishes Ihram.',
            'Recite the Talbiyah. Though not a condition, it is strongly recommended to begin immediately after the intention.',
            'The Maliki school holds that if one forgets the Talbiyah but made the intention, they are still in Ihram.',
            'Ihram prohibitions apply from the moment of intention.',
          ],
          checklist: [
            'Ihram garments ready',
            'Ghusl performed',
            'Know your Miqat',
            'Talbiyah memorized',
            'Understand Ihram prohibitions',
          ],
        },
        performance: {
          instruction: 'At the Miqat, perform ghusl or wudu. Wear Ihram garments (men). Make your intention for Umrah. Begin reciting the Talbiyah. In Maliki fiqh, the intention alone establishes your Ihram.',
          duas: [
            {
              label: 'Talbiyah',
              arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
              transliteration: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak',
              translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace, and sovereignty belong to You. You have no partner.',
            },
          ],
          tips: [
            'Maliki position: Niyyah alone is sufficient for Ihram. Talbiyah is strongly recommended but not a condition.',
            'Continue reciting the Talbiyah until you reach the Black Stone to begin Tawaf.',
            'Men recite aloud; women recite quietly.',
          ],
        },
        note: 'Maliki distinction: Unlike the Hanafi school, the Maliki school holds that the intention (niyyah) alone is sufficient to enter Ihram. The Talbiyah is a confirmed sunnah (sunnah mu\'akkadah), not a condition.',
      },
      {
        id: 'tawaf',
        titleAr: 'الطواف',
        titleEn: 'Tawaf',
        titleLocal: 'At-Tawaf',
        preparation: {
          overview: 'Tawaf consists of seven counterclockwise circuits around the Kaaba. In the Maliki school, ritual purity (wudu) is a condition (shart) for the validity of Tawaf. Raml (brisk walking in the first three circuits) is considered sunnah for men.',
          details: [
            'Ensure you are in a state of wudu before beginning.',
            'Men perform Idtiba (exposing the right shoulder) during Tawaf.',
            'Begin at the Black Stone. Face it, make takbir (say "Allahu Akbar"), and if possible, kiss or touch it. Otherwise, point toward it with your right hand.',
            'The Maliki school considers that raising both hands when pointing to the Black Stone (as in the start of prayer) is the preferred practice.',
            'Perform Raml (brisk walking) in the first three circuits (sunnah for men).',
            'Walk normally in the remaining four circuits.',
            'Make any dua or dhikr you wish. There are no specific required supplications per circuit.',
            'The supplication between the Yemeni Corner and the Black Stone is recommended.',
            'After seven circuits, proceed to Maqam Ibrahim for the two-rak\'at prayer.',
          ],
          checklist: [
            'In a state of wudu',
            'Men: Idtiba arranged',
            'Know starting point (Black Stone)',
          ],
        },
        performance: {
          instruction: 'Start at the Black Stone. Say "Allahu Akbar" and point toward it. Circle the Kaaba counterclockwise 7 times (Kaaba to your left). Men walk briskly in rounds 1-3, normally in 4-7.',
          duas: [
            {
              label: 'At the Black Stone',
              arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
              transliteration: 'Bismillahi, Allahu Akbar',
              translation: 'In the name of Allah, Allah is the Greatest.',
            },
            {
              label: 'Between Yemeni Corner & Black Stone',
              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
              transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar',
              translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the torment of the Fire.',
            },
          ],
          tips: [
            'In Maliki fiqh, continuity of Tawaf circuits is a condition. Avoid long interruptions.',
            'If wudu breaks, you must restart the entire Tawaf after renewing wudu.',
            'Touch the Yemeni Corner with your right hand if you can reach it; do not kiss it.',
          ],
        },
        note: 'Maliki distinction: If wudu breaks during Tawaf, the Maliki school generally requires restarting the Tawaf entirely, unlike the Hanafi position of resuming from where you stopped.',
      },
      {
        id: 'salah',
        titleAr: 'صلاة ركعتين',
        titleEn: 'Prayer at Maqam Ibrahim',
        titleLocal: 'Salat derrière le Maqam Ibrahim',
        preparation: {
          overview: 'After Tawaf, pray two rak\'at. In the Maliki school, this prayer is a confirmed sunnah (sunnah mu\'akkadah). It should be prayed behind Maqam Ibrahim or anywhere in the mosque if the area is crowded.',
          details: [
            'Approach Maqam Ibrahim and recite the verse (Quran 2:125).',
            'Pray two rak\'at. Recite Surah Al-Kafirun in the first and Surah Al-Ikhlas in the second.',
            'In the Maliki school, the hands are held at the sides (sadl) during prayer, or placed lightly on the chest.',
            'After the prayer, make dua as you wish.',
          ],
          checklist: [
            'Completed 7 circuits of Tawaf',
          ],
        },
        performance: {
          instruction: 'Behind Maqam Ibrahim (or anywhere if crowded), pray 2 rak\'at. Recite Al-Kafirun in the first rak\'ah and Al-Ikhlas in the second. Make dua afterward.',
          duas: [
            {
              label: 'Before the prayer',
              arabic: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى',
              transliteration: 'Wattakhidhu min maqami Ibrahima musalla',
              translation: 'And take the Station of Ibrahim as a place of prayer. (Quran 2:125)',
            },
          ],
          tips: [
            'In the Maliki school, this prayer is sunnah mu\'akkadah, not wajib.',
            'If the area is very crowded, you may pray anywhere in the mosque.',
          ],
        },
        note: 'Maliki distinction: This two-rak\'at prayer is a confirmed sunnah, not wajib as in the Hanafi school. However, it is strongly emphasized and should not be omitted without reason.',
      },
      {
        id: 'zamzam',
        titleAr: 'شرب ماء زمزم',
        titleEn: 'Drink Zamzam Water',
        titleLocal: 'Boire l\'eau de Zamzam',
        preparation: {
          overview: 'Drinking Zamzam water after the Tawaf prayer is a recommended act. Face the Qibla, say Bismillah, drink your fill, and make dua.',
          details: [
            'Zamzam water stations are located throughout the mosque.',
            'Face the Qibla while drinking.',
            'Say "Bismillah" before drinking.',
            'Make dua while drinking; supplications are answered at this time.',
            'Drink standing, as the Prophet (pbuh) drank Zamzam standing.',
          ],
          checklist: [
            'Completed Tawaf prayer',
          ],
        },
        performance: {
          instruction: 'Go to the Zamzam water stations. Face the Qibla, say "Bismillah," drink your fill, and make dua.',
          duas: [
            {
              label: 'Supplication while drinking',
              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
              transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
              translation: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
            },
          ],
          tips: [
            'The Prophet (pbuh) said: "Zamzam water is for whatever purpose it is drunk for."',
          ],
        },
        note: null,
      },
      {
        id: 'sai',
        titleAr: 'السعي',
        titleEn: 'Sa\'i',
        titleLocal: 'As-Sa\'y',
        preparation: {
          overview: 'Sa\'i between Safa and Marwa is a rukn (pillar) of Umrah in the Maliki school, meaning it cannot be compensated by a sacrifice if omitted; it must be performed. It consists of seven trips: beginning at Safa and ending at Marwa.',
          details: [
            'Proceed to Safa. Upon climbing it, face the Kaaba if visible.',
            'Recite the verse: "Indeed, Safa and Marwa are among the symbols of Allah" (Quran 2:158). This is recited only at the start.',
            'Make dua at Safa.',
            'Walk from Safa to Marwa (trip 1). Men should walk briskly between the green markers.',
            'At Marwa, face the Qibla and make dua.',
            'Walk back to Safa (trip 2). Continue until 7 trips are completed, ending at Marwa.',
            'Wudu is recommended but not a condition for Sa\'i in the Maliki school.',
          ],
          checklist: [
            'Completed Tawaf, prayer, and Zamzam',
            'Know location of Safa and Marwa',
            'Memorized the opening verse',
          ],
        },
        performance: {
          instruction: 'At Safa, face the Kaaba, recite the verse, and make dua. Walk to Marwa (trip 1). Men jog between the green markers. At Marwa, make dua. Walk back. Complete 7 trips, ending at Marwa.',
          duas: [
            {
              label: 'At Safa (first time only)',
              arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
              transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah',
              translation: 'Indeed, Safa and Marwa are among the symbols of Allah. (Quran 2:158)',
            },
          ],
          tips: [
            'In Maliki fiqh, Sa\'i is a rukn (pillar). It cannot be compensated; it must be performed.',
            'Continuity is recommended but short breaks (for rest, water) are permitted.',
            'Count carefully: Safa to Marwa = 1, Marwa to Safa = 2, ending at Marwa on trip 7.',
          ],
        },
        note: 'Maliki distinction: Sa\'i is a rukn (pillar) of Umrah, not merely wajib. Omitting it invalidates the Umrah, and it cannot be compensated by a sacrifice.',
      },
      {
        id: 'halq',
        titleAr: 'الحلق أو التقصير',
        titleEn: 'Halq or Taqsir',
        titleLocal: 'Al-Halq aw At-Taqsir',
        preparation: {
          overview: 'Shaving (Halq) or trimming (Taqsir) the hair completes the Umrah. Halq is preferred for men. Women trim a small amount from the ends of their hair. After this, all Ihram restrictions are lifted.',
          details: [
            'Halq (complete shaving) is more rewarding for men.',
            'Taqsir means cutting at least a fingertip\'s length from the hair.',
            'In the Maliki school, the minimum for Taqsir is to cut from most of the head (not just a small portion).',
            'Women trim about one to two centimeters from the ends of their hair.',
            'Barbers are available near the Haram.',
            'After Halq or Taqsir, you have completed Umrah. Praise Allah!',
          ],
          checklist: [
            'Completed Sa\'i at Marwa',
            'Located a barber or have scissors',
          ],
        },
        performance: {
          instruction: 'After ending Sa\'i at Marwa, proceed to have your hair shaved (Halq, preferred for men) or trimmed (Taqsir). Women trim about 1-2 cm from the ends. Your Umrah is now complete. Alhamdulillah!',
          duas: [],
          tips: [
            'Maliki school: Taqsir must cover most of the head, not just a few strands.',
            'Halq is preferred but not required.',
            'After this, change into regular clothes. All Ihram restrictions are lifted.',
          ],
        },
        note: 'Maliki distinction: For Taqsir to be valid, the trimming must cover the majority of the head (or at least a significant portion), not just a small section.',
      },
    ],
  },
  {
    id: 'saudi',
    name: 'الرئاسة العامة لشؤون المسجد الحرام والمسجد النبوي',
    nameEn: 'General Presidency of the Two Holy Mosques',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    school: 'General',
    color: '#006C35',
    sourceUrl: 'https://www.nusuk.sa/',
    sourceLabel: 'Nusuk.sa - Official Saudi Portal',
    description: 'The official Saudi authority overseeing the Two Holy Mosques. Provides universal, practical guidance for all pilgrims regardless of school of thought.',
    guide: [
      {
        id: 'ihram',
        titleAr: 'الإحرام',
        titleEn: 'Ihram',
        titleLocal: 'الإحرام',
        preparation: {
          overview: 'Ihram is the first obligation of Umrah. You must enter the state of Ihram at or before the designated Miqat for your route. The Saudi pilgrimage authority emphasizes practical preparation and awareness of the Miqat locations.',
          details: [
            'Miqat locations: Dhul Hulayfah (for those coming from Madinah), Al-Juhfah (from Syria/Egypt/Morocco direction), Qarn al-Manazil (from Najd/Riyadh), Yalamlam (from Yemen), Dhat Irq (from Iraq). Air travelers enter Ihram before or at the Miqat as announced on the flight.',
            'Perform ghusl or wudu before reaching the Miqat.',
            'Men wear the two white unstitched Ihram garments. Women wear their normal modest clothing.',
            'Make the intention (niyyah) for Umrah: state in your heart that you intend to perform Umrah for the sake of Allah.',
            'Recite the Talbiyah aloud (men) or quietly (women).',
            'Continue reciting the Talbiyah until you begin Tawaf.',
            'Prohibitions of Ihram include: cutting hair or nails, wearing perfume, covering the head (men), wearing fitted/stitched clothing (men), hunting, marital relations.',
          ],
          checklist: [
            'Know your Miqat based on your travel route',
            'Ihram garments packed (men)',
            'Ghusl supplies available',
            'Talbiyah memorized',
            'Understand all Ihram prohibitions',
          ],
        },
        performance: {
          instruction: 'Before passing the Miqat: perform ghusl/wudu, wear Ihram garments, make your intention for Umrah, and begin the Talbiyah. Keep reciting it until you reach the Kaaba for Tawaf.',
          duas: [
            {
              label: 'Talbiyah',
              arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
              transliteration: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak',
              translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace, and sovereignty belong to You. You have no partner.',
            },
          ],
          tips: [
            'If traveling by air, most airlines announce when you are approaching the Miqat.',
            'You may enter Ihram at the hotel in Makkah if you are already within the Miqat boundary (for Makkah residents, Ihram is from the boundary of the Haram).',
            'If you pass the Miqat without Ihram, you must return to it or offer a sacrifice (dam).',
          ],
        },
        note: 'The Saudi authority provides Miqat-specific guidance for each travel route. Check the Nusuk app for real-time updates and Miqat notifications during your journey.',
      },
      {
        id: 'tawaf',
        titleAr: 'الطواف',
        titleEn: 'Tawaf',
        titleLocal: 'الطواف',
        preparation: {
          overview: 'Tawaf is the act of circling the Kaaba seven times in a counterclockwise direction. The Saudi authority provides practical guidance on navigating the Tawaf area, which can be performed on multiple floors of Al-Masjid al-Haram.',
          details: [
            'Ensure you have wudu before starting.',
            'Tawaf can be performed on the ground floor (closest to the Kaaba), the first floor, the roof level, or the expanded Mataf area. All are valid.',
            'Begin at the Black Stone corner. Align yourself with the green light indicator on the wall of the mosque if you cannot see the Black Stone.',
            'Face the Black Stone, say "Bismillahi Allahu Akbar." If you can reach it, touch or kiss it. Otherwise, point with your right hand.',
            'Walk counterclockwise. The Kaaba must always be to your left.',
            'Men perform Raml in the first three circuits and Idtiba throughout Tawaf.',
            'Complete 7 circuits. Each circuit starts and ends at the Black Stone.',
            'After Tawaf, pray 2 rak\'at behind Maqam Ibrahim.',
          ],
          checklist: [
            'In a state of wudu',
            'Know the location of the Black Stone (green light marker)',
            'Men: Idtiba prepared',
          ],
        },
        performance: {
          instruction: 'At the Black Stone (or the green light marker), say "Bismillahi Allahu Akbar" and point with your right hand. Walk counterclockwise around the Kaaba (Kaaba to your left). Complete 7 full circuits.',
          duas: [
            {
              label: 'At the Black Stone',
              arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
              transliteration: 'Bismillahi, Allahu Akbar',
              translation: 'In the name of Allah, Allah is the Greatest.',
            },
            {
              label: 'Between Yemeni Corner & Black Stone',
              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
              transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar',
              translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the torment of the Fire.',
            },
          ],
          tips: [
            'If the ground floor is too crowded, upper floors are less congested and equally valid.',
            'The green light on the wall helps you identify the Black Stone line from upper floors.',
            'Wheelchairs are available for those who need them.',
            'Stay calm in crowded areas. Patience is part of the worship.',
          ],
        },
        note: 'Practical note: The Tawaf area has been expanded significantly. Upper floors and the roof are less crowded. Electric wheelchairs can be rented from designated locations.',
      },
      {
        id: 'salah',
        titleAr: 'صلاة ركعتين',
        titleEn: 'Prayer at Maqam Ibrahim',
        titleLocal: 'صلاة ركعتين خلف مقام إبراهيم',
        preparation: {
          overview: 'After completing Tawaf, pray two rak\'at behind Maqam Ibrahim (the Station of Ibrahim). If the area directly behind the Maqam is too crowded, you may pray anywhere in Al-Masjid al-Haram.',
          details: [
            'Approach Maqam Ibrahim after Tawaf.',
            'Recite: "And take the Maqam Ibrahim as a place of prayer" (Quran 2:125).',
            'Pray two rak\'at. Recite Surah Al-Kafirun in the first rak\'ah and Surah Al-Ikhlas in the second.',
            'The area behind Maqam Ibrahim is often very crowded. Praying anywhere in the mosque is valid.',
            'Make dua after the prayer.',
          ],
          checklist: [
            'Completed 7 circuits of Tawaf',
          ],
        },
        performance: {
          instruction: 'Go to Maqam Ibrahim (or any spot in the mosque if crowded). Pray 2 rak\'at: Al-Kafirun in the first, Al-Ikhlas in the second. Make dua afterward.',
          duas: [
            {
              label: 'Before the prayer',
              arabic: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى',
              transliteration: 'Wattakhidhu min maqami Ibrahima musalla',
              translation: 'And take the Station of Ibrahim as a place of prayer. (Quran 2:125)',
            },
          ],
          tips: [
            'Do not block the Tawaf path while praying.',
            'If you pray on the upper floor, face the direction of the Maqam.',
          ],
        },
        note: null,
      },
      {
        id: 'zamzam',
        titleAr: 'شرب ماء زمزم',
        titleEn: 'Drink Zamzam Water',
        titleLocal: 'شرب ماء زمزم',
        preparation: {
          overview: 'After the prayer, drink Zamzam water from the dispensers available throughout the mosque. This is a sunnah act.',
          details: [
            'Zamzam water coolers are available on every floor and throughout the mosque.',
            'Say "Bismillah" before drinking.',
            'Face the Qibla if possible.',
            'Make dua while drinking.',
          ],
          checklist: [
            'Completed Tawaf prayer',
          ],
        },
        performance: {
          instruction: 'Proceed to any Zamzam water station. Say "Bismillah," face the Qibla, drink your fill, and make dua.',
          duas: [
            {
              label: 'Supplication while drinking',
              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
              transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
              translation: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
            },
          ],
          tips: [
            'Zamzam water is freely available. Bring a small container if you wish to take some back.',
          ],
        },
        note: null,
      },
      {
        id: 'sai',
        titleAr: 'السعي',
        titleEn: 'Sa\'i',
        titleLocal: 'السعي بين الصفا والمروة',
        preparation: {
          overview: 'Sa\'i is the ritual walk between the hills of Safa and Marwa, performed seven times. The new Sa\'i area (Masa\'a) is air-conditioned and has multiple floors, making it accessible and comfortable.',
          details: [
            'Head to Safa through the designated exit from the Tawaf area.',
            'At Safa, face the Kaaba (if visible), recite the verse (Quran 2:158), and make dua.',
            'Walk from Safa to Marwa (trip 1). Men walk briskly between the green fluorescent lights.',
            'At Marwa, face the Qibla and make dua.',
            'Walk back to Safa (trip 2). Continue for 7 trips, ending at Marwa.',
            'The Sa\'i area has ground floor and upper floors. All floors are valid.',
            'Wheelchairs and electric carts are available for those with mobility issues.',
          ],
          checklist: [
            'Completed Tawaf, prayer, and Zamzam',
            'Know the direction from the mosque to the Safa entrance',
          ],
        },
        performance: {
          instruction: 'At Safa, face the Kaaba, recite the verse, and make dua. Walk to Marwa (trip 1). Men jog between the green lights. At Marwa, make dua. Continue for 7 trips (end at Marwa).',
          duas: [
            {
              label: 'At Safa (first time)',
              arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
              transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah',
              translation: 'Indeed, Safa and Marwa are among the symbols of Allah. (Quran 2:158)',
            },
          ],
          tips: [
            'Upper floors are less crowded and equally valid.',
            'Stay hydrated; water coolers are available along the Sa\'i path.',
            'The green lights clearly mark the jogging area for men.',
          ],
        },
        note: 'The Masa\'a (Sa\'i corridor) has been expanded to four floors. Escalators and elevators connect all levels.',
      },
      {
        id: 'halq',
        titleAr: 'الحلق أو التقصير',
        titleEn: 'Halq or Taqsir',
        titleLocal: 'الحلق أو التقصير',
        preparation: {
          overview: 'The final step is shaving (Halq) or trimming (Taqsir) the hair. This completes the Umrah and lifts all Ihram restrictions. Licensed barber shops are located near the Haram.',
          details: [
            'Halq (full head shave) is more rewarding for men.',
            'Taqsir (trimming at least a fingertip length from all parts of the head) is also valid.',
            'Women trim about 1-2 cm from the tips of their hair.',
            'Licensed barber shops are available outside the mosque, especially near the Marwa exit.',
            'After this step, all Ihram restrictions are lifted. You may change into regular clothing.',
          ],
          checklist: [
            'Completed Sa\'i (ending at Marwa)',
            'Located a barber shop near the Marwa exit',
          ],
        },
        performance: {
          instruction: 'Exit near Marwa and go to a barber shop. Men: have your head shaved (preferred) or trimmed. Women: trim about 1-2 cm. Your Umrah is complete! Change into regular clothes.',
          duas: [],
          tips: [
            'Barber shops are clearly marked outside the mosque.',
            'Prices are regulated and affordable.',
            'Congratulations on completing your Umrah!',
          ],
        },
        note: null,
      },
    ],
  },
  {
    id: 'azhar',
    name: 'الأزهر الشريف',
    nameEn: 'Al-Azhar Al-Sharif',
    country: 'Egypt',
    flag: '🇪🇬',
    school: 'Shafi\'i',
    color: '#CE1126',
    sourceUrl: 'https://www.azhar.eg/',
    sourceLabel: 'Al-Azhar Official Portal',
    description: 'The foremost institution of Sunni Islamic learning, headquartered in Cairo. Al-Azhar provides authoritative guidance primarily reflecting the Shafi\'i school, which is predominant in Egypt and much of Southeast Asia.',
    guide: [
      {
        id: 'ihram',
        titleAr: 'الإحرام',
        titleEn: 'Ihram',
        titleLocal: 'الإحرام',
        preparation: {
          overview: 'In the Shafi\'i school, Ihram is established by the intention (niyyah) alone. The Talbiyah is a sunnah that should be recited immediately after the intention, but it is not a condition for the validity of Ihram. The Shafi\'i school emphasizes the centrality of the heart\'s intention.',
          details: [
            'Perform ghusl before reaching the Miqat. This is a sunnah.',
            'It is also sunnah to apply perfume to the body (not the Ihram garments) before making the intention, as the Prophet (pbuh) did.',
            'Men wear the two white unstitched garments. Women wear modest clothing.',
            'Pray two rak\'at if it is not a disliked time for prayer.',
            'Make the intention (niyyah) for Umrah in your heart. You may verbalize it: "Labbayk Allahumma Umratan" (Here I am, O Allah, for Umrah).',
            'In the Shafi\'i school, the intention alone establishes Ihram.',
            'Begin the Talbiyah immediately. The Shafi\'i school considers the Talbiyah to be a sunnah, and it is strongly encouraged to recite it frequently.',
          ],
          checklist: [
            'Ihram garments ready',
            'Ghusl performed',
            'Perfume applied to body (sunnah, before intention)',
            'Know your Miqat',
            'Talbiyah memorized',
          ],
        },
        performance: {
          instruction: 'At the Miqat: ghusl/wudu, Ihram garments, optional perfume on body. Make your niyyah for Umrah. In Shafi\'i fiqh, the intention alone establishes Ihram. Then begin the Talbiyah.',
          duas: [
            {
              label: 'Talbiyah',
              arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
              transliteration: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak',
              translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace, and sovereignty belong to You. You have no partner.',
            },
          ],
          tips: [
            'Shafi\'i position: Niyyah alone is sufficient for Ihram.',
            'Applying perfume to the body (not the garments) before the intention is sunnah.',
            'Recite the Talbiyah frequently throughout the journey.',
          ],
        },
        note: 'Shafi\'i distinction: Like the Maliki school, the Shafi\'i school holds that intention alone suffices for Ihram. Additionally, applying perfume to the body before making the intention is a specific sunnah emphasized in this school.',
      },
      {
        id: 'tawaf',
        titleAr: 'الطواف',
        titleEn: 'Tawaf',
        titleLocal: 'الطواف',
        preparation: {
          overview: 'Tawaf is a rukn (pillar) of Umrah in the Shafi\'i school. It consists of seven counterclockwise circuits around the Kaaba. Ritual purity (wudu) is a condition for its validity.',
          details: [
            'Being in a state of wudu is required throughout Tawaf.',
            'Men perform Idtiba (right shoulder exposed) and Raml (brisk walking in first three circuits).',
            'Start at the Black Stone. The Shafi\'i school recommends touching or kissing the Black Stone if possible. If not, point with your right hand and say the takbir.',
            'Walk counterclockwise, keeping the Kaaba to your left.',
            'There are no mandatory specific duas for each circuit. Make any supplication you wish.',
            'Between the Yemeni Corner and the Black Stone, recite the well-known supplication.',
            'If you can touch the Yemeni Corner, do so with your right hand without kissing it.',
            'After 7 circuits, proceed to pray 2 rak\'at behind Maqam Ibrahim.',
          ],
          checklist: [
            'State of wudu confirmed',
            'Men: Idtiba arranged',
            'Aware of Black Stone starting position',
          ],
        },
        performance: {
          instruction: 'Begin at the Black Stone. Point with your right hand and say "Bismillahi Allahu Akbar." Circle the Kaaba counterclockwise 7 times. Men: brisk walking in rounds 1-3.',
          duas: [
            {
              label: 'At the Black Stone',
              arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
              transliteration: 'Bismillahi, Allahu Akbar',
              translation: 'In the name of Allah, Allah is the Greatest.',
            },
            {
              label: 'Between Yemeni Corner & Black Stone',
              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
              transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar',
              translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the torment of the Fire.',
            },
          ],
          tips: [
            'Tawaf is a rukn (pillar); it must be performed and cannot be compensated by sacrifice.',
            'In Shafi\'i fiqh, Tawaf requires wudu, covering the awrah, and walking (if able).',
            'If wudu breaks, renew it. You may resume from where you stopped.',
          ],
        },
        note: 'Shafi\'i distinction: Tawaf is a rukn (pillar) of Umrah. It is absolutely essential and cannot be substituted or compensated. Wudu is strictly required throughout.',
      },
      {
        id: 'salah',
        titleAr: 'صلاة ركعتين',
        titleEn: 'Prayer at Maqam Ibrahim',
        titleLocal: 'صلاة خلف المقام',
        preparation: {
          overview: 'After completing Tawaf, pray two rak\'at. In the Shafi\'i school, this is a sunnah mu\'akkadah (confirmed sunnah). Pray behind Maqam Ibrahim, or anywhere in the mosque if the area is crowded.',
          details: [
            'Recite the verse (Quran 2:125) before praying.',
            'Pray two rak\'at: Surah Al-Kafirun in the first, Surah Al-Ikhlas in the second.',
            'Make dua after the prayer.',
          ],
          checklist: [
            'Completed 7 circuits of Tawaf',
          ],
        },
        performance: {
          instruction: 'Pray 2 rak\'at behind Maqam Ibrahim (or anywhere in the mosque). Al-Kafirun in the first rak\'ah, Al-Ikhlas in the second.',
          duas: [
            {
              label: 'Before the prayer',
              arabic: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى',
              transliteration: 'Wattakhidhu min maqami Ibrahima musalla',
              translation: 'And take the Station of Ibrahim as a place of prayer. (Quran 2:125)',
            },
          ],
          tips: [
            'This prayer is sunnah mu\'akkadah in the Shafi\'i school.',
          ],
        },
        note: null,
      },
      {
        id: 'zamzam',
        titleAr: 'شرب ماء زمزم',
        titleEn: 'Drink Zamzam Water',
        titleLocal: 'شرب ماء زمزم',
        preparation: {
          overview: 'Drink Zamzam water after the prayer. Face the Qibla, say Bismillah, and make dua while drinking. The Shafi\'i scholars particularly emphasize making dua at this moment.',
          details: [
            'Proceed to a Zamzam water station.',
            'Face the Qibla and say "Bismillah."',
            'Drink standing, as reported from the Prophet (pbuh).',
            'Make dua while drinking. Imam Shafi\'i himself said: "I drink Zamzam for three things: for knowledge, for increase in provision, and for a good end."',
          ],
          checklist: [
            'Completed Tawaf prayer',
          ],
        },
        performance: {
          instruction: 'Go to a Zamzam station. Face the Qibla, say "Bismillah," drink your fill, and make sincere dua.',
          duas: [
            {
              label: 'Supplication while drinking',
              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
              transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
              translation: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
            },
          ],
          tips: [
            'Imam Shafi\'i specifically recommended drinking Zamzam with clear intentions.',
          ],
        },
        note: null,
      },
      {
        id: 'sai',
        titleAr: 'السعي',
        titleEn: 'Sa\'i',
        titleLocal: 'السعي',
        preparation: {
          overview: 'Sa\'i is a rukn (pillar) of Umrah in the Shafi\'i school. It consists of seven trips between Safa and Marwa. The Shafi\'i school emphasizes that Sa\'i must be performed after a valid Tawaf.',
          details: [
            'Proceed to Safa after Tawaf, the prayer, and Zamzam.',
            'At Safa, face the Kaaba and recite the verse (Quran 2:158).',
            'Make takbir three times and dua at Safa.',
            'Walk from Safa to Marwa (trip 1). Men walk briskly between the green markers.',
            'At Marwa, face the Qibla and make dua.',
            'Complete 7 trips (end at Marwa).',
            'The Shafi\'i school requires that Sa\'i be performed after a valid Tawaf. Sa\'i without a preceding Tawaf is not valid.',
            'Wudu is recommended but not required for Sa\'i.',
          ],
          checklist: [
            'Completed valid Tawaf and prayer',
            'Know the Safa entrance from the mosque',
          ],
        },
        performance: {
          instruction: 'At Safa: face the Kaaba, recite the verse, make takbir 3 times, and make dua. Walk to Marwa. Men jog between the green markers. At Marwa, make dua. Complete 7 trips (end at Marwa).',
          duas: [
            {
              label: 'At Safa (first time)',
              arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
              transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah',
              translation: 'Indeed, Safa and Marwa are among the symbols of Allah. (Quran 2:158)',
            },
          ],
          tips: [
            'Sa\'i is a rukn in the Shafi\'i school; it must be performed.',
            'Sa\'i must follow a valid Tawaf.',
            'The Shafi\'i school emphasizes making takbir three times at Safa and Marwa.',
          ],
        },
        note: 'Shafi\'i distinction: Sa\'i is a rukn (pillar). It must follow a valid Tawaf, and cannot stand alone. Making takbir three times at both Safa and Marwa is specifically emphasized.',
      },
      {
        id: 'halq',
        titleAr: 'الحلق أو التقصير',
        titleEn: 'Halq or Taqsir',
        titleLocal: 'الحلق أو التقصير',
        preparation: {
          overview: 'Halq (shaving) or Taqsir (trimming) completes the Umrah. In the Shafi\'i school, the minimum for Taqsir is cutting three hairs. However, shaving the entire head is strongly preferred for men.',
          details: [
            'Halq (full shave) is preferred and more rewarding for men.',
            'The Shafi\'i school\'s minimum for Taqsir is removing at least three hairs from the head.',
            'Women trim about a fingertip\'s length from the ends of their hair.',
            'After this, all Ihram restrictions are lifted.',
          ],
          checklist: [
            'Completed Sa\'i',
          ],
        },
        performance: {
          instruction: 'After Sa\'i, shave your head (men, preferred) or trim your hair. Women trim about a fingertip\'s length. Your Umrah is complete! Alhamdulillah.',
          duas: [],
          tips: [
            'Shafi\'i minimum: at least 3 hairs must be removed for Taqsir.',
            'Full head shave is strongly recommended for men.',
            'After this, you are free from all Ihram restrictions.',
          ],
        },
        note: 'Shafi\'i distinction: The technical minimum for Taqsir is removing three hairs, though this is the absolute minimum and shaving the full head is strongly preferred.',
      },
    ],
  },
  {
    id: 'muis',
    name: 'Majlis Ugama Islam Singapura',
    nameEn: 'Islamic Religious Council of Singapore',
    country: 'Singapore',
    flag: '🇸🇬',
    school: 'Shafi\'i',
    color: '#EF3340',
    sourceUrl: 'https://www.muis.gov.sg/',
    sourceLabel: 'MUIS Official Portal',
    description: 'Singapore\'s Islamic Religious Council provides well-organized, English-language Umrah guidance following the Shafi\'i school. Known for clear, modern, and practical documentation for Southeast Asian pilgrims.',
    guide: [
      {
        id: 'ihram',
        titleAr: 'الإحرام',
        titleEn: 'Ihram',
        titleLocal: 'Ihram',
        preparation: {
          overview: 'MUIS provides practical, step-by-step guidance for Singaporean pilgrims. Following the Shafi\'i school, Ihram is established by intention alone. MUIS emphasizes the importance of understanding the Ihram prohibitions clearly before the journey.',
          details: [
            'Perform ghusl (full body wash) before reaching the Miqat. On the flight, the pilot will announce the Miqat approach.',
            'Men wear the two-piece white Ihram cloth. Women wear their normal modest attire.',
            'It is sunnah to apply perfume to the body before making the intention.',
            'Make the niyyah (intention) for Umrah. You may say: "Labbayk Allahumma Umratan" (Here I am, O Allah, for Umrah).',
            'Begin the Talbiyah immediately after the intention. In the Shafi\'i school, the intention establishes Ihram, and the Talbiyah is a sunnah.',
            'MUIS provides a concise Ihram prohibitions card that pilgrims can carry with them.',
            'Continue the Talbiyah until you begin Tawaf.',
          ],
          checklist: [
            'Ihram garments packed (men)',
            'Ghusl performed (can be done before departing the hotel or at the airport)',
            'MUIS Umrah guide/booklet on hand',
            'Talbiyah memorized',
            'Ihram prohibitions understood',
          ],
        },
        performance: {
          instruction: 'Before the Miqat: ghusl/wudu, wear Ihram garments (men). Make your niyyah for Umrah. Begin the Talbiyah. Continue reciting until you start Tawaf.',
          duas: [
            {
              label: 'Talbiyah',
              arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
              transliteration: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak',
              translation: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace, and sovereignty belong to You. You have no partner.',
            },
          ],
          tips: [
            'For flights from Singapore, the Miqat is Yalamlam (or as announced by the pilot).',
            'Enter Ihram at the hotel or aboard the flight before the Miqat.',
            'Carry the MUIS Umrah guide booklet for quick reference.',
          ],
        },
        note: 'MUIS provides comprehensive printed and digital guides in English and Malay for Singaporean pilgrims, including a handy Ihram prohibitions checklist.',
      },
      {
        id: 'tawaf',
        titleAr: 'الطواف',
        titleEn: 'Tawaf',
        titleLocal: 'Tawaf',
        preparation: {
          overview: 'Following the Shafi\'i school, MUIS emphasizes that Tawaf is a rukn (pillar) of Umrah. Wudu is required throughout, and the seven counterclockwise circuits must be completed without major interruption.',
          details: [
            'Ensure you are in wudu.',
            'Men: arrange Idtiba and perform Raml in the first three circuits.',
            'Begin at the Black Stone. Point toward it with your right hand and say the takbir.',
            'Walk counterclockwise. The Kaaba is always to your left.',
            'Make any dua you wish during each circuit.',
            'Between the Yemeni Corner and the Black Stone, recite the recommended supplication.',
            'Complete 7 circuits.',
            'Pray 2 rak\'at behind Maqam Ibrahim after Tawaf.',
          ],
          checklist: [
            'Wudu confirmed',
            'Men: Idtiba arranged',
          ],
        },
        performance: {
          instruction: 'At the Black Stone, say "Bismillahi Allahu Akbar" and point with your right hand. Walk counterclockwise around the Kaaba 7 times. Men: brisk walk in rounds 1-3. Then pray 2 rak\'at.',
          duas: [
            {
              label: 'At the Black Stone',
              arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
              transliteration: 'Bismillahi, Allahu Akbar',
              translation: 'In the name of Allah, Allah is the Greatest.',
            },
            {
              label: 'Between Yemeni Corner & Black Stone',
              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
              transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar',
              translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the torment of the Fire.',
            },
          ],
          tips: [
            'MUIS recommends using the upper floors if the ground floor is too crowded.',
            'Keep track of rounds carefully. Use a tally counter or the Tawaf counter on this page.',
            'Stay calm and patient in crowds.',
          ],
        },
        note: null,
      },
      {
        id: 'salah',
        titleAr: 'صلاة ركعتين',
        titleEn: 'Prayer at Maqam Ibrahim',
        titleLocal: 'Solat Sunat Tawaf',
        preparation: {
          overview: 'Pray two rak\'at after Tawaf. This is a sunnah mu\'akkadah. Pray behind Maqam Ibrahim or anywhere in the mosque.',
          details: [
            'Recite the verse (Quran 2:125) upon approaching Maqam Ibrahim.',
            'Pray two rak\'at: Al-Kafirun in the first, Al-Ikhlas in the second.',
            'Make dua after the prayer.',
          ],
          checklist: ['Completed Tawaf'],
        },
        performance: {
          instruction: 'Pray 2 rak\'at behind Maqam Ibrahim or anywhere in the mosque. Al-Kafirun in the first rak\'ah, Al-Ikhlas in the second.',
          duas: [
            {
              label: 'Before the prayer',
              arabic: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى',
              transliteration: 'Wattakhidhu min maqami Ibrahima musalla',
              translation: 'And take the Station of Ibrahim as a place of prayer. (Quran 2:125)',
            },
          ],
          tips: ['If crowded near the Maqam, do not obstruct others. Pray anywhere in the mosque.'],
        },
        note: null,
      },
      {
        id: 'zamzam',
        titleAr: 'شرب ماء زمزم',
        titleEn: 'Drink Zamzam Water',
        titleLocal: 'Minum Air Zamzam',
        preparation: {
          overview: 'Drink Zamzam water after the prayer. Make dua while drinking.',
          details: [
            'Zamzam dispensers are available throughout the mosque.',
            'Say "Bismillah" and face the Qibla.',
            'Make dua while drinking.',
          ],
          checklist: ['Completed Tawaf prayer'],
        },
        performance: {
          instruction: 'Go to a Zamzam dispenser. Face the Qibla, say "Bismillah," drink, and make dua.',
          duas: [
            {
              label: 'Supplication',
              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
              transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
              translation: 'O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every illness.',
            },
          ],
          tips: ['Bring a small bottle to take Zamzam water back to your accommodation.'],
        },
        note: null,
      },
      {
        id: 'sai',
        titleAr: 'السعي',
        titleEn: 'Sa\'i',
        titleLocal: 'Sa\'ie',
        preparation: {
          overview: 'Sa\'i is a rukn (pillar) in the Shafi\'i school. MUIS guides pilgrims through seven trips between Safa and Marwa with clear, practical instructions.',
          details: [
            'Head to Safa after the Tawaf prayer and Zamzam.',
            'At Safa, face the Kaaba, recite the verse, and make dua.',
            'Walk from Safa to Marwa (trip 1). Men walk briskly between the green lights.',
            'At Marwa, face the Qibla and make dua.',
            'Complete 7 trips, ending at Marwa.',
          ],
          checklist: ['Completed Tawaf, prayer, and Zamzam', 'Know the Safa entrance'],
        },
        performance: {
          instruction: 'At Safa: face the Kaaba, recite the verse, and make dua. Walk to Marwa (trip 1). Men jog between green lights. At Marwa, make dua. Complete 7 trips (end at Marwa).',
          duas: [
            {
              label: 'At Safa (first time)',
              arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
              transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah',
              translation: 'Indeed, Safa and Marwa are among the symbols of Allah. (Quran 2:158)',
            },
          ],
          tips: [
            'Use the upper floor of the Masa\'a if the ground floor is crowded.',
            'Water coolers are available along the path.',
            'Count carefully: end at Marwa on trip 7.',
          ],
        },
        note: null,
      },
      {
        id: 'halq',
        titleAr: 'الحلق أو التقصير',
        titleEn: 'Halq or Taqsir',
        titleLocal: 'Cukur atau Gunting Rambut',
        preparation: {
          overview: 'The final step. Shave (Halq) or trim (Taqsir) the hair. This completes Umrah and lifts all Ihram restrictions.',
          details: [
            'Halq (full shave) is preferred for men.',
            'Taqsir (trimming): minimum three hairs in the Shafi\'i school.',
            'Women trim about a fingertip\'s length.',
            'Barber shops are available near the mosque.',
          ],
          checklist: ['Completed Sa\'i'],
        },
        performance: {
          instruction: 'After Sa\'i, go to a barber. Men: shave (preferred) or trim. Women: trim about a fingertip\'s length. Your Umrah is complete! Alhamdulillah.',
          duas: [],
          tips: [
            'Barbers are readily available near the Marwa exit.',
            'After this, put on regular clothes and enjoy your stay in Makkah.',
            'Make dua of gratitude for completing Umrah.',
          ],
        },
        note: null,
      },
    ],
  },
  {
    id: 'paris',
    name: 'Grande Mosquée de Paris',
    nameEn: 'Grand Mosque of Paris',
    country: 'France',
    flag: '🇫🇷',
    school: 'Maliki',
    color: '#002395',
    sourceUrl: 'https://www.mosqueedeparis.net/',
    sourceLabel: 'Grande Mosquée de Paris',
    description: 'The Grand Mosque of Paris serves as a key reference for the large French-speaking Muslim community in France and francophone Africa. Guidance follows the Maliki school, which is predominant among North African Muslims.',
    guide: [
      {
        id: 'ihram',
        titleAr: 'الإحرام',
        titleEn: 'Ihram',
        titleLocal: 'L\'Ihram — La sacralisation',
        preparation: {
          overview: 'Following the Maliki school, the Grande Mosquée de Paris teaches that the intention (niyyah) alone is sufficient to enter the state of Ihram. The Talbiyah, while strongly recommended, is not a condition. French-speaking pilgrims are guided with bilingual (Arabic-French) resources.',
          details: [
            'Perform ghusl (les grandes ablutions) before the Miqat.',
            'Men wear the two white unstitched garments. Women wear modest clothing without face veil or gloves during Ihram.',
            'Pray two rak\'at (optional but recommended).',
            'Make the niyyah for Umrah in your heart.',
            'Begin the Talbiyah. The Maliki position is that niyyah alone suffices, but Talbiyah is strongly encouraged.',
            'All Ihram prohibitions take effect from the moment of intention.',
          ],
          checklist: [
            'Ihram garments prepared',
            'Ghusl performed',
            'Talbiyah memorized (Arabic and French transliteration)',
            'Ihram prohibitions understood',
          ],
        },
        performance: {
          instruction: 'At the Miqat: ghusl or wudu, wear Ihram garments (men). Make your intention for Umrah. Begin the Talbiyah. Continue reciting until Tawaf begins.',
          duas: [
            {
              label: 'Talbiyah',
              arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',
              transliteration: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak',
              translation: 'Me voici, ô Allah, me voici. Me voici, Tu n\'as point d\'associé, me voici. Certes, la louange, la grâce et la royauté T\'appartiennent. Tu n\'as point d\'associé. / Here I am, O Allah, here I am. You have no partner. All praise, grace, and sovereignty are Yours.',
            },
          ],
          tips: [
            'Maliki position: the intention alone establishes Ihram.',
            'French-speaking pilgrims: carry a bilingual dua booklet.',
            'Men recite the Talbiyah aloud; women recite quietly.',
          ],
        },
        note: 'The Grande Mosquée de Paris provides resources in French for North African and West African pilgrims. The Maliki school\'s approach to Ihram (niyyah suffices without Talbiyah) is particularly relevant for this community.',
      },
      {
        id: 'tawaf',
        titleAr: 'الطواف',
        titleEn: 'Tawaf',
        titleLocal: 'Le Tawaf — Les circumambulations',
        preparation: {
          overview: 'Tawaf consists of seven counterclockwise circuits. Following the Maliki school, wudu is required and must be maintained throughout. If wudu breaks, the Tawaf generally needs to be restarted.',
          details: [
            'Ensure wudu (les ablutions) before starting.',
            'Men: Idtiba and Raml in the first three circuits.',
            'Start at the Black Stone. Face it, raise both hands as in the opening of prayer, and say the takbir.',
            'Walk counterclockwise for 7 circuits.',
            'Make any dua or dhikr during the circuits.',
            'Recite the supplication between the Yemeni Corner and the Black Stone.',
            'After 7 circuits, pray 2 rak\'at behind Maqam Ibrahim.',
          ],
          checklist: [
            'Wudu confirmed',
            'Men: Idtiba prepared',
          ],
        },
        performance: {
          instruction: 'At the Black Stone, say "Bismillahi Allahu Akbar" and point. Walk counterclockwise 7 times (Kaaba to your left). Men: brisk walk in rounds 1-3.',
          duas: [
            {
              label: 'At the Black Stone',
              arabic: 'بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ',
              transliteration: 'Bismillahi, Allahu Akbar',
              translation: 'Au nom d\'Allah, Allah est le Plus Grand. / In the name of Allah, Allah is the Greatest.',
            },
            {
              label: 'Between Yemeni Corner & Black Stone',
              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
              transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar',
              translation: 'Notre Seigneur, accorde-nous belle part ici-bas et belle part dans l\'au-delà, et protège-nous du châtiment du Feu.',
            },
          ],
          tips: [
            'Maliki school: if wudu breaks, you generally must restart the entire Tawaf.',
            'Maintain focus and devotion throughout.',
          ],
        },
        note: 'Maliki distinction: Continuity and wudu are strictly maintained. If wudu breaks, the general Maliki position requires restarting Tawaf from the beginning.',
      },
      {
        id: 'salah',
        titleAr: 'صلاة ركعتين',
        titleEn: 'Prayer at Maqam Ibrahim',
        titleLocal: 'Prière de deux rak\'at',
        preparation: {
          overview: 'After Tawaf, pray two rak\'at behind Maqam Ibrahim. This is a sunnah mu\'akkadah in the Maliki school.',
          details: [
            'Recite the verse (Quran 2:125).',
            'Pray 2 rak\'at with Al-Kafirun and Al-Ikhlas.',
            'In the Maliki school, hands may be held at the sides (sadl) during prayer.',
            'Make dua after the prayer.',
          ],
          checklist: ['Completed 7 circuits'],
        },
        performance: {
          instruction: 'Behind Maqam Ibrahim (or anywhere), pray 2 rak\'at. Al-Kafirun in the first, Al-Ikhlas in the second.',
          duas: [
            {
              label: 'Before the prayer',
              arabic: 'وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى',
              transliteration: 'Wattakhidhu min maqami Ibrahima musalla',
              translation: 'Prenez la station d\'Ibrahim comme lieu de prière. / Take the Station of Ibrahim as a place of prayer. (2:125)',
            },
          ],
          tips: ['Sunnah mu\'akkadah in the Maliki school. Do not omit it without reason.'],
        },
        note: null,
      },
      {
        id: 'zamzam',
        titleAr: 'شرب ماء زمزم',
        titleEn: 'Drink Zamzam Water',
        titleLocal: 'Boire l\'eau de Zamzam',
        preparation: {
          overview: 'Drink Zamzam water after the prayer. Face the Qibla, say Bismillah, and make dua.',
          details: [
            'Zamzam dispensers are throughout the mosque.',
            'Face the Qibla and say Bismillah.',
            'Make dua while drinking.',
          ],
          checklist: ['Completed Tawaf prayer'],
        },
        performance: {
          instruction: 'Go to a Zamzam station. Face the Qibla, say Bismillah, drink, and make dua.',
          duas: [
            {
              label: 'Supplication',
              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
              transliteration: 'Allahumma inni as\'aluka \'ilman nafi\'an, wa rizqan wasi\'an, wa shifa\'an min kulli da\'',
              translation: 'Ô Allah, je Te demande un savoir utile, une subsistance abondante et une guérison de toute maladie.',
            },
          ],
          tips: ['L\'eau de Zamzam est pour l\'intention avec laquelle on la boit. (Zamzam water is for whatever purpose it is drunk for.)'],
        },
        note: null,
      },
      {
        id: 'sai',
        titleAr: 'السعي',
        titleEn: 'Sa\'i',
        titleLocal: 'Le Sa\'y — La marche rituelle',
        preparation: {
          overview: 'Sa\'i is a rukn (pillar) in the Maliki school. Seven trips between Safa and Marwa, starting at Safa and ending at Marwa.',
          details: [
            'Proceed to Safa after Tawaf, prayer, and Zamzam.',
            'At Safa, face the Kaaba and recite the verse (Quran 2:158).',
            'Walk from Safa to Marwa (trip 1). Men walk briskly between the green markers.',
            'At Marwa, face the Qibla and make dua.',
            'Complete 7 trips, ending at Marwa.',
            'Sa\'i is a rukn: it must be performed and cannot be compensated by sacrifice.',
          ],
          checklist: ['Completed Tawaf, prayer, and Zamzam'],
        },
        performance: {
          instruction: 'At Safa: face the Kaaba, recite the verse, make dua. Walk to Marwa (trip 1). Men jog between the green markers. At Marwa, make dua. Complete 7 trips (end at Marwa).',
          duas: [
            {
              label: 'At Safa (first time)',
              arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
              transliteration: 'Innas-Safa wal-Marwata min sha\'a\'irillah',
              translation: 'Certes, Safa et Marwa sont parmi les rites d\'Allah. / Indeed, Safa and Marwa are among the symbols of Allah. (2:158)',
            },
          ],
          tips: [
            'Rukn in Maliki fiqh: cannot be omitted.',
            'Count carefully. Safa → Marwa = 1, Marwa → Safa = 2, etc.',
          ],
        },
        note: 'Maliki distinction: Sa\'i is a rukn. Its omission invalidates the Umrah.',
      },
      {
        id: 'halq',
        titleAr: 'الحلق أو التقصير',
        titleEn: 'Halq or Taqsir',
        titleLocal: 'Le rasage ou la coupe des cheveux',
        preparation: {
          overview: 'Shave or trim the hair to complete Umrah. Halq is preferred for men. In the Maliki school, Taqsir must cover the majority of the head.',
          details: [
            'Halq (rasage complet) is preferred for men.',
            'Taqsir: trim from the majority of the head (Maliki requirement).',
            'Women trim 1-2 cm from the ends.',
            'Barbers available near the mosque.',
            'After this, all Ihram restrictions are lifted. Votre Omra est accomplie!',
          ],
          checklist: ['Completed Sa\'i'],
        },
        performance: {
          instruction: 'After Sa\'i, go to a barber. Men: shave (preferred) or trim from most of the head. Women: trim 1-2 cm. Your Umrah is complete! Alhamdulillah.',
          duas: [],
          tips: [
            'Maliki: Taqsir must cover the majority of the head.',
            'Change into regular clothes. All restrictions are lifted.',
            'Congratulations! Taqabbal Allah! (May Allah accept!)',
          ],
        },
        note: null,
      },
    ],
  },
];


// =============================================
// APP STATE
// =============================================

const state = {
  selectedOrg: null,
  mode: null, // 'prepare' or 'perform'
  currentStep: 0,
  darkMode: false,
  tawafCount: 0,
  saiCount: 0,
};


// =============================================
// DOM REFERENCES
// =============================================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const els = {
  nav: $('#main-nav'),
  backBtn: $('#back-btn'),
  darkToggle: $('#dark-mode-toggle'),
  navHome: $('#nav-home'),
  heroCta: $('#hero-cta'),
  orgGrid: $('#org-grid'),
  orgBanner: $('#selected-org-banner'),
  modePrepare: $('#mode-prepare'),
  modePerform: $('#mode-perform'),
  prepSidebar: $('#prep-sidebar'),
  prepNav: $('#prep-nav'),
  prepMain: $('#prep-main'),
  sidebarSource: $('#sidebar-source'),
  mobileStepBar: $('#mobile-step-bar'),
  perfStepLabel: $('#perf-step-label'),
  perfProgressFill: $('#perf-progress-fill'),
  perfCard: $('#perf-card'),
  perfCounterArea: $('#perf-counter-area'),
  perfDots: $('#perf-dots'),
  perfPrev: $('#perf-prev'),
  perfNext: $('#perf-next'),
  perfSource: $('#perf-source'),
};

const views = {
  hero: $('#hero'),
  howItWorks: $('#how-it-works'),
  orgSelect: $('#org-select'),
  modeSelect: $('#mode-select'),
  prepView: $('#prep-view'),
  perfView: $('#perf-view'),
};


// =============================================
// VIEW MANAGEMENT
// =============================================

function showView(viewName) {
  // Hide all content views
  views.modeSelect.classList.add('hidden');
  views.prepView.classList.add('hidden');
  views.perfView.classList.add('hidden');

  // Show/hide landing sections
  if (viewName === 'landing') {
    views.hero.style.display = '';
    views.howItWorks.style.display = '';
    views.orgSelect.style.display = '';
    els.backBtn.classList.add('hidden');
    $('#footer').style.display = '';
  } else {
    views.hero.style.display = 'none';
    views.howItWorks.style.display = 'none';
    views.orgSelect.style.display = 'none';
    els.backBtn.classList.remove('hidden');
  }

  if (viewName === 'mode') {
    views.modeSelect.classList.remove('hidden');
    $('#footer').style.display = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (viewName === 'prepare') {
    views.prepView.classList.remove('hidden');
    $('#footer').style.display = 'none';
    window.scrollTo({ top: 0 });
  } else if (viewName === 'perform') {
    views.perfView.classList.remove('hidden');
    $('#footer').style.display = 'none';
    window.scrollTo({ top: 0 });
  }
}


// =============================================
// RENDERING
// =============================================

function renderOrgGrid() {
  els.orgGrid.innerHTML = ORGANIZATIONS.map((org) => `
    <button class="org-card" data-org="${org.id}" style="--org-color: ${org.color}">
      <div class="org-card-top">
        <div class="org-card-country">${org.country}</div>
        <h3>${org.nameEn}</h3>
      </div>
      <div class="org-card-bottom">
        <span class="org-school-tag">${org.school}</span>
        <div class="org-card-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
      </div>
    </button>
  `).join('');
}

function renderOrgBanner() {
  const org = state.selectedOrg;
  els.orgBanner.innerHTML = `
    <span>Viewing guidance from</span>
    <span class="org-banner-name">${org.nameEn}</span>
    <span class="org-school-tag">${org.school}</span>
    <button class="org-banner-change" id="change-org-btn">Change</button>
  `;
  $('#change-org-btn').addEventListener('click', () => {
    state.selectedOrg = null;
    state.mode = null;
    showView('landing');
  });
}

function renderPreparationView() {
  const org = state.selectedOrg;
  const guide = org.guide;

  // Sidebar navigation
  els.prepNav.innerHTML = guide.map((step, i) => `
    <button class="prep-nav-item ${i === 0 ? 'active' : ''}" data-step="${i}">
      <span class="nav-step-num">${i + 1}</span>
      <span>${step.titleEn}</span>
    </button>
  `).join('');

  // Source in sidebar
  els.sidebarSource.innerHTML = `
    <p>Source:</p>
    <a href="${org.sourceUrl}" target="_blank" rel="noopener">${org.sourceLabel}</a>
  `;

  // Main content
  els.prepMain.innerHTML = guide.map((step, i) => `
    <article class="prep-step-section" id="prep-step-${i}">
      <div class="prep-step-header">
        <div class="prep-step-num">${i + 1}</div>
        <div class="prep-step-titles">
          <h2>${step.titleEn}</h2>
          <span class="step-ar">${step.titleAr}</span>
          ${step.titleLocal !== step.titleEn && step.titleLocal !== step.titleAr ? `<span style="font-size:0.85rem;color:var(--text-muted);margin-left:8px">(${step.titleLocal})</span>` : ''}
        </div>
      </div>
      <div class="prep-body">
        <p>${step.preparation.overview}</p>

        <h3>Step-by-Step</h3>
        <ol>
          ${step.preparation.details.map(d => `<li>${d}</li>`).join('')}
        </ol>

        ${step.preparation.checklist ? `
          <h3>Checklist</h3>
          <ul class="checklist">
            ${step.preparation.checklist.map(c => `<li>${c}</li>`).join('')}
          </ul>
        ` : ''}

        ${step.performance.duas.length > 0 ? `
          <h3>Supplications</h3>
          ${step.performance.duas.map(dua => `
            <div class="dua-box">
              <div class="dua-label">${dua.label}</div>
              <div class="dua-arabic">${dua.arabic}</div>
              <div class="dua-transliteration">${dua.transliteration}</div>
              <div class="dua-translation">${dua.translation}</div>
            </div>
          `).join('')}
        ` : ''}

        ${step.note ? `
          <div class="note-box">
            <div class="note-box-label">Note — ${org.school} School</div>
            <p>${step.note}</p>
          </div>
        ` : ''}
      </div>
    </article>
  `).join('');

  // Mobile step bar
  els.mobileStepBar.innerHTML = guide.map((step, i) => `
    <button class="mobile-step-btn ${i === 0 ? 'active' : ''}" data-step="${i}">
      ${i + 1}. ${step.titleEn}
    </button>
  `).join('');

  // Sidebar click handlers
  els.prepNav.querySelectorAll('.prep-nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.step);
      scrollToStep(idx);
    });
  });

  // Mobile step click handlers
  els.mobileStepBar.querySelectorAll('.mobile-step-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.step);
      scrollToStep(idx);
    });
  });

  // Scroll spy
  setupScrollSpy();
}

function scrollToStep(idx) {
  const el = document.getElementById(`prep-step-${idx}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setupScrollSpy() {
  const sections = $$('.prep-step-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const idx = parseInt(id.replace('prep-step-', ''));
        updateActiveStep(idx);
      }
    });
  }, { rootMargin: '-100px 0px -60% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

function updateActiveStep(idx) {
  // Sidebar
  els.prepNav.querySelectorAll('.prep-nav-item').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });
  // Mobile
  els.mobileStepBar.querySelectorAll('.mobile-step-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
    if (i === idx) {
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  });
}


// =============================================
// PERFORMANCE VIEW
// =============================================

function renderPerformanceView() {
  const org = state.selectedOrg;
  const guide = org.guide;

  // Dots
  els.perfDots.innerHTML = guide.map((_, i) => `
    <div class="perf-dot ${i === 0 ? 'active' : ''}" data-step="${i}"></div>
  `).join('');

  // Source
  els.perfSource.innerHTML = `
    Source: <a href="${org.sourceUrl}" target="_blank" rel="noopener">${org.sourceLabel}</a>
  `;

  // Render first step
  state.currentStep = 0;
  renderPerfStep();
}

function renderPerfStep() {
  const org = state.selectedOrg;
  const guide = org.guide;
  const step = guide[state.currentStep];
  const total = guide.length;
  const idx = state.currentStep;

  // Progress
  els.perfProgressFill.style.width = `${((idx + 1) / total) * 100}%`;

  // Step label
  els.perfStepLabel.textContent = `Step ${idx + 1} of ${total}`;

  // Card
  els.perfCard.innerHTML = `
    <div class="perf-card-title">
      <h2>${step.titleEn}</h2>
    </div>
    <div class="perf-card-ar">${step.titleAr}</div>
    <div class="perf-instruction">${step.performance.instruction}</div>

    ${step.performance.duas.map(dua => `
      <div class="perf-dua-box">
        <div class="perf-dua-label">${dua.label}</div>
        <div class="perf-dua-arabic">${dua.arabic}</div>
        <div class="perf-dua-translit">${dua.transliteration}</div>
        <div class="perf-dua-meaning">${dua.translation}</div>
      </div>
    `).join('')}

    ${step.performance.tips.length > 0 ? `
      <div class="perf-tips">
        <h4>Tips</h4>
        <ul>
          ${step.performance.tips.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    ` : ''}

    ${step.note ? `
      <div class="note-box" style="margin-top:20px">
        <div class="note-box-label">${org.school} School Note</div>
        <p>${step.note}</p>
      </div>
    ` : ''}
  `;

  // Re-trigger animation
  els.perfCard.style.animation = 'none';
  els.perfCard.offsetHeight; // force reflow
  els.perfCard.style.animation = '';

  // Counter
  renderCounter(step.id);

  // Dots
  els.perfDots.querySelectorAll('.perf-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
    dot.classList.toggle('completed', i < idx);
  });

  // Nav buttons
  els.perfPrev.disabled = idx === 0;
  els.perfNext.disabled = idx === total - 1;

  // Update next button text for last step
  if (idx === total - 1) {
    els.perfNext.querySelector('span').textContent = 'Complete';
  } else {
    els.perfNext.querySelector('span').textContent = 'Next';
  }
}

function renderCounter(stepId) {
  if (stepId === 'tawaf') {
    els.perfCounterArea.innerHTML = `
      <div class="counter-widget">
        <span class="counter-label">Tawaf Round</span>
        <button class="counter-btn" id="counter-minus">−</button>
        <span class="counter-display" id="counter-val">${state.tawafCount}</span>
        <span class="counter-label">/ 7</span>
        <button class="counter-btn" id="counter-plus">+</button>
        <button class="counter-reset" id="counter-reset">Reset</button>
      </div>
    `;
    attachCounterHandlers('tawafCount', 7);
  } else if (stepId === 'sai') {
    els.perfCounterArea.innerHTML = `
      <div class="counter-widget">
        <span class="counter-label">Sa'i Trip</span>
        <button class="counter-btn" id="counter-minus">−</button>
        <span class="counter-display" id="counter-val">${state.saiCount}</span>
        <span class="counter-label">/ 7</span>
        <button class="counter-btn" id="counter-plus">+</button>
        <button class="counter-reset" id="counter-reset">Reset</button>
      </div>
    `;
    attachCounterHandlers('saiCount', 7);
  } else {
    els.perfCounterArea.innerHTML = '';
  }
}

function attachCounterHandlers(key, max) {
  const valEl = $('#counter-val');
  $('#counter-plus').addEventListener('click', () => {
    if (state[key] < max) {
      state[key]++;
      valEl.textContent = state[key];
      // Pulse animation
      valEl.style.transform = 'scale(1.3)';
      setTimeout(() => valEl.style.transform = 'scale(1)', 200);
    }
  });
  $('#counter-minus').addEventListener('click', () => {
    if (state[key] > 0) {
      state[key]--;
      valEl.textContent = state[key];
    }
  });
  $('#counter-reset').addEventListener('click', () => {
    state[key] = 0;
    valEl.textContent = 0;
  });
}


// =============================================
// EVENT HANDLERS
// =============================================

function init() {
  // Render org grid
  renderOrgGrid();

  // Dark mode
  const savedTheme = localStorage.getItem('nusk-theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    state.darkMode = true;
  }

  els.darkToggle.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
    localStorage.setItem('nusk-theme', state.darkMode ? 'dark' : 'light');
  });

  // Hero CTA
  els.heroCta.addEventListener('click', () => {
    document.getElementById('org-select').scrollIntoView({ behavior: 'smooth' });
  });

  // Nav home
  els.navHome.addEventListener('click', () => {
    state.selectedOrg = null;
    state.mode = null;
    state.currentStep = 0;
    showView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Back button
  els.backBtn.addEventListener('click', () => {
    if (state.mode) {
      state.mode = null;
      state.currentStep = 0;
      showView('mode');
    } else if (state.selectedOrg) {
      state.selectedOrg = null;
      showView('landing');
    }
  });

  // Organization selection
  els.orgGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.org-card');
    if (!card) return;
    const orgId = card.dataset.org;
    state.selectedOrg = ORGANIZATIONS.find(o => o.id === orgId);
    renderOrgBanner();
    showView('mode');
  });

  // Mode selection
  els.modePrepare.addEventListener('click', () => {
    state.mode = 'prepare';
    renderPreparationView();
    showView('prepare');
  });

  els.modePerform.addEventListener('click', () => {
    state.mode = 'perform';
    state.tawafCount = 0;
    state.saiCount = 0;
    renderPerformanceView();
    showView('perform');
  });

  // Performance navigation
  els.perfPrev.addEventListener('click', () => {
    if (state.currentStep > 0) {
      state.currentStep--;
      renderPerfStep();
    }
  });

  els.perfNext.addEventListener('click', () => {
    const total = state.selectedOrg.guide.length;
    if (state.currentStep < total - 1) {
      state.currentStep++;
      renderPerfStep();
    }
  });

  // Swipe support for performance view
  let touchStartX = 0;
  let touchEndX = 0;
  const perfView = views.perfView;

  perfView.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  perfView.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    const total = state.selectedOrg ? state.selectedOrg.guide.length : 0;

    if (Math.abs(diff) > 60) {
      if (diff > 0 && state.currentStep < total - 1) {
        // Swipe left = next
        state.currentStep++;
        renderPerfStep();
      } else if (diff < 0 && state.currentStep > 0) {
        // Swipe right = prev
        state.currentStep--;
        renderPerfStep();
      }
    }
  }, { passive: true });

  // Keyboard navigation for performance view
  document.addEventListener('keydown', (e) => {
    if (state.mode !== 'perform' || !state.selectedOrg) return;
    const total = state.selectedOrg.guide.length;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (state.currentStep < total - 1) {
        state.currentStep++;
        renderPerfStep();
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (state.currentStep > 0) {
        state.currentStep--;
        renderPerfStep();
      }
    }
  });

  // Dot click navigation
  els.perfDots.addEventListener('click', (e) => {
    const dot = e.target.closest('.perf-dot');
    if (!dot) return;
    state.currentStep = parseInt(dot.dataset.step);
    renderPerfStep();
  });
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
