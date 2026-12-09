// ==========================================================
// REEL TOUCH PRODUCTIONS
// 1. Silky 3-Stage Opening:
//    Projector w/ Flickering Light -> Enlarge + Clapperboard Appears ->
//    Projector Exits -> CLAP! -> Zoom Into Logo on Clapperboard -> Header
// 2. Scroll-Clap Hero Clapperboard + Continuous Film Strip Connector
// 3. 3 Counter-Rotating Film Reels on ONE Screen (60 Unique Original Productions!)
// ==========================================================

const PROJECTS = [
  // 00 (Reel 1)
  { frame: "01A", code: "TC 01:02:14:08", brand: "airbnb", cat: "commercials", title: "Airbnb — Homes As Unique As You", client: "Airbnb • International Stay Your Way", role: "Line Production • Lava Kant Lavania", camera: "Large Format Digital", optics: "Cinema Primes • 25 FPS", lighting: "Practical Home & Warm Key", format: "International Reel", year: "2026", tag: "PLAY MP4 ▶", image: "assets/airbnb_reel_1.jpg", video: "assets/airbnb_reel_1.mp4", desc: "International Airbnb vertical campaign film celebrating unique spaces — direct playable video reel included." },
  // 01 (Reel 2)
  { frame: "02A", code: "TC 01:04:09:12", brand: "apple", cat: "commercials", title: "Apple — iOS Student Dev Program", client: "Apple India • Chitkara University", role: "Line Production Support", camera: "ARRI Alexa Mini LF", optics: "Master Primes • 24 FPS", lighting: "Campus Documentary Lighting", format: "Global Brand Film", year: "2025", tag: "APPLE OFFICIAL", image: "assets/work_apple_chitkara.png", url: "https://www.apple.com/in/education/higher-education/success-stories/ios-student-dev-program/?cid=pm-enin-soc-3pp-edu-hied-twitch_chitkara", desc: "Official Apple Education global success story filmed with student developers at Chitkara University." },
  // 02 (Reel 3)
  { frame: "03A", code: "TC 01:06:33:04", brand: "puma", cat: "commercials", title: "PUMA × Usain Bolt — Khari Baoli", client: "PUMA India × Gently Altered", role: "Line Production • @love_lkl / @reel_touch_production", camera: "High-Speed Cinema Unit", optics: "Cinema Primes • Dawn Rig", lighting: "Old Delhi Sunrise Rooftops", format: "Brand Campaign Film", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DQT7oBCD-3m.jpg", url: "https://www.instagram.com/reel/DQT7oBCD-3m/", desc: "Sunrise Chandni Chowk rooftop TVC/campaign film starring Usain Bolt alongside PV Sindhu, PR Sreejesh & Animesh Kujur on Khari Baoli." },
  // 03 (Reel 1)
  { frame: "04A", code: "TC 01:08:51:19", brand: "tseries", cat: "music", title: "Nikle Currant — Jassi Gill & Neha Kakkar", client: "T-Series • Music Video", role: "Line Production • Lava Kant Lavania", camera: "ARRI / Large Format Cinema", optics: "Anamorphic Primes • 24 FPS", lighting: "Concert Stage & Practical Tungsten", format: "Official Music Video", year: "T-SERIES", tag: "PLAY YT ▶", image: "assets/work_yt_uBaqgt5V0mU.jpg", url: "https://youtu.be/uBaqgt5V0mU", desc: "T-Series music video featuring Jassi Gill & Neha Kakkar (Sukh-E Musical Doctorz • Jaani) — playable inside slate modal." },
  // 04 (Reel 2)
  { frame: "05A", code: "TC 01:10:11:15", brand: "airbnb", cat: "commercials", title: "Airbnb — Coastal Villa Balcony", client: "Airbnb • Stay Your Way (Intl)", role: "Line Production & Goa Unit", camera: "ARRI / Cinema Unit", optics: "Wide Primes • 25 FPS", lighting: "Natural Sun & Tropical Fill", format: "International Reel", year: "2026", tag: "PLAY MP4 ▶", image: "assets/airbnb_reel_2.jpg", video: "assets/airbnb_reel_2.mp4", desc: "International lifestyle film for Airbnb Stay Your Way featuring sunlit villa balconies and poolside hospitality." },
  // 05 (Reel 3)
  { frame: "06A", code: "TC 01:12:05:11", brand: "cars24", cat: "commercials", title: "Cars24 — Operation Promise", client: "Cars24 India • ft. Gaurav Gera", role: "Commercial Line Production • Dhindora Media", camera: "ARRI Alexa Mini", optics: "Anamorphic Primes • 24 FPS", lighting: "Dealership & Exterior Rigs", format: "TVC Campaign", year: "2025", tag: "PLAY YT ▶", image: "assets/work_yt_hO2L-aUgyFM.jpg", url: "https://youtu.be/hO2L-aUgyFM", desc: "High-energy undercover commercial starring Gaurav Gera for Cars24's 30-day warranty campaign." },
  // 06 (Reel 1)
  { frame: "07A", code: "TC 01:14:28:07", brand: "meesho", cat: "commercials", title: "Meesho — Festive Apparel TVC", client: "Meesho × Dhindora Media", role: "Line Producer • Lava Kant Lavania (@reel_touch_production)", camera: "ARRI Alexa Mini LF", optics: "Cinema Primes • 24 FPS", lighting: "Practical Home & Warm Daylight", format: "Broadcast TVC & Reel", year: "2026", tag: "PLAY YT ▶", image: "assets/work_yt_R88tdxKl9HU.jpg", url: "https://youtu.be/R88tdxKl9HU", sourceUrl: "https://www.instagram.com/reel/DU2Y-TFgiWd/", desc: "Official Meesho TVC directed by Jai Sahni & shot by Varun Sud — includes YouTube playback & original IG reel source." },
  // 07 (Reel 2)
  { frame: "08A", code: "TC 01:16:16:23", brand: "blinkit", cat: "commercials", title: "Blinkit × Havmor Icecream", client: "Blinkit × Havmor • Dir. Sparsh Hasija", role: "Line Production • @reel_touch_production", camera: "Sony Venice 6K", optics: "Sigma Cine FF Primes • 24 FPS", lighting: "Warm Dining Tabletop Key", format: "Digital Commercial", year: "2025", tag: "IG REEL ▶", image: "assets/blinkit_havmor.jpg", url: "https://www.instagram.com/sparsh.hasija/p/DJHNnrRJlIZ/", desc: "Commercial shoot captured on Sony Venice with Sigma Cine primes for vibrant brand storytelling." },
  // 08 (Reel 3)
  { frame: "09A", code: "TC 01:18:48:02", brand: "airbnb", cat: "commercials", title: "Airbnb — My Summer Villa Film", client: "Airbnb • Stay Your Way (Intl)", role: "International Location Execution", camera: "Cinema Steadicam Unit", optics: "Spherical Primes • 25 FPS", lighting: "Open Poolside Daylight", format: "International Reel", year: "2026", tag: "PLAY MP4 ▶", image: "assets/client_work_3.jpg", video: "assets/client_work_3.mp4", desc: "High-energy summer getaway campaign film shot on private estate grounds for Airbnb." },
  // 09 (Reel 1)
  { frame: "10A", code: "TC 01:20:42:14", brand: "karanaujla", cat: "commercials", title: "Karan Aujla × District — India Tour 2026", client: "Karan Aujla × District • Nazaare Productions", role: "Production Execution • @reel_touch_production", camera: "Large Format Cinema", optics: "Anamorphic Primes • 24 FPS", lighting: "Stage Strobes & Practical Dusk", format: "Campaign Ad Film", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DSCvUE9k_gQ.jpg", url: "https://www.instagram.com/reel/DSCvUE9k_gQ/", desc: "Official India Tour 2026 campaign TVC film with Karan Aujla & District Updates produced with Nazaare by Karan Chawla." },
  // 10 (Reel 2)
  { frame: "11A", code: "TC 01:22:15:08", brand: "tvs", cat: "commercials", title: "TVS Apache RTR 310 — Campaign", client: "TVS Motor Company (REEL Touch Line Prod)", role: "Line Production • Lava Kant Lavania", camera: "Chase Rig & High Speed", optics: "Anamorphic Primes", lighting: "Stunt Arena & Highway", format: "Automotive TVC", year: "2025", tag: "PLAY YT ▶", image: "assets/yt_tvs.jpg", url: "https://youtu.be/bzFoN_jviv0", desc: "High-speed motorcycle campaign line-produced independently by Lava Kant Lavania." },
  // 11 (Reel 3)
  { frame: "12A", code: "TC 01:24:02:06", brand: "kapila", cat: "commercials", title: "Kapila Cattle Feed — Buff Pro", client: "Kapila × Airvision Films", role: "Rural Location Line Production", camera: "Cinema Digital Rig", optics: "Spherical Prime Set", lighting: "Rural Outdoor & Sunrise", format: "Broadcast TVC", year: "2024", tag: "PLAY YT ▶", image: "assets/work_yt_iiXCbcSqaro.jpg", url: "https://youtu.be/iiXCbcSqaro", desc: "'Buff Pro — Tayyari Sehat Ki' regional TVC unit produced with Airvision Films." },
  // 12 (Reel 1)
  { frame: "13A", code: "TC 01:26:22:09", brand: "manforce", cat: "commercials", title: "Manforce — Evening Date TVC (3/3)", client: "Manforce × Dhindora Media • Hogarth", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Anamorphic Primes • 24 FPS", lighting: "Warm Bokeh & Candlelight Key", format: "Broadcast & Digital TVC", year: "2025", tag: "PLAY YT ▶", image: "assets/work_yt_GQgJcf4T1OU.jpg", url: "https://youtu.be/GQgJcf4T1OU", desc: "Atmospheric evening commercial for Manforce (3/3) produced with Dhindora Media & Hogarth Studios featuring warm practical bokeh." },
  // 13 (Reel 2)
  { frame: "14A", code: "TC 01:28:18:14", brand: "honor", cat: "commercials", title: "Honor of Kings — India Launch TVC", client: "Honor of Kings India • Official", role: "Production Management", camera: "High-Speed Cinema Unit", optics: "Anamorphic Primes • 24 FPS", lighting: "Arena Gaming Neon & LED", format: "Launch Commercial TVC", year: "2025", tag: "PLAY YT ▶", image: "assets/work_yt_-lbLHEIluOQ.jpg", url: "https://youtu.be/-lbLHEIluOQ", desc: "'Ab Game Paltega!' — Official India launch commercial TVC ad film for Honor of Kings." },
  // 14 (Reel 3)
  { frame: "15A", code: "TC 01:30:44:03", brand: "blinkit", cat: "commercials", title: "Blinkit × Borosil — Director's Cut", client: "Blinkit × Borosil • Dhindora Media", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Cinema Primes • 24 FPS", lighting: "Festive Practical Warm Key", format: "Director's Cut TVC", year: "YT FILM", tag: "PLAY YT ▶", image: "assets/work_yt_q6jYrNvVrQA.jpg", url: "https://youtu.be/q6jYrNvVrQA", desc: "Festive Director's Cut commercial for Blinkit × Borosil directed by Jai Sahni & DOP Sparsh Hasija with Lava Kant Lavania as Line Producer." },
  // 15 (Reel 1)
  { frame: "16A", code: "TC 01:32:12:22", brand: "airbnb", cat: "commercials", title: "Airbnb — Entire Homes To Play In", client: "Airbnb • International Key Visuals", role: "Still & Motion Production", camera: "Medium Format Digital", optics: "Editorial Primes", lighting: "Tropical Lawn Fill", format: "Global Campaign Still", year: "2026", tag: "AIRBNB INTL", image: "assets/airbnb_entire_homes.jpg", desc: "Key visual outdoor villa garden lifestyle production for Airbnb's 'Stay Your Way' global campaign." },
  // 16 (Reel 2)
  { frame: "17A", code: "TC 01:34:39:11", brand: "lenskart", cat: "commercials", title: "Lenskart — Shunya Collection", client: "Lenskart × Dhindora Media • Dir. Vaishali Tuteja", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Cinema Primes • 24 FPS", lighting: "Classical Heritage & Warm Key", format: "Launch Brand Film", year: "2026", tag: "PLAY YT ▶", image: "assets/work_yt_UJZ9j5mt0Kc.jpg", url: "https://youtu.be/UJZ9j5mt0Kc", sourceUrl: "https://www.instagram.com/reel/Dd5dY80JqCp/", desc: "Lenskart Shunya Collection launch film rooted in Indian classical music & craftsmanship — YT player + original IG reel attached." },
  // 17 (Reel 3)
  { frame: "18A", code: "TC 01:36:08:19", brand: "hostages", cat: "webseries", title: "Hostages Season 2", client: "Hotstar Specials • Applause Entertainment", role: "Delhi-NCR Line Production", camera: "ARRI Alexa Mini", optics: "Anamorphic Cine Primes", lighting: "Multi-Unit Action & Night", format: "OTT Web Series", year: "2019", tag: "PLAY YT ▶", image: "assets/yt_hostages_s2.jpg", url: "https://youtu.be/g8m1YuFWsJ4", desc: "Large-scale OTT thriller produced across Delhi-NCR with complex tactical action logistics." },
  // 18 (Reel 1)
  { frame: "19A", code: "TC 01:38:27:05", brand: "shipzers", cat: "commercials", title: "Shipzers — Commercial Ad Film I", client: "Shipzers × AdsKonnects", role: "Line Production • @reel_touch_production (@love_lkl)", camera: "Cinema Digital Unit", optics: "Anamorphic Widescreen", lighting: "High-Contrast Narrative Key", format: "Brand Commercial TVC", year: "2023", tag: "IG REEL ▶", image: "assets/ig_C0gX4PGRERt.jpg", url: "https://www.instagram.com/reel/C0gX4PGRERt/", desc: "Commercial ad film for Shipzers produced with AdsKonnects & Director Abhishek Pali with @love_lkl on Line Production." },
  // 19 (Reel 2)
  { frame: "20A", code: "TC 01:40:14:21", brand: "cars24", cat: "commercials", title: "Cars24 — Spy ft. Gaurav Gera", client: "Cars24 × Dhindora Media", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Cinema Primes • 24 FPS", lighting: "Interior Window Rays & Practicals", format: "TVC Film", year: "YT FILM", tag: "PLAY YT ▶", image: "assets/work_yt_-0zVfulJhjA.jpg", url: "https://youtu.be/-0zVfulJhjA", desc: "Cars24 Spy commercial starring Gaurav Gera, conceptualized & produced by Dhindora Media with Lava Kant Lavania." },
  // 20 (Reel 3)
  { frame: "21A", code: "TC 01:42:04:17", brand: "nestle", cat: "commercials", title: "Nestlé NANGROW — Inside Factory", client: "Nestlé • Soha Ali Khan & Dr. Nihar", role: "Celebrity Commercial Production", camera: "Sony Venice 6K", optics: "Sigma Cine Primes", lighting: "Industrial HMI & Softbanks", format: "Brand Film", year: "2025", tag: "PLAY YT ▶", image: "assets/work_yt_INYlpiaOESk.jpg", url: "https://youtu.be/INYlpiaOESk", desc: "Transparency tour commercial featuring Soha Ali Khan & Dr. Nihar Parekh inside Nestlé's facility." },
  // 21 (Reel 1)
  { frame: "22A", code: "TC 01:44:50:10", brand: "blinkit", cat: "commercials", title: "Blinkit — Director's Cut Commercial", client: "Blinkit × Dhindora Media", role: "Line Producer • Lava Kant Lavania (@reel_touch_production)", camera: "Large Format Digital", optics: "Cinema Primes • 24 FPS", lighting: "Interior Studio & Warm Practical", format: "Director's Cut TVC", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DLYUhIBzsBa.jpg", url: "https://www.instagram.com/reel/DLYUhIBzsBa/", desc: "Blinkit Director's Cut by Jai Sahni & DOP Sparsh Hasija — line produced by Lava Kant Lavania (@reel_touch_production)." },
  // 22 (Reel 2)
  { frame: "23A", code: "TC 01:46:44:20", brand: "airbnb", cat: "commercials", title: "Airbnb — Never The Same Morning", client: "Airbnb • Coastal Suite Campaign", role: "Still & Art Unit Production", camera: "Medium Format & 35mm", optics: "Editorial Primes", lighting: "Coastal Morning Sunlight", format: "International Print", year: "2026", tag: "AIRBNB INTL", image: "assets/airbnb_morning_view.jpg", desc: "Editorial morning balcony campaign shoot highlighting heritage coastal stays." },
  // 23 (Reel 3)
  { frame: "24A", code: "TC 01:48:19:03", brand: "supertails", cat: "commercials", title: "Supertails — Mitty's First Day", client: "Supertails × Airvision Films", role: "Line Production • Lava Kant Lavania & Aadesh Gola", camera: "Cinema Digital Package", optics: "Prime Lenses • 24 FPS", lighting: "Warm Home Pet-Safe Lighting", format: "Brand TVC", year: "2023", tag: "IG REEL ▶", image: "assets/ig_Cr-hy7OJexH.jpg", url: "https://www.instagram.com/reel/Cr-hy7OJexH/", desc: "Supertails.com 'Mitty's First Day' TVC directed by Azfar Iman with Reel Touch Productions handling Line Production." },
  // 24 (Reel 1)
  { frame: "25A", code: "TC 01:50:29:11", brand: "kapila", cat: "commercials", title: "Kapila HPF — Tayyari Taakat Ki", client: "Kapila × Airvision Films", role: "Location & Casting Execution", camera: "Sony Venice / FX9", optics: "Cinema Zooms", lighting: "Farm & Exterior Grip", format: "Commercial TVC", year: "2024", tag: "PLAY YT ▶", image: "assets/work_yt_xj1ZfYfiDmI.jpg", url: "https://youtu.be/xj1ZfYfiDmI", desc: "'HPF — Tayyari Taakat Ki' campaign spot filmed across heartland locations with Airvision Films." },
  // 25 (Reel 2)
  { frame: "26A", code: "TC 01:52:45:10", brand: "hyundai", cat: "events", title: "Hyundai Ioniq 5 — SRK Showcase", client: "Hyundai Motor India • Launch", role: "Event & Green-Screen Production", camera: "Multi-Cam Broadcast & Cinema", optics: "Studio & Stage Zooms", lighting: "Chroma Green Screen + Stage Rig", format: "Celebrity Launch Event", year: "2023", tag: "PLAY YT ▶", image: "assets/yt_hyundai_ioniq_srk.jpg", url: "https://youtu.be/2EUh44Xx7BI", desc: "High-security celebrity delivery showcase & stage event production for Hyundai IONIQ 5 ft. Shah Rukh Khan." },
  // 26 (Reel 3)
  { frame: "27A", code: "TC 01:54:12:08", brand: "manforce", cat: "commercials", title: "Manforce — Ad Film (2/3)", client: "Manforce × Dhindora Media • Hogarth", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Anamorphic Primes • 24 FPS", lighting: "Romantic Practical Interior", format: "Digital & Broadcast TVC", year: "YT FILM", tag: "PLAY YT ▶", image: "assets/work_yt_qnBGfnZc1HE.jpg", url: "https://youtu.be/qnBGfnZc1HE", desc: "Manforce campaign film (2/3) produced with Hogarth Studios & Dhindora Media with Lava Kant Lavania as Line Producer." },
  // 27 (Reel 1)
  { frame: "28A", code: "TC 01:56:18:05", brand: "vw", cat: "commercials", title: "Volkswagen Passat — Auto TVC", client: "Volkswagen India", role: "Automotive Line Production", camera: "Russian Arm / Tracking Car", optics: "Cinema Zooms • High Speed", lighting: "Mountain Dusk & City Night", format: "Car Commercial", year: "2023", tag: "PLAY YT ▶", image: "assets/yt_vw_passat.jpg", url: "https://youtu.be/vWfIvCSG1Nc", desc: "Automotive highway commercial executed across mountain passes with tracking vehicle and road permits." },
  // 28 (Reel 2)
  { frame: "29A", code: "TC 01:58:31:16", brand: "blinkit", cat: "commercials", title: "Grameen Kulfi × Blinkit", client: "Grameen Kulfi × Blinkit • Dhindora Media", role: "Line Production • REEL Touch Productions", camera: "Cinema Digital Unit", optics: "Cinema Primes • 24 FPS", lighting: "Bright Tabletop & Lifestyle", format: "Commercial Reel", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DIFu41JitXv.jpg", url: "https://www.instagram.com/reel/DIFu41JitXv/", desc: "Grameen Kulfi × Blinkit commercial directed by Jai Sahni & DOP Sparsh Hasija with REEL Touch Productions on Line Production." },
  // 29 (Reel 3)
  { frame: "30A", code: "TC 02:00:52:01", brand: "torani", cat: "commercials", title: "Torani — Juloos Campaign Film", client: "Torani Official × Nazaare Productions", role: "Production Execution • @reel_touch_production", camera: "Cinema Package", optics: "Vintage Cinema Primes", lighting: "Street Procession & Practical Sunlight", format: "Heritage Brand Film", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DJok9gpz0Xj.jpg", url: "https://www.instagram.com/reel/DJok9gpz0Xj/", desc: "'Juloos' film series for Torani Official celebrating Indian rituals & music, produced with Nazaare by Karan Chawla." },
  // 30 (Reel 1)
  { frame: "31A", code: "TC 02:02:22:06", brand: "mahindra", cat: "commercials", title: "Mahindra XUV500 — Plush TVC", client: "Mahindra Automotive", role: "Unit & Action Production", camera: "RED / ARRI Cinema Package", optics: "Tracking Arm & Drone Unit", lighting: "Open Highway & Dusk Key", format: "SUV Commercial", year: "2023", tag: "PLAY YT ▶", image: "assets/work_yt_f8Uh3DtEOcE.jpg", url: "https://youtu.be/f8Uh3DtEOcE", desc: "Action-driven SUV commercial filmed across sweeping terrains with multi-unit tracking logistics." },
  // 31 (Reel 2)
  { frame: "32A", code: "TC 02:04:12:04", brand: "airbnb", cat: "commercials", title: "Airbnb — Midnight Feast Editorial", client: "Airbnb • Stay Your Way Campaign", role: "Set & Prop Line Production", camera: "Full Frame Cinema", optics: "Wide Angle 18mm", lighting: "Practical Fridge & Kitchen Key", format: "Global Brand Visual", year: "2026", tag: "AIRBNB INTL", image: "assets/airbnb_midnight_feast.jpg", desc: "Candid interior editorial shot inside a boutique villa kitchen for Airbnb." },
  // 32 (Reel 3)
  { frame: "33A", code: "TC 02:06:38:11", brand: "cashify", cat: "commercials", title: "Cashify — Fake Wedding Commercial", client: "Cashify × Dhindora Media", role: "Line Producer • @love_lkl", camera: "ARRI / Large Format", optics: "Cinema Primes • 24 FPS", lighting: "Grand Barat Stage & Practicals", format: "Brand Campaign Film", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DLZ7M4fp2j0.jpg", url: "https://www.instagram.com/reel/DLZ7M4fp2j0/", desc: "Full-scale Cashify wedding commercial conceptualized by Dhindora Media with @love_lkl leading Line Production." },
  // 33 (Reel 1)
  { frame: "34A", code: "TC 02:08:19:22", brand: "cars24", cat: "commercials", title: "Cars24 India — Stories (1/4)", client: "Cars24 India × Dhindora Media", role: "Line Producer • Lava Kant Lavania", camera: "Cinema Digital Unit", optics: "Spherical Primes • 24 FPS", lighting: "Night Interior & Practicals", format: "Narrative Ad Series", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DQoHbQCAi6C.jpg", url: "https://www.instagram.com/reel/DQoHbQCAi6C/", desc: "Part 1 of the 4-film Cars24 Stories campaign with Dhindora Media & Line Producer Lava Kant Lavania." },
  // 34 (Reel 2)
  { frame: "35A", code: "TC 02:10:07:13", brand: "shipzers", cat: "commercials", title: "Shipzers — Commercial Ad Film II", client: "Shipzers × AdsKonnects", role: "Line Production • @reel_touch_production (@love_lkl)", camera: "Cinema + Drone & Underwater Unit", optics: "Anamorphic Primes", lighting: "Natural Coastal & Underwater", format: "Brand Commercial TVC", year: "2023", tag: "IG REEL ▶", image: "assets/ig_Czn3HS8RHgn.jpg", url: "https://www.instagram.com/reel/Czn3HS8RHgn/", desc: "Drone & underwater cinematography TVC shoot for Shipzers with @love_lkl & @reel_touch_production." },
  // 35 (Reel 3)
  { frame: "36A", code: "TC 02:12:41:09", brand: "blinkit", cat: "commercials", title: "Vaseline India × Blinkit (Delhi Winter)", client: "Vaseline India × Blinkit • Dhindora Media", role: "Line Production • REEL Touch Productions", camera: "Sony Venice / ARRI Unit", optics: "Cinema Primes • 24 FPS", lighting: "Early Morning Mist @ Humayun's Tomb", format: "Monument Campaign Film", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DFFZvFRJa07.jpg", url: "https://www.instagram.com/reel/DFFZvFRJa07/", desc: "Shot in peak Delhi winter at Humayun's Tomb for Vaseline × Blinkit with ASI heritage location execution." },
  // 36 (Reel 1)
  { frame: "37A", code: "TC 02:14:25:18", brand: "amama", cat: "commercials", title: "Amama Jewels — Dadi Ka Ghar", client: "Amama Jewels × Nazaare Productions", role: "Production Unit • @reel_touch_production", camera: "Large Format Digital", optics: "Warm Vintage Primes", lighting: "Haveli Courtyard Daylight", format: "Heritage Brand Film", year: "2026", tag: "IG REEL ▶", image: "assets/ig_DWG0K0UEzgi.jpg", url: "https://www.instagram.com/reel/DWG0K0UEzgi/", desc: "Nostalgic summer storytelling campaign 'Dadi Ka Ghar' for Amama Jewels with Nazaare by Karan Chawla." },
  // 37 (Reel 2)
  { frame: "38A", code: "TC 02:16:14:06", brand: "kapila", cat: "commercials", title: "Kapila Buff Pro — Tayyari Tarakki Ki", client: "Kapila × Airvision Films", role: "Regional Unit Line Production", camera: "Cinema Digital Rig", optics: "Spherical Prime Set", lighting: "Rural Outdoor & Daylight", format: "Broadcast TVC", year: "2024", tag: "PLAY YT ▶", image: "assets/work_yt_lTSnEuGKBAM.jpg", url: "https://youtu.be/lTSnEuGKBAM", desc: "'Buff Pro — Tayyari Tarakki Ki' TVC campaign executed with Airvision Films across rural heartland locations." },
  // 38 (Reel 3)
  { frame: "39A", code: "TC 02:18:40:03", brand: "kistudio", cat: "commercials", title: "International Dubai — KISTUDIO", client: "KISTUDIO • Dubai Film Unit", role: "International Line Production (Dubai)", camera: "Large Format Cinema", optics: "Wide Anamorphic • 24 FPS", lighting: "Golden Hour & Skyline", format: "International Film", year: "2024", tag: "DUBAI UNIT", image: "assets/yt_oppo_dubai.jpg", url: "https://www.kistudio.co.nz/?wix-vod-video-id=9962a738d29540c0bc9a22951ec061e8&wix-vod-comp-id=comp-klr5y2xz", desc: "International Dubai shoot executed seamlessly across UAE permits, aerial access, and cross-border unit crew." },
  // 39 (Reel 1)
  { frame: "40A", code: "TC 02:20:33:11", brand: "tvs", cat: "commercials", title: "TVS iQube × Priyal Prakash", client: "TVS iQube • Sustainable Living Film", role: "Line Production • @reel_touch_production", camera: "Cinema Digital Package", optics: "Natural Portrait Primes", lighting: "Soft Atelier Daylight", format: "Brand Film", year: "2025", tag: "IG REEL ▶", image: "assets/ig_DE1ykzbzSzY.jpg", url: "https://www.instagram.com/reel/DE1ykzbzSzY/", desc: "EV lifestyle film pairing TVS iQube with sustainable fashion designer Priyal Prakash House of Design." },
  // 40 (Reel 2)
  { frame: "41A", code: "TC 02:22:09:18", brand: "airbnb", cat: "commercials", title: "Airbnb — Feel At Home Faster", client: "Airbnb • International Lifestyle", role: "Talent & Location Logistics", camera: "Full Frame Editorial", optics: "Prime Lenses", lighting: "Warm Window Bounce", format: "Global Campaign", year: "2026", tag: "AIRBNB INTL", image: "assets/airbnb_feel_at_home.jpg", desc: "Global warmth campaign photography executed across curated designer homes." },
  // 41 (Reel 3)
  { frame: "42A", code: "TC 02:24:17:04", brand: "manforce", cat: "commercials", title: "Manforce — Ad Film (1/3)", client: "Manforce × Dhindora Media • Hogarth", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Anamorphic Primes • 24 FPS", lighting: "Moody Interior Practicals", format: "Digital & Broadcast TVC", year: "YT FILM", tag: "PLAY YT ▶", image: "assets/work_yt_aF_uolBt5jQ.jpg", url: "https://youtu.be/aF_uolBt5jQ", desc: "Opening chapter (1/3) of the Manforce campaign produced with Hogarth Studios & Dhindora Media (LP: Lava Kant Lavania)." },
  // 42 (Reel 1)
  { frame: "43A", code: "TC 02:26:55:19", brand: "blinkit", cat: "commercials", title: "Blinkit — Merry Christmas TVC", client: "Blinkit × Dhindora Media", role: "Line Production • REEL Touch Productions", camera: "Large Format Cinema", optics: "Cinema Primes • 24 FPS", lighting: "Christmas Trees & Warm Fairy Key", format: "Festive Campaign Film", year: "2024", tag: "IG REEL ▶", image: "assets/ig_DD49DcKzGJx.jpg", url: "https://www.instagram.com/reel/DD49DcKzGJx/", desc: "'A Merry Christmas for @letsblinkit' festive commercial produced with Dhindora Media." },
  // 43 (Reel 2)
  { frame: "44A", code: "TC 02:28:18:10", brand: "truebrowns", cat: "commercials", title: "TrueBrowns — Malang SS'24 (Kerala)", client: "TrueBrowns × Nazaare Productions", role: "Location & Unit Production • @love_lkl", camera: "Cinema Camera Unit", optics: "Editorial Primes", lighting: "Backwaters & Coastal Kerala Sun", format: "Fashion Film", year: "2024", tag: "IG REEL ▶", image: "assets/ig_C5YqfuQSBI5.jpg", url: "https://www.instagram.com/reel/C5YqfuQSBI5/", desc: "Spring/Summer '24 destination fashion film shot across scenic Kerala backwaters for TrueBrowns." },
  // 44 (Reel 3)
  { frame: "45A", code: "TC 02:30:04:15", brand: "unicharm", cat: "commercials", title: "Unicharm India — Lickyyy Treats", client: "Unicharm India × Dhindora Media", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Cinema Primes • 24 FPS", lighting: "High-Key Living Room Fill", format: "Commercial TVC", year: "YT FILM", tag: "PLAY YT ▶", image: "assets/work_yt_1-FMi7Qa9Aw.jpg", url: "https://youtu.be/1-FMi7Qa9Aw", desc: "High-energy split-screen commercial for Unicharm India (SilverSpoon Lickyyy Treats) with Lava Kant Lavania as Line Producer." },
  // 45 (Reel 1)
  { frame: "46A", code: "TC 02:32:19:14", brand: "sixfields", cat: "commercials", title: "Six Fields — Cheers For More", client: "Six Fields Beer • Space Fire Studios", role: "Line Production • Lava Kant Lavania", camera: "ARRI Alexa Mini LF", optics: "Anamorphic Primes • 24 FPS", lighting: "Bar Practical + SkyPanel S60", format: "Commercial TVC", year: "2026", tag: "IG REEL ▶", image: "assets/six_fields_commercial.jpg", url: "https://www.instagram.com/spacefirestudios/p/DY7XMqHgQcC/", desc: "Commercial campaign set in a moody bar environment featuring warm practical amber lighting." },
  // 46 (Reel 2)
  { frame: "47A", code: "TC 02:34:41:08", brand: "christy", cat: "commercials", title: "Christy Home — Winter Film", client: "Christy Home × Nazaare Productions", role: "Line Production • @reel_touch_production", camera: "Full Frame Cinema", optics: "Soft Portrait Primes", lighting: "Cozy Bedroom Morning Tungsten", format: "Global Home TVC", year: "2024", tag: "IG REEL ▶", image: "assets/ig_DDW6dvSSNQW.jpg", url: "https://www.instagram.com/reel/DDW6dvSSNQW/", desc: "Winter home textile brand film for UK heritage label Christy Home with Nazaare by Karan Chawla." },
  // 47 (Reel 3)
  { frame: "48A", code: "TC 02:36:28:17", brand: "cars24", cat: "commercials", title: "Cars24 India — Commercial Film", client: "Cars24 India × Dhindora Media", role: "Line Production • REEL Touch Productions", camera: "Sony Venice / Cinema Unit", optics: "Anamorphic Primes • 24 FPS", lighting: "Exterior Daylight & Practical", format: "Brand TVC", year: "2024", tag: "IG REEL ▶", image: "assets/ig_DBGvOZdCgeP.jpg", url: "https://www.instagram.com/reel/DBGvOZdCgeP/", desc: "Narrative comedy spot for Cars24 featuring Chandan Anand, directed by Jai Sahni & Mukesh Chhabra casting." },
  // 48 (Reel 1)
  { frame: "49A", code: "TC 02:38:11:02", brand: "supertails", cat: "commercials", title: "Supertails — Big Birthday Bash", client: "Supertails × Airvision Films", role: "Line Production • Lava Kant Lavania & Aadesh Gola", camera: "Cinema Digital Package", optics: "Spherical Primes • 24 FPS", lighting: "Bright Festive Set Lighting", format: "Brand TVC", year: "2023", tag: "IG REEL ▶", image: "assets/ig_CsYCwQ3pFw1.jpg", url: "https://www.instagram.com/reel/CsYCwQ3pFw1/", desc: "'Supertails Presents the Big Birthday Bash' directed by Azfar Iman with REEL Touch Productions." },
  // 49 (Reel 2)
  { frame: "50A", code: "TC 02:40:38:07", brand: "airbnb", cat: "commercials", title: "Airbnb — Evening Show & Stay", client: "Airbnb • Stay Your Way Nights", role: "Night Exterior Production", camera: "Low-Light Cinema", optics: "T1.5 Fast Primes", lighting: "Cinema Projector & Practicals", format: "Global Campaign", year: "2026", tag: "AIRBNB INTL", image: "assets/airbnb_evening_show.jpg", desc: "Evening backyard movie screening visual crafted under starry skies for Airbnb." },
  // 50 (Reel 3)
  { frame: "51A", code: "TC 02:42:53:20", brand: "blinkit", cat: "commercials", title: "Blinkit × Fabindia Campaign", client: "Blinkit × Fabindia • Dhindora Media", role: "Line Producer • REEL Touch Productions", camera: "Cinema Digital Unit", optics: "Anamorphic Primes", lighting: "Heritage Festive Studio", format: "Collaborative TVC", year: "2024", tag: "IG REEL ▶", image: "assets/ig_DDoYg0Aip-x.jpg", url: "https://www.instagram.com/reel/DDoYg0Aip-x/", desc: "Blinkit × Fabindia collaborative spot directed by Jai Sahni & DOP Sparsh Hasija with REEL Touch Productions as LP." },
  // 51 (Reel 1)
  { frame: "52A", code: "TC 02:44:21:11", brand: "shipzers", cat: "commercials", title: "Shipzers — Commercial Ad Film III", client: "Shipzers × AdsKonnects", role: "Line Production • @reel_touch_production (@love_lkl)", camera: "Cinema Digital Unit", optics: "Anamorphic Primes • 24 FPS", lighting: "Studio Set & Moody Fill", format: "Brand Commercial TVC", year: "2023", tag: "IG REEL ▶", image: "assets/ig_Czgi14bRdOx.jpg", url: "https://www.instagram.com/reel/Czgi14bRdOx/", desc: "Third commercial ad film installment for Shipzers & AdsKonnects with @love_lkl on Line Production." },
  // 52 (Reel 2)
  { frame: "53A", code: "TC 02:46:41:18", brand: "kapila", cat: "commercials", title: "Kapila HPF — Tayyari Byaant Ki", client: "Kapila × Airvision Films", role: "Location & Unit Execution", camera: "Sony Venice / FX9", optics: "Cinema Zooms", lighting: "Open Farm & Exterior Fill", format: "Commercial TVC", year: "2024", tag: "PLAY YT ▶", image: "assets/work_yt_5zQUfIORf9g.jpg", url: "https://youtu.be/5zQUfIORf9g", desc: "'HPF — Tayyari Byaant Ki' campaign spot produced across heartland dairy farms with Airvision Films." },
  // 53 (Reel 3)
  { frame: "54A", code: "TC 02:48:15:09", brand: "vectus", cat: "commercials", title: "Vectus Tanks — Brand Ad", client: "Vectus Industries × Dhindora Media", role: "Line Producer • Lava Kant Lavania", camera: "Large Format Cinema", optics: "Cinema Primes • 24 FPS", lighting: "Rooftop Bright Sun & Bounce", format: "Broadcast TVC", year: "YT FILM", tag: "PLAY YT ▶", image: "assets/work_yt_mqPkRNxU7Js.jpg", url: "https://youtu.be/mqPkRNxU7Js", desc: "Vectus Tanks commercial featuring Rahul Tewari, directed by Jai Sahni & DOP Sparsh Hasija with Lava Kant Lavania as LP." },
  // 54 (Reel 1)
  { frame: "55A", code: "TC 02:50:49:12", brand: "wah", cat: "commercials", title: "Wah Terevolution — Brand Film", client: "Wah Terevolution • IAM Group", role: "Line Producer • @love_lkl (@reel_touch_production)", camera: "Cinema Digital Package", optics: "Spherical Primes", lighting: "Living Room Warm Tungsten", format: "Brand Commercial", year: "2024", tag: "IG REEL ▶", image: "assets/ig_C4fDMmNxcrW.jpg", url: "https://www.instagram.com/reel/C4fDMmNxcrW/", desc: "Brand film voiced by Vijay Raaz & directed by Abhishek Pali with REEL Touch Productions leading Line Production." },
  // 55 (Reel 2)
  { frame: "56A", code: "TC 02:52:08:21", brand: "manforce", cat: "commercials", title: "Manforce India — Club Campaign Cut", client: "Manforce × Dhindora Media • Hogarth", role: "Line Production • REEL Touch Productions", camera: "Large Format Digital", optics: "Anamorphic Primes • 24 FPS", lighting: "Nightclub Neon & Silhouette Key", format: "Digital Reel Cut", year: "2026", tag: "IG REEL ▶", image: "assets/ig_DU0HdoBgtL7.jpg", url: "https://www.instagram.com/reel/DU0HdoBgtL7/", desc: "Manforce India digital campaign cut shot by Sparsh Hasija with VML & Hogarth Studios." },
  // 56 (Reel 3)
  { frame: "57A", code: "TC 02:54:36:14", brand: "zomato", cat: "commercials", title: "Zomato × Asian Paints — Brand Ad", client: "Zomato × Asian Paints • Prashant Raikaa", role: "Line Production • REEL Touch Productions", camera: "Cinema Camera Unit", optics: "Prime Lenses • 24 FPS", lighting: "Home Interior & Warm Fill", format: "Cross-Brand Ad Film", year: "2026", tag: "IG REEL ▶", image: "assets/ig_DaIt818TbtF.jpg", url: "https://www.instagram.com/reel/DaIt818TbtF/", desc: "Collaborative Zomato × Asian Paints commercial film." },
  // 57 (Reel 1)
  { frame: "58A", code: "TC 02:56:14:07", brand: "blinkit", cat: "commercials", title: "Durex India × Blinkit", client: "Durex India × Blinkit • Cellar Door Studios", role: "Line Producer • REEL Touch Productions", camera: "Cinema Digital Unit", optics: "Cinema Primes • 24 FPS", lighting: "Studio Interior & Neon Accents", format: "Digital Commercial", year: "2024", tag: "IG REEL ▶", image: "assets/ig_DDnMCR0zO4U.jpg", url: "https://www.instagram.com/reel/DDnMCR0zO4U/", desc: "Durex India × Blinkit campaign shot at Cellar Door Studios with Dhindora Media & REEL Touch Productions." },
  // 58 (Reel 2)
  { frame: "59A", code: "TC 02:58:29:03", brand: "arjunagaur", cat: "commercials", title: "Delhi Brand Film — Dir. Arjuna Gaur", client: "Hitank Kedia Prod • Delhi Unit", role: "Delhi Line Producer • Lava Kant Lavania & Aadesh Gola", camera: "ARRI / Large Format", optics: "Anamorphic Primes", lighting: "Architectural Studio & Practical", format: "Commercial Film", year: "2024", tag: "IG REEL ▶", image: "assets/ig_DCJAfR_J0TY.jpg", url: "https://www.instagram.com/reel/DCJAfR_J0TY/", desc: "Commercial film directed by Arjuna Gaur & DOP Tassaduq Hussain Baba with REEL Touch Productions managing Delhi unit." },
  // 59 (Reel 3)
  { frame: "60A", code: "TC 03:00:18:11", brand: "mad4music", cat: "music", title: "Mummy Nu Pasand — Sunanda Sharma", client: "Mad 4 Music • Bajate Raho Punjabi", role: "Line Production • Lava Kant Lavania", camera: "ARRI / Cinema Unit", optics: "Cinema Primes • 24 FPS", lighting: "High-Key Studio & Set Staging", format: "Official Music Video", year: "2023", tag: "PLAY YT ▶", image: "assets/work_yt_h12V0MmYDAw.jpg", url: "https://youtu.be/h12V0MmYDAw", desc: "Punjabi hit 'Mummy Nu Pasand' sung by Sunanda Sharma, written by Jaani (Sukh-E Muzical Doctorz • Film by Arvindr Khaira) — playable inside slate modal." }
];

const ERA_NOTES = {
  vintage: "Classic celluloid discipline — mechanical sprockets, tungsten lighting & tactile storytelling.",
  cinema: "Large-format 6K/8K RAW cinema workflows — Sony Venice, ARRI Alexa Mini LF & full-frame primes.",
  reel: "High-impact vertical & widescreen brand reels engineered for global campaigns."
};

let activeCategory = "all";
let strip1Projects = [];
let strip2Projects = [];
let strip3Projects = [];

const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeToggleTip = document.getElementById("theme-toggle-tip");
if (themeToggleBtn) {
  const syncThemeTooltip = () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const label = isLight ? "Switch to Dark Theme" : "Switch to Bright Theme";
    themeToggleBtn.setAttribute("title", label);
    if (themeToggleTip) themeToggleTip.textContent = label;
  };
  syncThemeTooltip();
  themeToggleBtn.addEventListener("click", () => {
    const html = document.documentElement;
    html.setAttribute("data-theme", html.getAttribute("data-theme") === "light" ? "dark" : "light");
    syncThemeTooltip();
  });
}

const eraCaption = document.getElementById("era-caption");
document.querySelectorAll(".era-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".era-pill").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    if (eraCaption) eraCaption.textContent = ERA_NOTES[btn.dataset.era] || "";
  });
});

// ==========================================================
// 1. SILKY-SMOOTH 3-STAGE OPENING:
//    Projector alone (blink) -> Enlarge & Clapperboard appears ->
//    Projector exits -> CLAP! -> Zoom onto Logo on Clapperboard -> Header
// ==========================================================
const introOverlay = document.getElementById("intro-overlay");
const projectorScene = document.getElementById("projector-scene");
const projectorEmitter = document.getElementById("projector-emitter");
const projectorUnit = document.getElementById("projector-unit");
const projectorBeam = document.getElementById("projector-beam");
const introClapboard = document.getElementById("intro-clapboard");
const clapLogoText = document.getElementById("clap-logo-text");
const flyingReelWrap = document.getElementById("flying-reel-wrap");
const clapFlash = document.getElementById("clap-flash");
const navLogoSlot = document.getElementById("nav-logo-slot");
const brandText = document.getElementById("brand-text");
const miniLogoOuter = document.getElementById("mini-logo-reel-outer");
const siteHeader = document.getElementById("site-header");
const skipIntroBtn = document.getElementById("skip-intro-btn");
const replayIntroBtn = document.getElementById("replay-intro-btn");

let introTimers = [];
let introActive = false;

function clearIntroTimers() {
  introTimers.forEach((id) => clearTimeout(id));
  introTimers = [];
}

let stageScale = 1;
const heroGiantWrap = document.querySelector(".hero-giant-wrap");
function updateIntroStageScale() {
  stageScale = Math.min(1, (window.innerWidth * 0.94) / 1080, (window.innerHeight * 0.86) / 620);
  if (projectorScene) {
    projectorScene.style.setProperty("--stage-scale", stageScale.toFixed(4));
  }
  const heroClapEl = document.getElementById("hero-giant-clapboard");
  if (heroClapEl && heroGiantWrap) {
    if (window.innerWidth <= 960) {
      const availW = Math.max(240, window.innerWidth - 28);
      const heroScale = Math.min(1, availW / 1080);
      heroClapEl.classList.add("is-scaled-mobile");
      heroClapEl.style.setProperty("--hero-clap-scale", heroScale.toFixed(4));
      heroGiantWrap.style.height = `${Math.ceil(heroClapEl.offsetHeight * heroScale) + 22}px`;
    } else {
      heroClapEl.classList.remove("is-scaled-mobile");
      heroClapEl.style.removeProperty("--hero-clap-scale");
      heroGiantWrap.style.height = "";
    }
  }
}
updateIntroStageScale();
window.addEventListener("load", updateIntroStageScale);
window.addEventListener("resize", updateIntroStageScale);

function resetIntroState() {
  clearIntroTimers();
  updateIntroStageScale();
  document.body.classList.add("is-intro-active");
  document.body.classList.remove("is-revealing-site");
  navLogoSlot.classList.remove("is-docked");
  siteHeader.classList.remove("is-ready");
  introOverlay.classList.remove("is-hidden", "is-revealing");
  projectorScene.classList.remove("stage-enlarge", "stage-push-past");
  if (projectorEmitter) projectorEmitter.classList.remove("is-gone");
  introClapboard.classList.remove("is-visible", "is-larger", "clapped", "is-zoom-logo");
  clapFlash.classList.remove("is-flashing");
  flyingReelWrap.style.transition = "transform 0.95s cubic-bezier(0.22, 1, 0.36, 1)";
  flyingReelWrap.style.transform = "";
  if (clapLogoText) {
    clapLogoText.classList.remove("is-align-right");
    clapLogoText.style.transition = "transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease";
    clapLogoText.style.transform = "";
    clapLogoText.style.opacity = "1";
  }
}

function dockLogoToHeader() {
  if (!introActive) return;

  // Cross-fade dark intro backdrop out + brighten Hero Clapperboard underneath simultaneously as Logo glides to header!
  introOverlay.classList.add("is-revealing");
  document.body.classList.add("is-revealing-site");
  document.body.classList.remove("is-intro-active");

  // Read live CSS transforms via DOMMatrix & divide screen delta by stageScale * clapScale (1.16) for 0-drift docking
  const curScale = Math.max(0.2, stageScale) * 1.16;
  const iconRect = flyingReelWrap.getBoundingClientRect();
  const slotRect = navLogoSlot.getBoundingClientRect();
  const iconMatrix = new DOMMatrix(getComputedStyle(flyingReelWrap).transform);
  const dxIcon = iconMatrix.e + (slotRect.left + slotRect.width / 2 - (iconRect.left + iconRect.width / 2)) / curScale;
  const dyIcon = iconMatrix.f + (slotRect.top + slotRect.height / 2 - (iconRect.top + iconRect.height / 2)) / curScale;
  const iconScale = (slotRect.width / curScale) / Math.max(1, flyingReelWrap.offsetWidth || 96);

  flyingReelWrap.style.transform = `translate3d(${dxIcon}px, ${dyIcon}px, 0) scale(${iconScale}) rotate(360deg)`;

  if (clapLogoText && brandText) {
    const textRect = clapLogoText.getBoundingClientRect();
    const targetRect = brandText.getBoundingClientRect();
    const textMatrix = new DOMMatrix(getComputedStyle(clapLogoText).transform);
    const dxText = textMatrix.e + (targetRect.left + targetRect.width / 2 - (textRect.left + textRect.width / 2)) / curScale;
    const dyText = textMatrix.f + (targetRect.top + targetRect.height / 2 - (textRect.top + textRect.height / 2)) / curScale;
    const textScale = Math.max(0.55, (targetRect.width / curScale) / Math.max(1, clapLogoText.offsetWidth || 140));
    clapLogoText.classList.add("is-align-right");
    clapLogoText.style.transform = `translate3d(${dxText}px, ${dyText}px, 0) scale(${textScale})`;
  }

  introTimers.push(
    setTimeout(() => {
      navLogoSlot.classList.add("is-docked");
      siteHeader.classList.add("is-ready");
      if (clapLogoText) clapLogoText.style.opacity = "0";
      introOverlay.classList.add("is-hidden");
      introActive = false;
      updateScrollChoreography();
    }, 920)
  );
}

function playOpeningSequence() {
  resetIntroState();
  introActive = true;
  window.scrollTo({ top: 0, behavior: "instant" });

  // Stage 1 (0..0.85s): Oversized Projector w/ blinking light IN FRONT (clap hidden)
  // Stage 2 (0.85s): Projector enlarges slightly -> 4:3 Cinema Clapperboard emerges inside beam
  introTimers.push(
    setTimeout(() => {
      projectorScene.classList.add("stage-enlarge");
      introClapboard.classList.add("is-visible");
    }, 850)
  );

  // Stage 3A (1.85s): Projector grows larger forward & fades opacity smoothly to 0 over 1.35s while Clapperboard enlarges
  introTimers.push(
    setTimeout(() => {
      projectorScene.classList.add("stage-push-past");
      introClapboard.classList.add("is-larger");
    }, 1850)
  );

  // Stage 3B (2.65s): Clapperboard snaps shut clearly ("CLAP!") with bold hold before slate dissolves
  introTimers.push(
    setTimeout(() => {
      introClapboard.classList.add("clapped");
      clapFlash.classList.add("is-flashing");
      setTimeout(() => clapFlash.classList.remove("is-flashing"), 200);
    }, 2650)
  );

  // Stage 3C (3.45s): After full 800ms clap visibility, slate enlarges & fades cleanly while Spinning Logo + Name zoom full screen
  introTimers.push(
    setTimeout(() => {
      introClapboard.classList.add("is-zoom-logo");
    }, 3450)
  );

  // Stage 3D (4.45s): Logo + Name glide smoothly directly into permanent Header lockup & open site
  introTimers.push(setTimeout(dockLogoToHeader, 4450));
}

if (skipIntroBtn) {
  skipIntroBtn.addEventListener("click", () => {
    projectorScene.classList.add("stage-push-past");
    introClapboard.classList.add("is-visible", "is-larger", "clapped", "is-zoom-logo");
    dockLogoToHeader();
  });
}
if (replayIntroBtn) replayIntroBtn.addEventListener("click", playOpeningSequence);

// ==========================================================
// 2. TRIPLE COUNTER-ROTATING REELS — 60 UNIQUE PROJECTS (0 DUPLICATES)
// ==========================================================
const track = document.getElementById("film-strip-track");
const track2 = document.getElementById("film-strip-track-2");
const track3 = document.getElementById("film-strip-track-3");
const activeFrameNum = document.getElementById("active-frame-num");
const reelTcReadout = document.getElementById("reel-tc-readout");
const footageBarFill = document.getElementById("footage-bar-fill");
const footageFeet = document.getElementById("footage-feet");
const reelKicker = document.getElementById("reel-kicker");
const gearRow12 = document.querySelector(".inter-reel-gear-row.align-right");
const gearRow23 = document.querySelector(".inter-reel-gear-row.align-left");

function makeSprocketRow(isBottom = false) {
  const holes = Array.from({ length: 8 }, () => `<span class="sprocket-hole"></span>`).join("");
  return `<div class="sprockets ${isBottom ? "bottom" : ""}" aria-hidden="true">${holes}</div>`;
}

function buildFrameHTML(p, isActive) {
  return `
    <article class="film-frame ${isActive ? "is-active" : ""}" data-index="${p._origIdx}" tabindex="0" role="button" aria-label="Inspect ${p.title}">
      ${makeSprocketRow(false)}
      <div class="frame-edge-meta mono">
        <span>${p.frame}</span>
        <span>${p.code}</span>
      </div>
      <div class="frame-window">
        <img class="frame-img" src="${p.image}" alt="${p.title}" loading="lazy" decoding="async" draggable="false" />
        <span class="frame-badge-overlay mono">${p.year}</span>
        <span class="frame-bts-pill mono">${p.tag}</span>
      </div>
      <div class="frame-details">
        <h3 class="frame-title">${p.title}</h3>
        <div class="frame-client">${p.client}</div>
      </div>
      ${makeSprocketRow(true)}
    </article>
  `;
}

function updateFilterButtonCounts() {
  const counts = {
    all: PROJECTS.length,
    commercials: PROJECTS.filter((p) => p.cat === "commercials").length,
    webseries: PROJECTS.filter((p) => p.cat === "webseries").length,
    music: PROJECTS.filter((p) => p.cat === "music").length,
    events: PROJECTS.filter((p) => p.cat === "events").length
  };
  const labels = {
    all: `All (${counts.all})`,
    commercials: `Ad Films (${counts.commercials})`,
    webseries: `Web Series (${counts.webseries})`,
    music: `Music Videos (${counts.music})`,
    events: `Events (${counts.events})`
  };
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const key = btn.dataset.cat;
    if (labels[key]) btn.textContent = labels[key];
  });
}

function renderFilmFrames() {
  updateFilterButtonCounts();
  const pool = PROJECTS.map((p, i) => ({ ...p, _origIdx: i }))
    .filter((p) => activeCategory === "all" || p.cat === activeCategory);

  // Distribute strictly unique projects across the 3 reels (zero duplicates!)
  strip1Projects = [];
  strip2Projects = [];
  strip3Projects = [];
  pool.forEach((item, idx) => {
    if (idx % 3 === 0) strip1Projects.push(item);
    else if (idx % 3 === 1) strip2Projects.push(item);
    else strip3Projects.push(item);
  });

  // Ensure strip 2, strip 3 & inter-reel gears hide cleanly if filtered to a small set
  track.innerHTML = strip1Projects.map((p, i) => buildFrameHTML(p, i === 0)).join("");
  track2.innerHTML = strip2Projects.map((p) => buildFrameHTML(p, false)).join("");
  track3.innerHTML = strip3Projects.map((p) => buildFrameHTML(p, false)).join("");

  document.getElementById("film-strip-viewport-2").parentElement.style.display = strip2Projects.length ? "" : "none";
  document.getElementById("film-strip-viewport-3").parentElement.style.display = strip3Projects.length ? "" : "none";
  if (gearRow12) gearRow12.style.display = strip2Projects.length ? "" : "none";
  if (gearRow23) gearRow23.style.display = strip3Projects.length ? "" : "none";

  if (reelKicker) {
    reelKicker.textContent = activeCategory === "all"
      ? `TRIPLE COUNTER-ROTATING 35MM ARCHIVE • ${pool.length} ORIGINAL PRODUCTIONS`
      : `FILTERED 35MM ARCHIVE • ${pool.length} ORIGINAL PRODUCTION${pool.length === 1 ? "" : "S"}`;
  }

  const totalStr = String(pool.length).padStart(2, "0");
  activeFrameNum.textContent = `01 / ${totalStr}`;

  document.querySelectorAll(".film-frame").forEach((el) => {
    el.addEventListener("click", () => {
      if (wasDragged) return;
      openProjectModal(Number(el.dataset.index));
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(Number(el.dataset.index));
      }
    });
  });

  updateScrollChoreography();
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeCategory = btn.dataset.cat;
    renderFilmFrames();
  });
});

// ==========================================================
// 3. SCROLL CHOREOGRAPHY:
//    - Proportional Hero Clapperboard Snap on Scroll
//    - Spinning Top-Left Mini Logo + Unrolling Film Strip Connector
//    - 3 Counter-Rotating Horizontal Film Reels (Left, Right, Left)
// ==========================================================
const heroGiantClapboard = document.getElementById("hero-giant-clapboard");
const heroClapStatus = document.getElementById("hero-clap-status");
const heroClapRollBtn = document.getElementById("hero-clap-roll-btn");
const filmConnector = document.getElementById("film-connector");
const plate2SpoolRing = document.getElementById("plate2-spool-ring");
const scrollSpoolSvg = document.getElementById("scroll-spool-svg");
const scrollSpoolBetween12 = document.getElementById("scroll-spool-between-1-2");
const scrollSpoolCounterSvg = document.getElementById("scroll-spool-counter-svg");
const scrollSpoolEndSvg = document.getElementById("scroll-spool-end-svg");
const showcaseSection = document.getElementById("reel-showcase");
const filmStripViewport = document.getElementById("film-strip-viewport");
const filmStripViewport2 = document.getElementById("film-strip-viewport-2");
const filmStripViewport3 = document.getElementById("film-strip-viewport-3");
const prevFrameBtn = document.getElementById("prev-frame-btn");
const nextFrameBtn = document.getElementById("next-frame-btn");

if (heroClapRollBtn) {
  heroClapRollBtn.addEventListener("click", () => {
    heroGiantClapboard.style.setProperty("--clap-progress", "1");
    heroGiantClapboard.classList.add("is-clapped");
    if (heroClapStatus) heroClapStatus.textContent = "CLAPPED • ROLLING 35MM";
    setTimeout(() => showcaseSection.scrollIntoView({ behavior: "smooth" }), 260);
  });
}

function updateScrollChoreography() {
  if (introActive) {
    filmConnector.classList.remove("is-active");
    return;
  }

  // Fast, unmistakable proportional clap motion on Hero Clapperboard before scrolling down to Plate 2
  const clapProgress = Math.max(0, Math.min(1, window.scrollY / 55));
  if (heroGiantClapboard) {
    heroGiantClapboard.style.setProperty("--clap-progress", clapProgress.toFixed(3));
    heroGiantClapboard.classList.toggle("is-clapped", clapProgress >= 0.95);
    if (heroClapStatus) {
      heroClapStatus.textContent = clapProgress >= 0.95 ? "CLAPPED • ROLLING 35MM ▾" : "SCROLL TO CLAP & ROLL ▾";
    }
  }

  const slotRect = navLogoSlot.getBoundingClientRect();
  const spoolRect = plate2SpoolRing.getBoundingClientRect();
  const showcaseRect = showcaseSection.getBoundingClientRect();
  const vh = window.innerHeight || 800;

  if (miniLogoOuter) {
    miniLogoOuter.style.transform = `rotate(${window.scrollY * 0.45}deg)`;
  }

  const startY = slotRect.bottom - 2;
  const startX = slotRect.left + slotRect.width / 2;
  const targetX = spoolRect.left + spoolRect.width / 2;
  const targetY = spoolRect.top + spoolRect.height / 2;
  const dx = targetX - startX;
  const dy = targetY - startY;
  const fullDist = Math.hypot(dx, dy);
  const angleDeg = -Math.atan2(dx, Math.max(1, dy)) * (180 / Math.PI);
  const bridgeEndScroll = Math.max(1, showcaseSection.offsetTop - 72);
  const bridgeProgress = Math.max(0, Math.min(1, window.scrollY / bridgeEndScroll));
  const showStrip = window.scrollY > 2 && showcaseRect.top > 64 && dy > 0;

  filmConnector.classList.toggle("is-active", showStrip);
  if (showStrip) {
    const currentReach = Math.max(0, Math.min(fullDist, fullDist * (bridgeProgress * 1.06)));
    filmConnector.style.left = `${startX - 12}px`;
    filmConnector.style.top = `${startY}px`;
    filmConnector.style.height = `${currentReach}px`;
    filmConnector.style.transform = `rotate(${angleDeg.toFixed(2)}deg)`;
    filmConnector.style.setProperty("--sprocket-offset", `${(window.scrollY * 0.45) % 18}px`);
  }

  plate2SpoolRing.classList.toggle("is-merged", bridgeProgress >= 0.88 && showcaseRect.bottom > 120);

  const totalScrollable = Math.max(1, showcaseSection.offsetHeight - vh);
  const rawProgress = -showcaseRect.top / totalScrollable;
  const progress = Math.max(0, Math.min(1, rawProgress));

  scrollSpoolSvg.style.transform = `rotate(${progress * 1080}deg)`;
  if (scrollSpoolBetween12) {
    scrollSpoolBetween12.style.transform = `rotate(${progress * 1260}deg)`;
  }
  if (scrollSpoolCounterSvg) {
    scrollSpoolCounterSvg.style.transform = `rotate(${-progress * 1260}deg)`;
  }
  if (scrollSpoolEndSvg) {
    scrollSpoolEndSvg.style.transform = `rotate(${progress * 1440}deg)`;
  }

  // Strip 1 rolls LEFT (0 -> -max1)
  const max1 = Math.max(0, track.scrollWidth - filmStripViewport.clientWidth);
  track.style.transform = `translate3d(${-progress * max1}px, 0, 0)`;

  // Strip 2 rolls OPPOSITE / RIGHT (-max2 -> 0)
  const max2 = Math.max(0, track2.scrollWidth - filmStripViewport2.clientWidth);
  track2.style.transform = `translate3d(${-(1 - progress) * max2}px, 0, 0)`;

  // Strip 3 rolls LEFT (0 -> -max3)
  const max3 = Math.max(0, track3.scrollWidth - filmStripViewport3.clientWidth);
  track3.style.transform = `translate3d(${-progress * max3}px, 0, 0)`;

  const totalPool = strip1Projects.length + strip2Projects.length + strip3Projects.length;
  const idx = Math.min(Math.max(1, totalPool) - 1, Math.floor(progress * totalPool));
  const totalStr = String(totalPool).padStart(2, "0");
  activeFrameNum.textContent = `${String(idx + 1).padStart(2, "0")} / ${totalStr}`;

  const refProj = strip1Projects[Math.min(strip1Projects.length - 1, Math.floor(progress * strip1Projects.length))] || PROJECTS[0];
  reelTcReadout.textContent = refProj.code.replace("TC ", "");
  footageBarFill.style.width = `${Math.round(progress * 100)}%`;
  footageFeet.textContent = `${String(Math.round(progress * totalPool * 100)).padStart(4, "0")} FT`;
}

function jumpToFrame(delta) {
  const rect = showcaseSection.getBoundingClientRect();
  const totalScrollable = Math.max(1, showcaseSection.offsetHeight - window.innerHeight);
  const step = 1 / Math.max(1, strip1Projects.length - 1);
  const currentProgress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
  const targetProgress = Math.max(0, Math.min(1, currentProgress + delta * step));
  const sectionTop = window.scrollY + rect.top;
  window.scrollTo({ top: sectionTop + targetProgress * totalScrollable, behavior: "smooth" });
}

let isDragging = false, dragStartX = 0, dragStartScroll = 0, wasDragged = false;
[filmStripViewport, filmStripViewport2, filmStripViewport3].forEach((vp) => {
  if (!vp) return;
  vp.addEventListener("mousedown", (e) => {
    isDragging = true; wasDragged = false;
    dragStartX = e.clientX; dragStartScroll = window.scrollY;
  });
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  const dx = e.clientX - dragStartX;
  if (Math.abs(dx) > 6) wasDragged = true;
  window.scrollTo({ top: dragStartScroll - dx * 2.2, behavior: "instant" });
});

window.addEventListener("mouseup", () => {
  if (isDragging) { isDragging = false; setTimeout(() => { wasDragged = false; }, 60); }
});

if (prevFrameBtn) prevFrameBtn.addEventListener("click", () => jumpToFrame(-1));
if (nextFrameBtn) nextFrameBtn.addEventListener("click", () => jumpToFrame(1));
window.addEventListener("scroll", updateScrollChoreography, { passive: true });
window.addEventListener("resize", updateScrollChoreography);

// ==========================================================
// 4. PROJECT SPEC MODAL & CONTACT FORM
// ==========================================================
const modal = document.getElementById("project-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");

function getYouTubeId(url) {
  if (!url) return "";
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : "";
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  const mv = document.getElementById("modal-visual");
  if (mv) mv.innerHTML = "";
}

function openProjectModal(index) {
  const p = PROJECTS[index];
  if (!p) return;
  document.getElementById("modal-frame-code").textContent = `FRAME ${p.frame} // ${p.code}`;
  const mv = document.getElementById("modal-visual");
  const ytId = getYouTubeId(p.url);

  if (p.video) {
    mv.innerHTML = `
      <video src="${p.video}" poster="${p.image}" controls autoplay loop muted playsinline style="width:100%;height:100%;object-fit:contain;background:#08090c;"></video>
      <span class="frame-badge-overlay mono">${p.year} // ${p.format}</span>
    `;
  } else if (ytId) {
    mv.innerHTML = `
      <iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0" title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
    `;
  } else {
    const playOverlay = p.url
      ? `<a class="modal-play-overlay mono" href="${p.url}" target="_blank" rel="noopener noreferrer">▶ Watch ${p.url.includes("instagram.com") ? "Reel on Instagram" : "Campaign Video"} ↗</a>`
      : "";
    mv.innerHTML = `
      <img src="${p.image}" alt="${p.title}" />
      <span class="frame-badge-overlay mono">${p.year} // ${p.format}</span>
      ${playOverlay}
    `;
  }

  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-client").textContent = `${p.client} — ${p.role}`;
  document.getElementById("modal-desc").textContent = p.desc;

  const actionBtns = [];
  if (p.url) {
    const primaryLabel = ytId
      ? "Open on YouTube ↗"
      : p.url.includes("instagram.com")
        ? "Watch Reel on Instagram ↗"
        : "Watch Original Campaign ↗";
    actionBtns.push(`<a class="btn-primary mono" href="${p.url}" target="_blank" rel="noopener noreferrer" style="font-size:0.74rem;padding:9px 16px;">${primaryLabel}</a>`);
  }
  if (p.sourceUrl) {
    actionBtns.push(`<a class="btn-outline mono" href="${p.sourceUrl}" target="_blank" rel="noopener noreferrer" style="font-size:0.74rem;padding:9px 16px;">Source IG Reel ↗</a>`);
  }
  const linkRow = actionBtns.length ? `<div class="modal-actions-row">${actionBtns.join("")}</div>` : "";

  document.getElementById("modal-specs").innerHTML = `
    <div><span>CAMERA PACKAGE</span><strong>${p.camera}</strong></div>
    <div><span>OPTICS &amp; SPEED</span><strong>${p.optics}</strong></div>
    <div><span>LIGHTING &amp; GRIP</span><strong>${p.lighting}</strong></div>
    <div><span>PRODUCTION ROLE</span><strong>${p.role}</strong></div>
    ${linkRow}
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
if (modal) {
  modal.addEventListener("click", (e) => { if (e.target === modal) closeProjectModal(); });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hidden) closeProjectModal();
});

const briefForm = document.getElementById("brief-form");
if (briefForm) {
  briefForm.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("form-status").textContent =
      "✓ Brief noted for REEL Touch Productions (+91 98717 66154 • pro@rtp.com).";
    e.target.reset();
  });
}

// ==========================================================
// 5. INSTAGRAM BTS & LIVE FEED SYNC (@reel_touch_production)
// Optional: Set INSTAGRAM_FEED_URL to a JSON feed endpoint / proxy
// returning [{ title, date, type, image, url, caption }] for auto-updates.
// ==========================================================
const INSTAGRAM_FEED_URL = "";

const IG_BTS_POSTS = [
  {
    type: "ON-SET BTS • OLD DELHI",
    date: "CAMERA & MONITOR RIG",
    handle: "@reel_touch_production",
    title: "Jama Masjid — Dual Monitor Cinema Unit",
    caption: "Live camera setup & dual monitor village framing Old Delhi heritage skyline for commercial shoot.",
    image: "assets/bts_delhi_jama_masjid_rig.jpg",
    location: "Old Delhi • Live Set",
    format: "BTS Photography"
  },
  {
    type: "INTL RECCE • NEW ZEALAND",
    date: "GLACIER HELI SCOUT",
    handle: "@reel_touch_production",
    title: "Glacier Helicopter Aerial Recce (ZK-HJQ)",
    caption: "International glacier unit tech recce with dedicated aviation support led by Lava Kant Lavania.",
    image: "assets/bts_recce_nz_glacier_heli.jpg",
    location: "New Zealand Glacier",
    format: "Aerial Recce BTS"
  },
  {
    type: "LOCATION RECCE • NZ",
    date: "SOUTHERN ALPS",
    handle: "@reel_touch_production",
    title: "Alpine Lake & Highway Location Scout",
    caption: "Pre-production terrain & daylight scouting across mountainous lake routes in New Zealand.",
    image: "assets/bts_recce_nz_lake.jpg",
    location: "Southern Lakes, NZ",
    format: "Location Recce BTS"
  },
  {
    type: "IG REEL BTS • SIX FIELDS",
    date: "CREW & RIGGING",
    handle: "@reel_touch_production",
    title: "Six Fields — Bar Rigging & Diffusers BTS",
    caption: "Behind the scenes with overhead diffusion frames, wireless follow-focus & amber bar practicals.",
    image: "assets/six_fields_bts.jpg",
    url: "https://www.instagram.com/spacefirestudios/reel/DY7WUKIhxoG/"
  },
  {
    type: "IG BTS • BLINKIT",
    date: "EXTERIOR UNIT",
    handle: "@reel_touch_production",
    title: "Blinkit Outdoor 12×12 Silk & Setup BTS",
    caption: "Exterior commercial unit managing overhead rigging frames, grips & director village.",
    image: "assets/blinkit_outdoor_bts.jpg",
    url: "https://www.instagram.com/cbfil_ms/p/DAq0zrxo1ae/"
  },
  {
    type: "IG REEL BTS • CASHIFY",
    date: "16-HR FAKE WEDDING",
    handle: "@dhindoramedia • @love_lkl",
    title: "Cashify — Fake Wedding Crew BTS",
    caption: "16 hours, baraatis to backup batteries — behind-the-scenes unit reel from the Cashify campaign.",
    image: "assets/ig_DLda7UqTwVW.jpg",
    url: "https://www.instagram.com/reel/DLda7UqTwVW/"
  },
  {
    type: "IG REEL BTS • CARS24",
    date: "NIGHT CAR RIG",
    handle: "@dhindoramedia • @reel_touch_production",
    title: "Cars24 — Night Hostess & Car Rig BTS",
    caption: "On-set speed-rail car mount rigging, tube lighting & night unit fun during the Cars24 commercial.",
    image: "assets/ig_DBWTnNgif_j.jpg",
    url: "https://www.instagram.com/reel/DBWTnNgif_j/"
  },
  {
    type: "IG REEL BTS • AMAMA",
    date: "DADI HOUSE MAKING",
    handle: "@amamajewels • @nazaareproductions",
    title: "Amama Jewels — Behind Dadi House BTS",
    caption: "Peek behind the scenes of all the production planning, haveli set build & tiny details for Amama.",
    image: "assets/ig_DWd_qmkk-Ib.jpg",
    url: "https://www.instagram.com/reel/DWd_qmkk-Ib/"
  },
  {
    type: "FRAME GRABS • BLINKIT",
    date: "DOP STILLS • 2025",
    handle: "@sparsh.hasija • LP @reel_touch_production",
    title: "Blinkit Director's Cut — Frame Grabs",
    caption: "Cinematography frame grabs shot by DOP Sparsh Hasija with Lava Kant Lavania as Line Producer.",
    image: "assets/ig_DLaA2mfJNRK.jpg",
    imgPos: "center 78%",
    url: "https://www.instagram.com/p/DLaA2mfJNRK/"
  },
  {
    type: "FRAME GRABS • VASELINE",
    date: "HUMAYUN'S TOMB • 2025",
    handle: "@sparsh.hasija • @dhindoramedia",
    title: "Vaseline × Blinkit — Winter Shoot Stills",
    caption: "Peak Delhi winter stills & frame grabs captured at Humayun's Tomb with DOP Sparsh Hasija.",
    image: "assets/ig_DFHl5zYs3M_.jpg",
    url: "https://www.instagram.com/p/DFHl5zYs3M_/"
  },
  {
    type: "SET STILLS • WAH",
    date: "MARCH 2024 • STILLS",
    handle: "@love_lkl • @director_pali",
    title: "Wah Terevolution — Behind The Stills",
    caption: "Production stills & character setup from the Wah Terevolution commercial shoot with @love_lkl.",
    image: "assets/ig_C4fDCd4xNa9.jpg",
    imgPos: "center 82%",
    url: "https://www.instagram.com/p/C4fDCd4xNa9/"
  },
  {
    type: "IG REEL BTS • SHIPZERS",
    date: "CAMERA & SET RIG",
    handle: "@love_lkl • @reel_touch_production",
    title: "Shipzers TVC — On-Set Rigging BTS",
    caption: "On-location camera & production crew BTS reel from the Shipzers commercial shoot series.",
    image: "assets/ig_C0gXnp7xC83.jpg",
    url: "https://www.instagram.com/reel/C0gXnp7xC83/"
  },
  {
    type: "IG BTS • TVS APACHE",
    date: "STUNT ARENA • ALIGARH",
    handle: "@love_lkl • Line Production Unit",
    title: "TVS Apache — Action Burnout BTS",
    caption: "Behind the scenes on the TVS Apache stunt track in Aligarh with Line Producer @love_lkl.",
    image: "assets/ig_CntgLAGrDnx.jpg",
    url: "https://www.instagram.com/p/CntgLAGrDnx/"
  },
  {
    type: "WRAP STILLS • TVS APACHE",
    date: "ALIGARH UNIT WRAP",
    handle: "@love_lkl • @aadeshgola",
    title: "TVS Apache — Crew Wrap Stills",
    caption: "Successful multi-unit crew wrap group stills in Aligarh led by @love_lkl & @aadeshgola.",
    image: "assets/ig_Cnwg_uFP32M.jpg",
    url: "https://www.instagram.com/p/Cnwg_uFP32M/"
  },
  {
    type: "SHOOT DIARIES • TVS APACHE",
    date: "SLATE & CREW BTS",
    handle: "@love_lkl • @aadeshgola",
    title: "TVS Apache — Shoot Diaries Reel",
    caption: "Clapperboard slate & on-set teamwork reel from TVS Apache TVC production with @love_lkl.",
    image: "assets/ig_CnrJFT4guuH.jpg",
    url: "https://www.instagram.com/reel/CnrJFT4guuH/"
  }
];

function openBtsPhotoModal(btsIdx) {
  const item = IG_BTS_POSTS[btsIdx];
  if (!item) return;
  document.getElementById("modal-frame-code").textContent = `${item.type} // ${item.date}`;
  document.getElementById("modal-visual").innerHTML = `
    <img src="${item.image}" alt="${item.title}" style="object-fit:contain;background:#08090c;" />
    <span class="frame-badge-overlay mono">${item.format || "BTS"} // ${item.date}</span>
  `;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-client").textContent = `REEL Touch Productions • ${item.location || "@reel_touch_production"}`;
  document.getElementById("modal-desc").textContent = item.caption;
  const linkRow = item.url
    ? `<div class="modal-actions-row"><a class="btn-primary mono" href="${item.url}" target="_blank" rel="noopener noreferrer" style="font-size:0.74rem;padding:9px 16px;">View BTS on Instagram ↗</a></div>`
    : "";
  document.getElementById("modal-specs").innerHTML = `
    <div><span>PRODUCTION</span><strong>REEL TOUCH PRODUCTIONS</strong></div>
    <div><span>LINE PRODUCER</span><strong>LAVA KANT LAVANIA</strong></div>
    <div><span>LOCATION</span><strong>${item.location || "On-Set BTS"}</strong></div>
    <div><span>CATEGORY</span><strong>${item.format || "BTS Showcase"}</strong></div>
    ${linkRow}
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

async function renderInstagramBTS() {
  const grid = document.getElementById("instagram-bts-grid");
  const statusEl = document.getElementById("ig-sync-status");
  if (!grid) return;

  let posts = IG_BTS_POSTS;
  if (INSTAGRAM_FEED_URL) {
    try {
      const res = await fetch(INSTAGRAM_FEED_URL, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          posts = data;
          if (statusEl) statusEl.textContent = `● LIVE FEED SYNCED: ${posts.length} POSTS`;
        }
      }
    } catch (_) {
      if (statusEl) statusEl.textContent = `● BTS GALLERY: ${posts.length} DROPS`;
    }
  } else if (statusEl) {
    statusEl.textContent = `● BTS & RECCE SHOWCASE: ${posts.length} ITEMS`;
  }

  grid.innerHTML = posts
    .map((post, idx) => {
      const imgStyle = post.imgPos ? ` style="object-position:${post.imgPos};"` : "";
      const mediaHtml = post.isHub
        ? `<div class="bts-post-media bts-post-media--hub">
             <img src="${post.image}" alt="${post.title}" loading="lazy"${imgStyle} />
             <span class="bts-hub-label mono">@REEL_TOUCH_PRODUCTION ↗</span>
             <span class="bts-post-type mono">${post.type}</span>
           </div>`
        : `<div class="bts-post-media">
             <img src="${post.image}" alt="${post.title}" loading="lazy"${imgStyle} />
             <span class="bts-post-type mono">${post.type}</span>
           </div>`;

      const bodyHtml = `
        <div class="bts-post-body">
          <div class="bts-post-meta mono">
            <span>${post.handle || "@reel_touch_production"}</span>
            <span>${post.date}</span>
          </div>
          <h3 class="bts-post-title">${post.title}</h3>
          <p class="bts-post-desc">${post.caption}</p>
          <span class="bts-post-link mono">${post.url ? "View on Instagram ↗" : "Inspect BTS Still ↗"}</span>
        </div>
      `;

      if (post.url) {
        return `<a class="bts-post-card" href="${post.url}" target="_blank" rel="noopener noreferrer">${mediaHtml}${bodyHtml}</a>`;
      }
      return `<button type="button" class="bts-post-card" data-bts-idx="${idx}">${mediaHtml}${bodyHtml}</button>`;
    })
    .join("");

  grid.querySelectorAll("[data-bts-idx]").forEach((btn) => {
    btn.addEventListener("click", () => openBtsPhotoModal(Number(btn.dataset.btsIdx)));
  });
}

// Auto-sliding background showcase behind the Hero Giant Clapperboard
const HERO_SLIDESHOW_POOL = [
  "assets/airbnb_entire_homes.jpg",
  "assets/work_apple_chitkara.png",
  "assets/ig_DQT7oBCD-3m.jpg",
  "assets/work_yt_uBaqgt5V0mU.jpg",
  "assets/work_yt_R88tdxKl9HU.jpg",
  "assets/work_yt_hO2L-aUgyFM.jpg",
  "assets/work_yt_-lbLHEIluOQ.jpg",
  "assets/ig_DSCvUE9k_gQ.jpg",
  "assets/work_yt_UJZ9j5mt0Kc.jpg",
  "assets/airbnb_morning_view.jpg",
  "assets/work_yt_INYlpiaOESk.jpg",
  "assets/yt_hostages_s2.jpg",
  "assets/work_yt_q6jYrNvVrQA.jpg",
  "assets/yt_vw_passat.jpg",
  "assets/airbnb_evening_show.jpg",
  "assets/work_yt_h12V0MmYDAw.jpg",
  "assets/work_yt_GQgJcf4T1OU.jpg",
  "assets/work_yt_f8Uh3DtEOcE.jpg"
];

// Continuous rotating brand roster between Slide 1 & Slide 2
const BRAND_ROSTER = [
  { label: "AIRBNB INTL", brand: "airbnb" },
  { label: "APPLE INDIA", brand: "apple" },
  { label: "T-SERIES", brand: "tseries" },
  { label: "PUMA × USAIN BOLT", brand: "puma" },
  { label: "HOTSTAR SPECIALS", brand: "hostages" },
  { label: "MEESHO", brand: "meesho" },
  { label: "NESTLÉ", brand: "nestle" },
  { label: "BLINKIT", brand: "blinkit" },
  { label: "CARS24 INDIA", brand: "cars24" },
  { label: "LENSKART SHUNYA", brand: "lenskart" },
  { label: "TVS MOTOR", brand: "tvs" },
  { label: "HYUNDAI × SRK", brand: "hyundai" },
  { label: "KARAN AUJLA × DISTRICT", brand: "karanaujla" },
  { label: "VOLKSWAGEN", brand: "vw" },
  { label: "MAHINDRA", brand: "mahindra" },
  { label: "HONOR OF KINGS", brand: "honor" },
  { label: "ZOMATO × ASIAN PAINTS", brand: "zomato" },
  { label: "VASELINE INDIA", brand: "blinkit" },
  { label: "FABINDIA", brand: "blinkit" },
  { label: "BOROSIL", brand: "blinkit" },
  { label: "DUREX INDIA", brand: "blinkit" },
  { label: "GRAMEEN KULFI", brand: "blinkit" },
  { label: "CASHIFY", brand: "cashify" },
  { label: "UNICHARM INDIA", brand: "unicharm" },
  { label: "VECTUS TANKS", brand: "vectus" },
  { label: "MANFORCE INDIA", brand: "manforce" },
  { label: "KAPILA", brand: "kapila" },
  { label: "SIX FIELDS", brand: "sixfields" },
  { label: "SUPERTAILS", brand: "supertails" },
  { label: "TORANI OFFICIAL", brand: "torani" },
  { label: "TRUEBROWNS", brand: "truebrowns" },
  { label: "AMAMA JEWELS", brand: "amama" },
  { label: "CHRISTY HOME", brand: "christy" },
  { label: "SHIPZERS", brand: "shipzers" },
  { label: "KISTUDIO DUBAI", brand: "kistudio" },
  { label: "WAH TEREVOLUTION", brand: "wah" },
  { label: "MAD 4 MUSIC", brand: "mad4music" },
  { label: "DHINDORA MEDIA", query: "Dhindora Media" },
  { label: "NAZAARE PRODUCTIONS", query: "Nazaare" },
  { label: "AIRVISION FILMS", query: "Airvision" }
];

function renderBrandMarquee() {
  const trackEl = document.getElementById("brand-marquee-track");
  const countEl = document.getElementById("brand-marquee-count");
  if (!trackEl) return;
  if (countEl) countEl.textContent = `${BRAND_ROSTER.length} FEATURED BRANDS & PARTNERS`;

  const makeItems = () =>
    BRAND_ROSTER.map(
      (b, i) =>
        `<button type="button" class="brand-chip" data-roster-idx="${i}">${b.label}<span class="brand-chip-sep" aria-hidden="true">✦</span></button>`
    ).join("");

  // Duplicate sequence twice for seamless -50% infinite CSS scroll
  trackEl.innerHTML = makeItems() + makeItems();

  trackEl.querySelectorAll(".brand-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = BRAND_ROSTER[Number(btn.dataset.rosterIdx)];
      if (!entry) return;
      const matchIdx = PROJECTS.findIndex((p) =>
        entry.brand ? p.brand === entry.brand : `${p.client} ${p.title}`.includes(entry.query || "")
      );
      if (matchIdx >= 0) {
        openProjectModal(matchIdx);
      } else if (showcaseSection) {
        showcaseSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

(function startHeroBackdropSlideshow() {
  const tiles = document.querySelectorAll("#hero-bts-backdrop .bts-tile");
  if (!tiles.length) return;
  let offset = tiles.length;
  let slotTurn = 0;
  setInterval(() => {
    const tile = tiles[slotTurn % tiles.length];
    const nextImg = HERO_SLIDESHOW_POOL[offset % HERO_SLIDESHOW_POOL.length];
    offset += 1;
    slotTurn += 1;
    tile.classList.add("is-fading");
    setTimeout(() => {
      tile.style.backgroundImage = `url('${nextImg}')`;
      tile.classList.remove("is-fading");
    }, 420);
  }, 2400);
})();

document.querySelectorAll(".giant-bts-card[data-proj-idx]").forEach((card) => {
  card.addEventListener("click", () => openProjectModal(Number(card.dataset.projIdx)));
});

renderBrandMarquee();
renderInstagramBTS();
renderFilmFrames();
playOpeningSequence();
