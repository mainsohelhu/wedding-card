/**
 * Royal Wedding Edition Content Registry (Hindu Vivah & Muslim Nikah)
 * Lets visitors choose which wedding card experience they want to view.
 */
(function (window) {
  'use strict';

  window.RoyalEditions = {
    hindu: {
      id: 'hindu',
      label: 'Vivah',
      monogram: 'S & M',
      title: 'Shaurya & Meera | The Royal Indian Wedding Experience',
      introKicker: 'Shubh Vivah • Royal Invitation',
      introSubPrefix: 'Pull the silk ribbon to unfold the union of',
      coupleDisplay: 'Shaurya & Meera',
      cardBlessing: 'ॐ Shri Ganeshaya Namah',
      heroInvocation: 'With the Blessings of Both Royal Families',
      groom: 'Shaurya',
      bride: 'Meera',
      heroTagline: '“Two Souls, One Beautiful Journey”',
      heroBg: 'assets/images/hero-palace.jpg',
      storySubtitle: 'From serendipitous glances to a lifetime promise beneath the stars of Udaipur.',
      stories: [
        { title: 'The First Meeting', image: 'assets/images/story-meeting.jpg', year: 'Autumn 2022', desc: 'Amidst heritage sandstone arches at an art exhibition in Jaipur, a shared admiration for classical Rajasthani miniatures sparked a glance neither of us could forget.' },
        { title: 'The First Conversation', image: 'assets/images/story-conversation.jpg', year: 'Winter 2022', desc: 'What began as a polite conversation over cardamom chai stretched into four effortless hours of laughter, poetry, and stories as the afternoon sun turned gold.' },
        { title: 'The Beginning of Forever', image: 'assets/images/story-forever.jpg', year: 'Monsoon 2024', desc: 'Walking hand in hand along the serene waters of Lake Pichola, we realized home wasn’t a place on a map—it was every quiet moment beside one another.' },
        { title: 'The Proposal', image: 'assets/images/story-proposal.jpg', year: 'Spring 2026', desc: 'Beneath cascading garlands of jasmine and candlelight, Shaurya knelt with an heirloom ring. With tears of joy and a resounding “Yes,” forever officially began.' },
        { title: 'The Wedding Day', image: 'assets/images/story-wedding.jpg', year: '25 Feb 2027', desc: 'Surrounded by the warmth of family, sacred Vedic chants, and royal heritage splendor, we invite you to bless the start of our eternal journey together.' }
      ],
      prewedding: [
        { chapter: 'Chapter I • Sunrise', title: 'City Palace Colonnade', desc: 'Morning sunbeams drifting through heritage sandstone arches as two hearts walked into forever.', image: 'assets/images/prewedding-sunrise.jpg' },
        { chapter: 'Chapter II • Sunset', title: 'Drifting on Lake Pichola', desc: 'Amber reflections across tranquil royal waters, celebrating quiet promises before the festivities begin.', image: 'assets/images/prewedding-boat.jpg' },
        { chapter: 'Chapter III • Twilight', title: 'Candlelit Terrace Vows', desc: 'Under glowing Mewar domes and velvet evening skies, dressed in timeless royal elegance.', image: 'assets/images/prewedding-twilight.jpg' }
      ],
      albumSpreads: [
        { tag: 'Page I • Sacred Mandap', title: 'Sacred Vows Beneath the Mandap', desc: 'Draped in heirloom maroon velvet and antique zardozi gold, Shaurya and Meera take seven sacred vows surrounded by fragrant marigolds and family blessings.', image: 'assets/images/story-wedding.jpg' },
        { tag: 'Page II • Pre-Wedding Dawn', title: 'Golden Sunbeams at City Palace', desc: 'Walking beneath centuries-old sandstone colonnades as early morning light illuminated their quiet laughter and shared dreams.', image: 'assets/images/prewedding-sunrise.jpg' },
        { tag: 'Page III • Lake Pichola', title: 'Amber Waters at Sunset', desc: 'A serene wooden boat glide across Lake Pichola while Udaipur’s marble palaces turned molten gold on the horizon.', image: 'assets/images/prewedding-boat.jpg' },
        { tag: 'Page IV • Sangeet Night', title: 'Dancing Under Crystal Stars', desc: 'Sheesh Mahal came alive with timeless Sufi notes, family choreography, and shimmering mirror-work drapes.', image: 'assets/images/gallery-sangeet.jpg' },
        { tag: 'Page V • Royal Baraat', title: 'Arrival at the Illuminated Gates', desc: 'Joyful dhol rhythms, brass lanterns, and rose petals welcomed the groom’s royal procession to Rajwada Palace.', image: 'assets/images/function-baraat.jpg' },
        { tag: 'Page VI • Candlelit Twilight', title: 'Forever Begins in Udaipur', desc: 'Two families, countless memories, and an eternal promise sealed under the glowing palace skyline.', image: 'assets/images/prewedding-twilight.jpg' }
      ],
      galleryItems: [
        { title: 'Royal Union', sub: 'Mandap Portraits', image: 'assets/images/story-wedding.jpg' },
        { title: 'Palace Sunrise', sub: 'Pre-Wedding Shoot', image: 'assets/images/prewedding-sunrise.jpg' },
        { title: 'Haldi Radiance', sub: 'Marigold Mornings', image: 'assets/images/gallery-haldi.jpg' },
        { title: 'Sangeet Splendor', sub: 'Sheesh Mahal Night', image: 'assets/images/gallery-sangeet.jpg' },
        { title: 'Lake Pichola', sub: 'Pre-Wedding Boat', image: 'assets/images/prewedding-boat.jpg' },
        { title: 'Royal Baraat', sub: 'Grand Arrival', image: 'assets/images/function-baraat.jpg' },
        { title: 'Mehendi Artistry', sub: 'Emerald & Henna', image: 'assets/images/gallery-mehendi.jpg' },
        { title: 'Twilight Terrace', sub: 'Evening Editorial', image: 'assets/images/prewedding-twilight.jpg' },
        { title: 'Palace Glow', sub: 'Twilight Lanterns', image: 'assets/images/hero-palace.jpg' },
        { title: 'The Promise', sub: 'Chandelier Vows', image: 'assets/images/story-proposal.jpg' }
      ],
      families: {
        brideBadge: 'Bride’s Side • Ladkiwale',
        brideClan: 'The Rathore Family',
        brideOrigin: 'Jaipur & Jodhpur, Rajasthan',
        bridePhotos: [
          { src: 'assets/images/family-bride-parents.jpg', caption: 'Mother & Father of the Bride' },
          { src: 'assets/images/family-bride-grandmother.jpg', caption: 'Blessings of Our Elders' },
          { src: 'assets/images/family-bride-siblings.jpg', caption: 'Brother & Sister of the Bride' },
          { src: 'assets/images/family-bride-uncles.jpg', caption: 'Chacha-Chachi, Mama-Mami & Cousins' }
        ],
        brideMembers: [
          ['Thakur Rajveer Singh Rathore', 'Father of the Bride'],
          ['Maharani Vasundhara Devi', 'Mother of the Bride'],
          ['Late Kunwar Pratap Singh Rathore', 'Paternal Grandfather (In Loving Memory)'],
          ['Rajmata Devika Devi', 'Paternal Grandmother'],
          ['Yuvraj Veer Rathore', 'Brother of the Bride'],
          ['Rajkumari Tara Rathore', 'Sister of the Bride'],
          ['Shri Mahendra & Smt. Sunita Rathore', 'Chacha & Chachi (Paternal Uncle & Aunt)'],
          ['Shri Arvind & Smt. Niharika Chauhan', 'Mama & Mami (Maternal Uncle & Aunt)'],
          ['Shri Surendra & Smt. Rekha Sisodia', 'Fufaji & Bua (Aunt & Uncle)'],
          ['Aryan, Kabir & Diya', 'Loving Cousins & Little Ones']
        ],
        groomBadge: 'Groom’s Side • Ladkewale',
        groomClan: 'The Suryavanshi Family',
        groomOrigin: 'Udaipur & New Delhi',
        groomPhotos: [
          { src: 'assets/images/family-groom-parents.jpg', caption: 'Father & Mother of the Groom' },
          { src: 'assets/images/family-groom-grandparents.jpg', caption: 'Dada & Dadi of the Groom' },
          { src: 'assets/images/family-groom-siblings.jpg', caption: 'Brother & Sister of the Groom' },
          { src: 'assets/images/family-groom-extended.jpg', caption: 'Tauji-Taiji, Fufaji-Bua, Mama-Mami & Cousins' }
        ],
        groomMembers: [
          ['Shri Vikramaditya Suryavanshi', 'Father of the Groom'],
          ['Smt. Gayatri Suryavanshi', 'Mother of the Groom'],
          ['Dada Shri Harishchandra Suryavanshi', 'Paternal Grandfather'],
          ['Dadi Smt. Kalyani Devi', 'Paternal Grandmother'],
          ['Kabir Suryavanshi', 'Brother of the Groom'],
          ['Ananya Suryavanshi', 'Sister of the Groom'],
          ['Shri Devendra & Smt. Meenakshi Suryavanshi', 'Tauji & Taiji (Elder Uncle & Aunt)'],
          ['Shri Rajeshwar & Smt. Nandini Verma', 'Fufaji & Bua (Aunt & Uncle)'],
          ['Dr. Siddharth & Smt. Kavita Malhotra', 'Mama & Mami (Maternal Uncle & Aunt)'],
          ['Rohan, Vivaan & Shanaya', 'Cousins & Baraat Squad']
        ]
      },
      functions: {
        day1: [
          { dayLabel: 'Day 01 • 23 February 2027', time: '08:30 AM', title: 'Ganesh Puja & Royal Tilak', venue: 'Darbar Mandir Courtyard, Rajwada Palace', image: 'assets/images/hero-palace.jpg', desc: 'Invoking Lord Ganesha’s blessings as both families formally unite in sacred Vedic prayer, tilak, and auspicious sweets.', dress: 'Traditional Ivory & Saffron Ethnic Wear', videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+wedding+ganesh+puja+udaipur', mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan' },
          { dayLabel: 'Day 01 • 23 February 2027', time: '10:00 AM', title: 'Haldi & Marigold Carnival', venue: 'Surya Courtyard, Rajwada Palace', image: 'assets/images/gallery-haldi.jpg', desc: 'Playful showers of golden marigold petals, fragrant turmeric blessings, dhol beats, and chilled saffron thandai.', dress: 'Sunlit Yellow, Mustard & Floral Silhouettes', videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+haldi+ceremony+wedding+film', mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan' },
          { dayLabel: 'Day 01 • 23 February 2027', time: '05:00 PM', title: 'Lakeside Welcome High Tea', venue: 'Pichola Veranda, Rajwada Palace', image: 'assets/images/story-conversation.jpg', desc: 'Artisanal Rajasthani savories, live manganiyar folk melodies, and warm family reunions at sunset.', dress: 'Pastel Heritage Indo-Western', videoUrl: 'https://www.youtube.com/results?search_query=udaipur+palace+wedding+welcome+high+tea', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ],
        day2: [
          { dayLabel: 'Day 02 • 24 February 2027', time: '04:00 PM', title: 'Mehendi & Chooda Soiree', venue: 'Bagh-e-Bahar Gardens, Rajwada Palace', image: 'assets/images/gallery-mehendi.jpg', desc: 'Master henna artists, emerald floral canopies, bangle favors, and lively dholak folk songs.', dress: 'Emerald Green, Mint & Botanical Prints', videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+wedding+mehendi+ceremony+film', mapUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur' },
          { dayLabel: 'Day 02 • 24 February 2027', time: '07:00 PM', title: 'Royal Sangeet & Sufi Night', venue: 'Sheesh Mahal Ballroom, Rajwada Palace', image: 'assets/images/gallery-sangeet.jpg', desc: 'A glittering evening of family dance performances, mirror-work palace lights, live Sufi symphony, and dancing under the stars.', dress: 'Royal Velvet, Sequins & Champagne Gold', videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+sangeet+night+wedding+video', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ],
        day3: [
          { dayLabel: 'Day 03 • 25 February 2027', time: '05:30 PM', title: 'Sehra Bandi & Royal Baraat', venue: 'Hathi Pol Palace Gate, Rajwada Palace', image: 'assets/images/function-baraat.jpg', desc: 'The groom’s grand royal procession accompanied by brass band, vintage carriage, illuminated diyas, and jubilant dancing.', dress: 'Royal Safas, Bandhgalas & Heritage Sarees', videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+baraat+procession+wedding+film', mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur' },
          { dayLabel: 'Day 03 • 25 February 2027', time: '07:00 PM', title: 'Varmala & Sacred Saat Pheras', venue: 'Fateh Mandap Pavilion, Rajwada Palace', image: 'assets/images/story-wedding.jpg', desc: 'Exchange of fragrant rose garlands followed by the sacred seven vows around the holy fire amidst Vedic chants.', dress: 'Regal Maroon, Ivory & Antique Gold Traditional', videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+wedding+pheras+varmala+udaipur+film', mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur' },
          { dayLabel: 'Day 03 • 25 February 2027', time: '09:30 PM', title: 'Grand Royal Reception Feast', venue: 'Lakefront Darbar Lawns, Rajwada Palace', image: 'assets/images/venue-palace.jpg', desc: 'A multi-course Mewari royal banquet beneath illuminated palace reflections celebrating the newlyweds.', dress: 'Evening Royal Couture', videoUrl: 'https://www.youtube.com/results?search_query=royal+udaipur+wedding+reception+highlight+film', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ]
      },
      events: [
        { title: 'Haldi Ceremony', theme: 'Theme: Yellow & Marigold', desc: 'An auspicious morning drenched in golden turmeric blessings, fresh marigold showers, folk melodies, and sunlit laughter.' },
        { title: 'Mehendi Ceremony', theme: 'Theme: Emerald & Floral', desc: 'Intricate henna artistry beneath floral canopies, dholak rhythms, refreshing coolers, and emerald garden elegance.' },
        { title: 'Sangeet Night', theme: 'Theme: Royal Celebration', desc: 'A dazzling evening of royal choreography, shimmering chandeliers, Sufi & Bollywood melodies, and joyful dancing till midnight.' },
        { title: 'Wedding Ceremony', theme: 'Theme: Royal Traditional Wedding', desc: 'The grand Baraat procession, sacred Varmala exchange, and Saat Pheras around the ceremonial fire under a canopy of roses.' }
      ],
      footerKicker: 'With Love & Blessings',
      sampleWishes: [
        { name: 'Maharani Gayatri & Family', message: 'May your union be blessed with eternal harmony, warmth, and the timeless grace of Udaipur. Wishing Shaurya and Meera a lifetime of love.', date: '14 Nov 2026' },
        { name: 'Rohan & Ananya Sharma', message: 'Counting down the days until the Sangeet dance floor! Cannot wait to celebrate two of our favorite souls.', date: '22 Nov 2026' },
        { name: 'Dr. Kavita & Arjun Mehta', message: 'From college chai breaks to the royal mandap—your love story inspires everyone around you. Shubh Vivah!', date: '01 Dec 2026' }
      ]
    },

    muslim: {
      id: 'muslim',
      label: 'Nikah',
      monogram: 'Z & A',
      title: 'Zayd & Aisha | The Royal Emerald & Silver Nikah',
      introKicker: 'Bismillah-ir-Rahman-ir-Rahim • Royal Nikah',
      introSubPrefix: 'Pull the silk ribbon to unfold the sacred Nikah of',
      coupleDisplay: 'Zayd & Aisha',
      cardBlessing: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
      heroInvocation: 'In the Name of Allah, Most Gracious, Most Merciful • With Duaas of Both Families',
      groom: 'Zayd',
      bride: 'Aisha',
      heroTagline: '“And We Created You In Pairs” — Surah An-Naba',
      heroBg: 'assets/images/muslim-hero-palace.jpg',
      storySubtitle: 'Written with Sabr, Shukr, and Duaas beneath the crescent moon of Udaipur.',
      stories: [
        { title: 'The First Salam', image: 'assets/images/story-meeting.jpg', year: 'Autumn 2022', desc: 'At a heritage Islamic calligraphy & art symposium, a polite Salam and shared admiration for Mughal architecture turned into a timeless memory.' },
        { title: 'Afternoon Qahwa & Poetry', image: 'assets/images/story-conversation.jpg', year: 'Winter 2022', desc: 'Over saffron Kashmiri qahwa and classic Urdu couplets on a quiet haveli veranda, two souls discovered effortless peace and understanding.' },
        { title: 'Walks by Lake Pichola', image: 'assets/images/story-forever.jpg', year: 'Monsoon 2024', desc: 'Strolling beside shimmering silver water at dusk, we knew our hearts had found tranquility and companionship blessed by family elders.' },
        { title: 'The Blessed Mangni', image: 'assets/images/story-proposal.jpg', year: 'Spring 2026', desc: 'Surrounded by white jasmine garlands, silver lanterns, and heartfelt Duaas, our families exchanged rings and sweet dates to seal our promise.' },
        { title: 'The Sacred Nikah', image: 'assets/images/muslim-hero-palace.jpg', year: '25 Feb 2027', desc: 'Under the crescent moon and crystal chandeliers, we humbly invite you to join our Nikah & Walima and bless our eternal bond.' }
      ],
      prewedding: [
        { chapter: 'Chapter I • Fajr Light', title: 'Mughal Palace Arches', desc: 'Soft morning light glowing through carved heritage arches as Zayd and Aisha walked in serene companionship.', image: 'assets/images/prewedding-sunrise.jpg' },
        { chapter: 'Chapter II • Dusk', title: 'Moonlit Lake Pichola', desc: 'Tranquil silver-amber reflections across Lake Pichola as the call to celebration echoed softly over the water.', image: 'assets/images/prewedding-boat.jpg' },
        { chapter: 'Chapter III • Evening', title: 'Silver Lanterns Terrace', desc: 'Beneath glowing heritage domes and velvet skies, united in grace, gratitude, and heartfelt Duaas.', image: 'assets/images/prewedding-twilight.jpg' }
      ],
      albumSpreads: [
        { tag: 'Page I • Bismillah', title: 'Beneath Emerald & Silver Lights', desc: 'Illuminated by silver lanterns and white jasmine canopies, Zayd and Aisha’s Nikah celebrates faith, heritage, and family love.', image: 'assets/images/muslim-hero-palace.jpg' },
        { tag: 'Page II • Fajr Dawn', title: 'Serenity in Mughal Arches', desc: 'Early morning footsteps through timeless sandstone colonnades, marking the calm before three days of joy.', image: 'assets/images/prewedding-sunrise.jpg' },
        { tag: 'Page III • Lake Pichola', title: 'Quiet Duaas on the Water', desc: 'Gliding across Udaipur’s peaceful waters while twilight painted the royal domes in silver and emerald.', image: 'assets/images/prewedding-boat.jpg' },
        { tag: 'Page IV • Qawwali Night', title: 'Sufi Melodies Under the Stars', desc: 'Sheesh Mahal resonated with soulful qawwali, mirror-work sparkle, and joyful applause from both families.', image: 'assets/images/gallery-sangeet.jpg' },
        { tag: 'Page V • Rasm-e-Heena', title: 'Emerald Gardens & Henna', desc: 'Fragrant white jasmine and intricate mehendi adorned Aisha’s hands surrounded by smiling sisters and cousins.', image: 'assets/images/gallery-mehendi.jpg' },
        { tag: 'Page VI • Shahi Walima', title: 'Forever Begins With Barakah', desc: 'Two families united in gratitude beneath Udaipur’s moonlit palace skyline.', image: 'assets/images/prewedding-twilight.jpg' }
      ],
      galleryItems: [
        { title: 'Crescent Courtyard', sub: 'Emerald & Silver Nikah', image: 'assets/images/muslim-hero-palace.jpg' },
        { title: 'Mughal Arches', sub: 'Couple Morning Shoot', image: 'assets/images/prewedding-sunrise.jpg' },
        { title: 'Rasm-e-Ubtan', sub: 'Saffron & Jasmine', image: 'assets/images/story-conversation.jpg' },
        { title: 'Qawwali Night', sub: 'Sheesh Mahal Symphony', image: 'assets/images/gallery-sangeet.jpg' },
        { title: 'Lake Pichola', sub: 'Twilight Boat Portrait', image: 'assets/images/prewedding-boat.jpg' },
        { title: 'Baraat Welcome', sub: 'Illuminated Palace Gate', image: 'assets/images/function-baraat.jpg' },
        { title: 'Rasm-e-Heena', sub: 'Emerald & Henna', image: 'assets/images/gallery-mehendi.jpg' },
        { title: 'Silver Terrace', sub: 'Evening Couple Portrait', image: 'assets/images/prewedding-twilight.jpg' },
        { title: 'Walima Palace', sub: 'Lakefront Heritage', image: 'assets/images/venue-palace.jpg' },
        { title: 'The Mangni', sub: 'Chandelier Duaas', image: 'assets/images/story-proposal.jpg' }
      ],
      families: {
        brideBadge: 'Bride’s Side • Aisha’s Family',
        brideClan: 'The Siddiqui Family',
        brideOrigin: 'Lucknow & Udaipur',
        bridePhotos: [
          { src: 'assets/images/family-bride-parents.jpg', caption: 'Mother & Father of Aisha (Siddiqui Family)' },
          { src: 'assets/images/family-bride-grandmother.jpg', caption: 'Dadi Jan Zeenat Begum & Elders’ Duaas' },
          { src: 'assets/images/family-bride-siblings.jpg', caption: 'Hamza & Zoya Siddiqui (Brother & Sister)' },
          { src: 'assets/images/family-bride-uncles.jpg', caption: 'Chacha-Chachi, Mamoo-Mami & Khala-Khalu' }
        ],
        brideMembers: [
          ['Janab Tariq Ahmed Siddiqui', 'Father of the Bride'],
          ['Mohtarma Farhana Begum', 'Mother of the Bride'],
          ['Late Haji Ibrahim Siddiqui', 'Paternal Grandfather (In Loving Memory)'],
          ['Dadi Jan Zeenat Begum', 'Paternal Grandmother'],
          ['Hamza Siddiqui', 'Brother of the Bride'],
          ['Zoya Siddiqui', 'Sister of the Bride'],
          ['Janab Salman & Mohtarma Shabana Siddiqui', 'Chacha & Chachi (Paternal Uncle & Aunt)'],
          ['Janab Imran & Mohtarma Nargis Khan', 'Mamoo & Mami (Maternal Uncle & Aunt)'],
          ['Janab Rizwan & Mohtarma Saira Mirza', 'Khalu & Khala (Aunt & Uncle)'],
          ['Ayaan, Sara & Yusuf', 'Loving Cousins & Little Ones']
        ],
        groomBadge: 'Groom’s Side • Zayd’s Family',
        groomClan: 'The Qureshi Family',
        groomOrigin: 'Hyderabad & Udaipur',
        groomPhotos: [
          { src: 'assets/images/family-groom-parents.jpg', caption: 'Father & Mother of Zayd (Qureshi Family)' },
          { src: 'assets/images/family-groom-grandparents.jpg', caption: 'Dada Jan & Dadi Jan of the Groom' },
          { src: 'assets/images/family-groom-siblings.jpg', caption: 'Armaan & Hina Qureshi (Brother & Sister)' },
          { src: 'assets/images/family-groom-extended.jpg', caption: 'Tauji-Taiji, Phupha-Phuphi & Qureshi Cousins' }
        ],
        groomMembers: [
          ['Janab Anwar Ali Qureshi', 'Father of the Groom'],
          ['Mohtarma Nusrat Jahan', 'Mother of the Groom'],
          ['Al-Hajj Rashid Qureshi', 'Paternal Grandfather'],
          ['Dadi Jan Ayesha Khatoon', 'Paternal Grandmother'],
          ['Armaan Qureshi', 'Brother of the Groom'],
          ['Hina Qureshi', 'Sister of the Groom'],
          ['Janab Aslam & Mohtarma Yasmin Qureshi', 'Tauji & Taiji (Elder Uncle & Aunt)'],
          ['Janab Faisal & Mohtarma Rubina Sheikh', 'Phupha & Phuphi (Aunt & Uncle)'],
          ['Dr. Kamran & Mohtarma Meher Baig', 'Mamoo & Mami (Maternal Uncle & Aunt)'],
          ['Bilal, Sana & Omar', 'Cousins & Nikah Squad']
        ]
      },
      functions: {
        day1: [
          { dayLabel: 'Day 01 • 23 February 2027', time: '08:30 AM', title: 'Duaa-e-Khair & Mangni', venue: 'Shahi Diwan Courtyard, Rajwada Palace', image: 'assets/images/muslim-hero-palace.jpg', desc: 'Beginning our celebrations with Quranic recitation, Duaa-e-Khair, and sweet dates shared between both families.', dress: 'Ivory, Pearl & Emerald Modest Ethnic Wear', videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+muslim+nikah+duaa+ceremony', mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan' },
          { dayLabel: 'Day 01 • 23 February 2027', time: '10:00 AM', title: 'Rasm-e-Ubtan & Jasmine', venue: 'Surya Courtyard, Rajwada Palace', image: 'assets/images/gallery-haldi.jpg', desc: 'Fragrant sandalwood ubtan blessings, dholki folk songs, rosewater showers, and warm family joy.', dress: 'Soft Gold, Cream & Mint Attire', videoUrl: 'https://www.youtube.com/results?search_query=muslim+wedding+ubtan+dholki+ceremony+india', mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan' },
          { dayLabel: 'Day 01 • 23 February 2027', time: '05:00 PM', title: 'Mughal Qahwa Welcome', venue: 'Pichola Veranda, Rajwada Palace', image: 'assets/images/story-conversation.jpg', desc: 'Saffron Kashmiri qahwa, Lucknowi delicacies, and soothing ghazal melodies overlooking the silver lake.', dress: 'Pastel Emerald & Silver Indo-Western', videoUrl: 'https://www.youtube.com/results?search_query=royal+mughal+wedding+welcome+high+tea', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ],
        day2: [
          { dayLabel: 'Day 02 • 24 February 2027', time: '04:00 PM', title: 'Rasm-e-Heena (Mehendi)', venue: 'Bagh-e-Bahar Gardens, Rajwada Palace', image: 'assets/images/gallery-mehendi.jpg', desc: 'Intricate bridal henna patterns, silver platters of mithai, white jasmine gazras, and joyful dholki chorus.', dress: 'Deep Emerald Green & Silver Accents', videoUrl: 'https://www.youtube.com/results?search_query=muslim+rasm+e+heena+mehendi+ceremony+film', mapUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur' },
          { dayLabel: 'Day 02 • 24 February 2027', time: '07:00 PM', title: 'Sufi Qawwali & Mushaira', venue: 'Sheesh Mahal Ballroom, Rajwada Palace', image: 'assets/images/gallery-sangeet.jpg', desc: 'An enchanting moonlit evening of classical Sufi qawwali, shimmering silver drapes, and family performances.', dress: 'Emerald Velvet & Sterling Silver Couture', videoUrl: 'https://www.youtube.com/results?search_query=royal+sufi+qawwali+night+muslim+wedding', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ],
        day3: [
          { dayLabel: 'Day 03 • 25 February 2027', time: '05:30 PM', title: 'Sehra Bandi & Baraat Reception', venue: 'Hathi Pol Palace Gate, Rajwada Palace', image: 'assets/images/function-baraat.jpg', desc: 'Traditional floral sehra tied by elders, warm rosewater welcome, and royal procession to the Nikah courtyard.', dress: 'Sherwanis, Silver Safas & Embroidered Ghararas', videoUrl: 'https://www.youtube.com/results?search_query=indian+muslim+sehra+bandi+baraat+welcome', mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur' },
          { dayLabel: 'Day 03 • 25 February 2027', time: '07:00 PM', title: 'Sacred Nikah & Qubool Hai', venue: 'Crescent Marble Pavilion, Rajwada Palace', image: 'assets/images/muslim-hero-palace.jpg', desc: 'Khutbah-e-Nikah, sacred “Qubool Hai” vows, Aarsi Mushaf, and heartfelt Duaas beneath silver chandeliers.', dress: 'Emerald, Ivory & Silver Zardozi Bridal & Sherwani', videoUrl: 'https://www.youtube.com/results?search_query=royal+indian+muslim+nikah+qubool+hai+film', mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur' },
          { dayLabel: 'Day 03 • 25 February 2027', time: '09:30 PM', title: 'Grand Shahi Walima Banquet', venue: 'Lakefront Darbar Lawns, Rajwada Palace', image: 'assets/images/venue-palace.jpg', desc: 'A royal Mughal feast celebrating the blessed union of Zayd and Aisha beneath Udaipur’s moonlit domes.', dress: 'Formal Silver & Emerald Evening Wear', videoUrl: 'https://www.youtube.com/results?search_query=royal+walima+reception+muslim+wedding+film', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ]
      },
      events: [
        { title: 'Rasm-e-Ubtan', theme: 'Theme: Ivory & Jasmine', desc: 'A serene morning filled with fragrant sandalwood ubtan, traditional dholki melodies, and elders’ affectionate prayers.' },
        { title: 'Rasm-e-Heena', theme: 'Theme: Emerald & Silver', desc: 'Intricate henna artistry on silver platters, white jasmine canopies, and joyful melodies in the emerald garden.' },
        { title: 'Sufi Qawwali Night', theme: 'Theme: Moonlit Silver', desc: 'A soulful evening of Sufi qawwali, candlelit Mughal arches, and family celebration beneath sterling silver lights.' },
        { title: 'Nikah & Shahi Walima', theme: 'Theme: Royal Emerald Nikah', desc: 'The sacred Khutbah-e-Nikah, emotional Rukhsati, and grand Shahi Walima feast under the crescent moon.' }
      ],
      footerKicker: 'With Duaas, Love & Blessings',
      sampleWishes: [
        { name: 'Janab Tariq & Anwar Families', message: 'BarakAllahu Lakuma wa Baraka Alaykuma! May Allah bless Zayd and Aisha with endless barakah, sakinah, and love.', date: '14 Nov 2026' },
        { name: 'Zoya & Hamza Siddiqui', message: 'Nikah Mubarak! Cannot wait for the Qawwali night and Shahi Walima celebrations in Udaipur!', date: '22 Nov 2026' },
        { name: 'Dr. Kamran & Meher Baig', message: 'May this blessed Nikah be the beginning of a lifetime filled with mercy, joy, and companionship. Ameen.', date: '01 Dec 2026' }
      ]
    },

    christian: {
      id: 'christian',
      label: 'Christian',
      monogram: 'J & E',
      title: 'Julian & Elena | The White & Gold Royal Wedding',
      introKicker: 'Holy Matrimony • White & Gold Invitation',
      introSubPrefix: 'Pull the silk ribbon to unfold the union of',
      coupleDisplay: 'Julian & Elena',
      cardBlessing: '“Two Are Better Than One” • Ecclesiastes 4:9',
      heroInvocation: 'With the Grace of God & Blessings of Both Families',
      groom: 'Julian',
      bride: 'Elena',
      heroTagline: '“Faith, Hope & Eternal Love” — 1 Corinthians 13',
      heroBg: 'assets/images/prewedding-sunrise.jpg',
      storySubtitle: 'Guided by grace, laughter, and timeless devotion beneath sunlit arches.',
      stories: [
        { title: 'The First Sunday Morning', image: 'assets/images/story-meeting.jpg', year: 'Autumn 2022', desc: 'After a serene Sunday choir recital in a heritage courtyard, a warm conversation over hymn books began a story written by grace.' },
        { title: 'Coffee & Quiet Conversations', image: 'assets/images/story-conversation.jpg', year: 'Winter 2022', desc: 'Sharing morning coffee on a sunlit veranda turned into hours of shared dreams, music, and effortless laughter.' },
        { title: 'Sunset by the Lakeside', image: 'assets/images/story-forever.jpg', year: 'Monsoon 2024', desc: 'Walking hand in hand along calm waters at golden hour, we knew our hearts had found their lifelong home.' },
        { title: 'The Candlelit Proposal', image: 'assets/images/story-proposal.jpg', year: 'Spring 2026', desc: 'Beneath glowing chandeliers and cascades of white roses, Julian knelt and asked Elena to walk beside him forever.' },
        { title: 'Walking Down the Aisle', image: 'assets/images/prewedding-sunrise.jpg', year: '25 Feb 2027', desc: 'With joyful bells, sacred vows, and heartfelt prayers from loved ones, we invite you to celebrate our White & Gold Wedding.' }
      ],
      prewedding: [
        { chapter: 'Chapter I • Morning Light', title: 'Cathedral Arches Stroll', desc: 'Soft golden sunbeams filtering through carved white stone arches as Julian and Elena stepped toward forever.', image: 'assets/images/prewedding-sunrise.jpg' },
        { chapter: 'Chapter II • Golden Hour', title: 'Serenity on Lake Pichola', desc: 'Champagne reflections across tranquil waters, celebrating quiet promises before the wedding bells.', image: 'assets/images/prewedding-boat.jpg' },
        { chapter: 'Chapter III • Starlight', title: 'Champagne Terrace Evening', desc: 'Dressed in timeless white and gold beneath crystal skies and gentle evening candlelight.', image: 'assets/images/prewedding-twilight.jpg' }
      ],
      albumSpreads: [
        { tag: 'Page I • Holy Matrimony', title: 'Sacred Vows in White & Gold', desc: 'Surrounded by white lilies, golden candelabras, and hymns of joy, Julian and Elena exchanged lifelong vows.', image: 'assets/images/prewedding-sunrise.jpg' },
        { tag: 'Page II • Bridal Morning', title: 'Sunlit Grace & White Roses', desc: 'Delicate lace, ivory blooms, and joyful tears of gratitude with family before walking down the aisle.', image: 'assets/images/story-meeting.jpg' },
        { tag: 'Page III • Lakeside Vows', title: 'Golden Hour Reflections', desc: 'A peaceful boat ride together as twilight bathed the heritage skyline in warm champagne gold.', image: 'assets/images/prewedding-boat.jpg' },
        { tag: 'Page IV • Rehearsal Gala', title: 'Toasts Beneath Chandeliers', desc: 'Heartfelt speeches, string quartet melodies, and dancing beneath glittering crystal chandeliers.', image: 'assets/images/gallery-sangeet.jpg' },
        { tag: 'Page V • Candlelit Promise', title: 'Forever Sealed in Grace', desc: 'Rings exchanged and promises whispered amidst cascading white blooms and warm golden glow.', image: 'assets/images/story-proposal.jpg' },
        { tag: 'Page VI • Grand Ballroom', title: 'First Dance in Champagne Gold', desc: 'Celebrated by two united families as a new chapter of love and faith began.', image: 'assets/images/prewedding-twilight.jpg' }
      ],
      galleryItems: [
        { title: 'White & Gold Vows', sub: 'Sacred Processional', image: 'assets/images/prewedding-sunrise.jpg' },
        { title: 'Cathedral Light', sub: 'Couple Portraits', image: 'assets/images/story-meeting.jpg' },
        { title: 'Morning Coffee', sub: 'Veranda Moments', image: 'assets/images/story-conversation.jpg' },
        { title: 'Ballroom Gala', sub: 'Chandelier Celebration', image: 'assets/images/gallery-sangeet.jpg' },
        { title: 'Lake Pichola', sub: 'Golden Boat Portrait', image: 'assets/images/prewedding-boat.jpg' },
        { title: 'Evening Arrival', sub: 'Illuminated Palace Gate', image: 'assets/images/function-baraat.jpg' },
        { title: 'Floral Grace', sub: 'Garden Details', image: 'assets/images/gallery-mehendi.jpg' },
        { title: 'Terrace Champagne', sub: 'Twilight Editorial', image: 'assets/images/prewedding-twilight.jpg' },
        { title: 'Grand Venue', sub: 'Lakefront Heritage', image: 'assets/images/venue-palace.jpg' },
        { title: 'The Proposal', sub: 'Candlelit Promise', image: 'assets/images/story-proposal.jpg' }
      ],
      families: {
        brideBadge: 'Bride’s Side • Elena’s Family',
        brideClan: 'The D’Souza Family',
        brideOrigin: 'Goa & Udaipur',
        bridePhotos: [
          { src: 'assets/images/family-bride-parents.jpg', caption: 'Father & Mother of Elena (D’Souza Family)' },
          { src: 'assets/images/family-bride-grandmother.jpg', caption: 'Grandma Grace & Elders’ Blessings' },
          { src: 'assets/images/family-bride-siblings.jpg', caption: 'Daniel & Clara D’Souza (Brother & Sister)' },
          { src: 'assets/images/family-bride-uncles.jpg', caption: 'Uncles, Aunts & Loving Cousins' }
        ],
        brideMembers: [
          ['Mr. Robert D’Souza', 'Father of the Bride'],
          ['Mrs. Margaret D’Souza', 'Mother of the Bride'],
          ['Late Mr. Thomas D’Souza', 'Paternal Grandfather (In Loving Memory)'],
          ['Mrs. Grace D’Souza', 'Paternal Grandmother'],
          ['Daniel D’Souza', 'Brother of the Bride'],
          ['Clara D’Souza', 'Sister of the Bride'],
          ['Mr. Peter & Mrs. Susan D’Souza', 'Uncle & Aunt (Paternal)'],
          ['Mr. David & Mrs. Martha Pereira', 'Uncle & Aunt (Maternal)'],
          ['Mr. Samuel & Mrs. Lydia Gomes', 'Uncle & Aunt'],
          ['Ethan, Mia & Noah', 'Ring Bearers & Flower Girl']
        ],
        groomBadge: 'Groom’s Side • Julian’s Family',
        groomClan: 'The Fernandes Family',
        groomOrigin: 'Mumbai & Udaipur',
        groomPhotos: [
          { src: 'assets/images/family-groom-parents.jpg', caption: 'Father & Mother of Julian (Fernandes Family)' },
          { src: 'assets/images/family-groom-grandparents.jpg', caption: 'Grandpa Joseph & Grandma Ruth Fernandes' },
          { src: 'assets/images/family-groom-siblings.jpg', caption: 'Lucas & Sophia Fernandes (Brother & Sister)' },
          { src: 'assets/images/family-groom-extended.jpg', caption: 'Uncles, Aunts & Wedding Party' }
        ],
        groomMembers: [
          ['Mr. Arthur Fernandes', 'Father of the Groom'],
          ['Mrs. Evelyn Fernandes', 'Mother of the Groom'],
          ['Mr. Joseph Fernandes', 'Paternal Grandfather'],
          ['Mrs. Ruth Fernandes', 'Paternal Grandmother'],
          ['Lucas Fernandes', 'Brother of the Groom'],
          ['Sophia Fernandes', 'Sister of the Groom'],
          ['Mr. Richard & Mrs. Rachel Fernandes', 'Uncle & Aunt (Paternal)'],
          ['Mr. Victor & Mrs. Esther Braganza', 'Uncle & Aunt'],
          ['Dr. Philip & Mrs. Hannah Pinto', 'Uncle & Aunt (Maternal)'],
          ['Liam, Chloe & Oliver', 'Best Men & Bridesmaids']
        ]
      },
      functions: {
        day1: [
          { dayLabel: 'Day 01 • 23 February 2027', time: '10:30 AM', title: 'Roce & Family Blessing', venue: 'Surya Courtyard, Rajwada Palace', image: 'assets/images/story-conversation.jpg', desc: 'A joyful traditional coastal blessing with hymns, floral garlands, and warm hospitality welcoming all guests.', dress: 'Crisp White, Cream & Pastel Linen', videoUrl: 'https://www.youtube.com/results?search_query=white+and+gold+christian+wedding+roce+brunch', mapUrl: 'https://maps.google.com/?q=City+Palace+Udaipur+Rajasthan' },
          { dayLabel: 'Day 01 • 23 February 2027', time: '04:30 PM', title: 'White Lily Garden High Tea', venue: 'Pichola Veranda, Rajwada Palace', image: 'assets/images/prewedding-boat.jpg', desc: 'Artisanal pastries, sparkling cider, and acoustic violin melodies overlooking tranquil lakeside waters.', dress: 'Garden Ivory & Champagne', videoUrl: 'https://www.youtube.com/results?search_query=luxury+white+gold+garden+wedding+tea', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ],
        day2: [
          { dayLabel: 'Day 02 • 24 February 2027', time: '04:00 PM', title: 'Bridal Shower & Toast', venue: 'Bagh-e-Bahar Gardens, Rajwada Palace', image: 'assets/images/gallery-mehendi.jpg', desc: 'White blooms, golden keepsakes, laughter, and heartfelt stories shared with family and bridesmaids.', dress: 'Pearl White & Soft Gold', videoUrl: 'https://www.youtube.com/results?search_query=white+and+gold+bridal+shower+garden', mapUrl: 'https://maps.google.com/?q=Jagmandir+Island+Palace+Udaipur' },
          { dayLabel: 'Day 02 • 24 February 2027', time: '07:30 PM', title: 'Candlelit Rehearsal Gala', venue: 'Sheesh Mahal Ballroom, Rajwada Palace', image: 'assets/images/gallery-sangeet.jpg', desc: 'An intimate black-tie rehearsal dinner with warm candlelight, family toasts, and string quartet music.', dress: 'Champagne Gold & Formal Ivory', videoUrl: 'https://www.youtube.com/results?search_query=luxury+white+gold+rehearsal+dinner+wedding', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ],
        day3: [
          { dayLabel: 'Day 03 • 25 February 2027', time: '04:30 PM', title: 'Church Vows & Ring Exchange', venue: 'Ivory Chapel Pavilion, Rajwada Palace', image: 'assets/images/prewedding-sunrise.jpg', desc: 'Sacred hymns, Elena’s walk down the white-rose aisle, heartfelt vows, and the blessing of the rings.', dress: 'White, Champagne Gold & Classic Formal', videoUrl: 'https://www.youtube.com/results?search_query=luxury+christian+white+gold+wedding+ceremony+film', mapUrl: 'https://maps.google.com/?q=The+Oberoi+Udaivilas+Udaipur' },
          { dayLabel: 'Day 03 • 25 February 2027', time: '07:00 PM', title: 'Grand White & Gold Reception', venue: 'Lakefront Darbar Ballroom, Rajwada Palace', image: 'assets/images/venue-palace.jpg', desc: 'Grand entrance, cake cutting beneath crystal chandeliers, first dance, and celebratory banquet.', dress: 'Evening White, Ivory & Champagne Couture', videoUrl: 'https://www.youtube.com/results?search_query=royal+white+and+gold+wedding+reception+highlight', mapUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan' }
        ]
      },
      events: [
        { title: 'Roce & Garden Brunch', theme: 'Theme: White & Lilies', desc: 'A radiant morning of coastal blessings, acoustic music, and warm hospitality surrounded by white lilies.' },
        { title: 'Rehearsal Dinner', theme: 'Theme: Champagne & Candles', desc: 'An elegant candlelit evening of heartfelt family toasts, gourmet dining, and joyous anticipation.' },
        { title: 'Sacred Church Vows', theme: 'Theme: White & Gold', desc: 'Walking down a petal-lined aisle to exchange lifelong vows and rings beneath sunlit arches.' },
        { title: 'Grand Reception', theme: 'Theme: Royal Ballroom', desc: 'An unforgettable evening of first dances, sparkling champagne toasts, and celebration under the stars.' }
      ],
      footerKicker: 'With Grace, Love & Blessings',
      sampleWishes: [
        { name: 'Robert & Arthur Families', message: 'May God bless Julian and Elena’s marriage with unshakeable faith, laughter, and lifelong joy.', date: '14 Nov 2026' },
        { name: 'Clara & Lucas', message: 'Cannot wait to see you both walk down the aisle in white and gold! Cheers to forever!', date: '22 Nov 2026' },
        { name: 'Dr. Philip & Hannah Pinto', message: 'Wishing you a lifetime of grace, warmth, and beautiful memories together. Congratulations!', date: '01 Dec 2026' }
      ]
    }
  };
})(window);
