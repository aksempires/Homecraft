/* HomeCraft — Interiors • Tiles • Railings • Painting (Govindgarh, Rewa & Nearby) | Upgraded Engine (v2)
   Features: JSON Fallback + Firestore Priority Lock, 24x7 Hybrid Status, Dedicated FAQ Renderer,
   2-Column Venture Portals, Footer Bottom Connect with AKS EMPIRE + Logo, Draggable Ask Aksa AI */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'homecraft_cms_data_v1';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"namePart1": "Home", "namePart2": "Craft", "subtitle": "INTERIORS • TILES • RAILINGS • PAINTING", "logo": "", "parentUnit": "AKS LIFESTYLE & SERVICES", "parentVenture": "An AKS EMPIRE Venture", "openHour": 10, "closeHour": 18, "heroBadgeEn": "Complete Home Solutions • Govindgarh & Rewa", "heroBadgeHi": "संपूर्ण होम सॉल्यूशंस • गोविंदगढ़ और रीवा", "heroTitleEn": "Complete Home Interiors, Tiles, Railings & Painting", "heroTitleHi": "संपूर्ण होम इंटीरियर, टाइल्स, रेलिंग और पेंटिंग", "heroDescEn": "Transform your new house or renovate your existing home with precision craftsmanship. End-to-end execution across Govindgarh, Rewa & nearby cities (M.P.) — under one trusted roof.", "heroDescHi": "अपने नए घर को संवारें या पुराने घर का रिनोवेशन कराएं। गोविंदगढ़, रीवा और आसपास के शहरों में भरोसेमंद कारीगरी और समय पर डिलीवरी — एक ही छत के नीचे।", "usps": [{"titleEn": "All 4 Core Trades Under One Roof:", "titleHi": "सभी 4 प्रमुख काम एक ही जगह:", "descEn": "No hassle of managing separate contractors for tiles, railings, interiors, and painting.", "descHi": "टाइल्स, रेलिंग, इंटीरियर और पेंटिंग के लिए अलग-अलग ठेकेदार ढूंढने की झंझट नहीं।"}, {"titleEn": "Branded Material Options:", "titleHi": "ब्रांडेड मटेरियल विकल्प:", "descEn": "Kajaria, Somany, Asian Paints, Jindal 304 SS, and marine-grade plywood.", "descHi": "कजारिया, सोमानी, एशियन पेंट्स, जिंदल 304 स्टील और मरीन प्लाईवुड।"}, {"titleEn": "Written Quotation & Timeline:", "titleHi": "लिखित कोटेशन और समय-सीमा:", "descEn": "Clear material + labour breakdown before work starts.", "descHi": "काम शुरू होने से पहले मटेरियल और लेबर का स्पष्ट विवरण।"}]}, "menu": [{"label": "Services", "labelHi": "सेवाएं", "href": "#services", "visible": true}, {"label": "Before/After & Preview", "labelHi": "Before/After प्रीव्यू", "href": "#visualizer", "visible": true}, {"label": "Cost Estimator", "labelHi": "खर्च कैलकुलेटर", "href": "#estimator", "visible": true}, {"label": "Combo Deals", "labelHi": "कॉम्बो ऑफर", "href": "#combo", "visible": true}, {"label": "FAQ", "labelHi": "सवाल-जवाब", "href": "#faq", "visible": true}, {"label": "Contact", "labelHi": "संपर्क करें", "href": "#contact", "visible": true}], "services": [{"id": "modular-interiors", "category": "interiors", "icon": "🛋️", "tagEn": "Interiors", "tagHi": "इंटीरियर", "titleEn": "Modular Kitchen & Wardrobes", "titleHi": "मॉड्यूलर किचन और अलमारी", "descEn": "Custom marine-plywood kitchens, soft-close channels, sliding wardrobes, and TV units tailored to your space.", "descHi": "आपके घर के अनुसार मरीन-प्लाईवुड मॉड्यूलर किचन, सॉफ्ट-क्लोज ड्रॉअर, स्लाइडिंग वार्डरोब और टीवी यूनिट।", "rateEn": "Starts ₹1,150 / sq.ft", "rateHi": "शुरुआत ₹1,150 / वर्ग फुट", "image": ""}, {"id": "false-ceiling", "category": "interiors", "icon": "✨", "tagEn": "Interiors", "tagHi": "इंटीरियर", "titleEn": "POP & Gypsum False Ceiling", "titleHi": "POP और जिप्सम फॉल सीलिंग", "descEn": "Modern cove lighting ceilings, PVC wall panels, and decorative living room partitions with clean finishing.", "descHi": "आधुनिक कोव लाइटिंग सीलिंग, PVC वॉल पैनल और लिविंग रूम पार्टीशन की बेहतरीन फिनिशिंग।", "rateEn": "Starts ₹85 / sq.ft", "rateHi": "शुरुआत ₹85 / वर्ग फुट", "image": ""}, {"id": "floor-wall-tiles", "category": "tiles", "icon": "💠", "tagEn": "Tiles & Granite", "tagHi": "टाइल्स और ग्रेनाइट", "titleEn": "Vitrified Floor & Wall Tiling", "titleHi": "फ्लोर और वॉल टाइल्स फिटिंग", "descEn": "Zero-joint vitrified flooring, bathroom anti-skid tiles, kitchen dado tiles, and elevation cladding.", "descHi": "जीरो-जॉइंट विट्रिफाइड फ्लोरिंग, बाथरूम एंटी-स्किड टाइल्स, किचन टाइल्स और फ्रंट एलिवेशन टाइलिंग।", "rateEn": "Labour + Material Available", "rateHi": "लेबर + मटेरियल उपलब्ध", "image": ""}, {"id": "granite-staircase", "category": "tiles", "icon": "🏛️", "tagEn": "Tiles & Granite", "tagHi": "टाइल्स और ग्रेनाइट", "titleEn": "Granite Molding & Kitchen Tops", "titleHi": "ग्रेनाइट मोल्डिंग और किचन प्लेटफॉर्म", "descEn": "Precision granite staircase risers, double-molded kitchen countertops, and window frame stone work.", "descHi": "सीढ़ियों के लिए ग्रेनाइट फिटिंग, डबल-मोल्डिंग किचन टॉप और खिड़की चौखट पत्थर का काम।", "rateEn": "Custom Quote", "rateHi": "कस्टम कोटेशन", "image": ""}, {"id": "ss-glass-railings", "category": "railings", "icon": "🪜", "tagEn": "Railings", "tagHi": "रेलिंग", "titleEn": "SS 304 & Toughened Glass Railings", "titleHi": "स्टील (SS 304) और ग्लास रेलिंग", "descEn": "Rust-proof Jindal 304 stainless steel balcony and staircase railings with toughened glass options.", "descHi": "जंग-रोधी जिंदल 304 स्टेनलेस स्टील और टफन्ड ग्लास बालकनी व सीढ़ी रेलिंग फिटिंग।", "rateEn": "Starts ₹450 / r.ft", "rateHi": "शुरुआत ₹450 / रनिंग फुट", "image": ""}, {"id": "ms-gates-grills", "category": "railings", "icon": "🛡️", "tagEn": "Railings & Grills", "tagHi": "रेलिंग और ग्रिल", "titleEn": "Designer Main Gates & Window Grills", "titleHi": "डिज़ाइनर मेन गेट और विंडो ग्रिल", "descEn": "Heavy-duty MS safety grills, CNC laser-cut gates, and terrace pergola fabrication with anti-rust primer.", "descHi": "मजबूत लोहे की सेफ्टी ग्रिल, CNC लेज़र-कट मेन गेट और एंटी-रस्ट प्राइमर के साथ फैब्रिकेशन।", "rateEn": "Starts ₹95 / kg", "rateHi": "शुरुआत ₹95 / किलो", "image": ""}, {"id": "interior-exterior-painting", "category": "painting", "icon": "🎨", "tagEn": "Painting", "tagHi": "पेंटिंग", "titleEn": "2-Coat Putty & Royal Emulsion", "titleHi": "2-कोट पुट्टी और रॉयल इमल्शन पेंट", "descEn": "Smooth Birla/JK wall putty leveling, primer, and washable interior luxury emulsion with dust-free sanding.", "descHi": "बिरला/JK वॉल पुट्टी, प्राइमर और वॉशेबल लग्ज़री इमल्शन पेंटिंग की स्मूथ फिनिशिंग।", "rateEn": "Starts ₹18 / sq.ft", "rateHi": "शुरुआत ₹18 / वर्ग फुट", "image": ""}, {"id": "exterior-weatherproof", "category": "painting", "icon": "🏠", "tagEn": "Painting", "tagHi": "पेंटिंग", "titleEn": "Exterior Weatherproof & Texture", "titleHi": "एक्सटीरियर वेदरप्रूफ और टेक्सचर पेंट", "descEn": "All-weather exterior shield coatings, roof damp-proofing, and designer accent wall textures.", "descHi": "धूप और बारिश से बचाने वाला वेदर-शील्ड पेंट, छत की वॉटरप्रूफिंग और वॉल टेक्सचर डिज़ाइन।", "rateEn": "Starts ₹22 / sq.ft", "rateHi": "शुरुआत ₹22 / वर्ग फुट", "image": ""}, {"id": "turnkey-renovation", "category": "interiors", "icon": "🔑", "tagEn": "Complete Package", "tagHi": "कम्प्लीट पैकेज", "titleEn": "Full Home Renovation Package", "titleHi": "संपूर्ण घर रिनोवेशन पैकेज", "descEn": "Combined discount package covering Interiors, Tiles, Railings, and Painting for new homes or full makeovers.", "descHi": "नए घर या पूरे रिनोवेशन के लिए इंटीरियर, टाइल्स, रेलिंग और पेंटिंग का विशेष कॉम्बो पैकेज।", "rateEn": "Save up to 15%", "rateHi": "15% तक की बचत", "image": ""}], "beforeAfter": [{"id": "living", "tabEn": "Living Room & Painting", "tabHi": "लिविंग रूम और पेंटिंग", "beforeImg": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80", "afterImg": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80", "beforeCapEn": "Raw Unplastered Wall & Rough Cement Flooring", "beforeCapHi": "कच्ची बिना प्लास्टर दीवार और रफ सीमेंट फर्श", "afterCapEn": "Royal Emulsion Paint, False Ceiling & Vitrified Tiles", "afterCapHi": "रॉयल इमल्शन पेंट, फॉल सीलिंग और विट्रिफाइड टाइल्स"}, {"id": "staircase", "tabEn": "Staircase Tiles & SS Railing", "tabHi": "सीढ़ी टाइल्स और स्टील रेलिंग", "beforeImg": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80", "afterImg": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80", "beforeCapEn": "Bare Concrete Steps Without Railing", "beforeCapHi": "बिना रेलिंग और टाइल्स की कच्ची सीढ़ियां", "afterCapEn": "Granite Staircase Molding & Toughened Glass / SS Railing", "afterCapHi": "ग्रेनाइट सीढ़ी मोल्डिंग और ग्लास / स्टील रेलिंग"}], "paintSwatches": [{"hex": "#F4EFE6", "name": "Royal Soft Ivory"}, {"hex": "#E6ECE8", "name": "Misty Sage Green"}, {"hex": "#F3DFD6", "name": "Warm Terracotta Blush"}, {"hex": "#DCE6F1", "name": "Serene Sky Blue"}, {"hex": "#EFE6D5", "name": "Champagne Sand"}], "estimatorRates": {"interiors": {"unit": "sq.ft", "standardMin": 240, "standardMax": 290, "premiumMin": 320, "premiumMax": 380, "luxuryMin": 480, "luxuryMax": 620}, "tiles": {"unit": "sq.ft", "standardMin": 75, "standardMax": 95, "premiumMin": 110, "premiumMax": 140, "luxuryMin": 165, "luxuryMax": 220}, "railings": {"unit": "r.ft", "standardMin": 420, "standardMax": 520, "premiumMin": 650, "premiumMax": 820, "luxuryMin": 1100, "luxuryMax": 1450}, "painting": {"unit": "sq.ft", "standardMin": 16, "standardMax": 20, "premiumMin": 24, "premiumMax": 30, "luxuryMin": 38, "luxuryMax": 48}}, "combo": {"discount2": 8, "discount3": 12, "discount4": 15, "items": [{"value": "Home Interiors", "icon": "🛋️", "titleEn": "Interiors", "titleHi": "इंटीरियर", "sub": "Modular Kitchen, Wardrobes, False Ceiling", "defaultChecked": true}, {"value": "Floor & Wall Tiles", "icon": "💠", "titleEn": "Tiles", "titleHi": "टाइल्स", "sub": "Vitrified Flooring, Bathroom & Granite", "defaultChecked": true}, {"value": "SS / Glass Railings", "icon": "🪜", "titleEn": "Railings", "titleHi": "रेलिंग", "sub": "SS 304 Balcony, Staircase & Main Gates", "defaultChecked": false}, {"value": "Full Home Painting", "icon": "🎨", "titleEn": "Painting", "titleHi": "पेंटिंग", "sub": "2-Coat Putty, Royal Emulsion & Exterior", "defaultChecked": false}]}, "steps": [{"num": "01", "titleEn": "Free Site Visit", "titleHi": "फ्री साइट विज़िट", "descEn": "Our team visits your site in Govindgarh, Rewa & nearby cities for accurate measurements and layout discussion.", "descHi": "हमारी टीम गोविंदगढ़, रीवा और आसपास के शहरों में आपकी साइट पर आकर सही नाप और डिज़ाइन समझती है।"}, {"num": "02", "titleEn": "Design & Quote", "titleHi": "डिज़ाइन और कोटेशन", "descEn": "Choose tile shades, railing patterns, paint colors, and receive a clear itemized quotation.", "descHi": "टाइल्स, रेलिंग डिज़ाइन और पेंट शेड्स चुनें और स्पष्ट कोटेशन पाएं।"}, {"num": "03", "titleEn": "Supervised Work", "titleHi": "सुपरवाइज्ड काम", "descEn": "Dedicated karigars complete interiors, tiling, railing fitting, and painting with quality checks.", "descHi": "अनुभवी कारीगरों द्वारा इंटीरियर, टाइल्स, रेलिंग और पेंटिंग की बेहतरीन फिनिशिंग।"}, {"num": "04", "titleEn": "Clean Handover", "titleHi": "समय पर हैंडओवर", "descEn": "On-time project completion with final walkthrough and service warranty support.", "descHi": "तय समय पर काम पूरा कर फाइनल निरीक्षण के साथ हैंडओवर।"}], "faqs": [{"qEn": "Do you work with both Material + Labour and Labour-only contracts?", "qHi": "क्या आप मटेरियल के साथ और सिर्फ लेबर रेट दोनों तरह से काम करते हैं?", "aEn": "Yes! You can choose our complete turnkey package (branded material + skilled installation) or hire our expert craftsmen on a per-sq.ft labour rate if you have already purchased tiles, paint, or plywood.", "aHi": "जी हाँ! आप मटेरियल + लेबर का पूरा पैकेज ले सकते हैं, या यदि आपने टाइल्स, पेंट या प्लाईवुड खरीद लिया है तो सिर्फ हमारे अनुभवी कारीगरों से लेबर रेट पर काम करवा सकते हैं।"}, {"qEn": "Which areas around Govindgarh and Rewa do you cover?", "qHi": "गोविंदगढ़ और रीवा के किन-किन क्षेत्रों में आपकी सेवा उपलब्ध है?", "aEn": "We cover Govindgarh, Rewa city, Mukundpur, Bela, Rampur Baghelan, Gurh, Satna, Sidhi, Maihar, and nearby areas with free doorstep site measurement.", "aHi": "हमारी टीम गोविंदगढ़, रीवा शहर, मुकुंदपुर, बेला, रामपुर बघेलान, गुढ़, सतना, सीधी, मैहर और आसपास के क्षेत्रों में फ्री साइट विज़िट और काम करती है।"}, {"qEn": "Is there any warranty on SS Railings, Modular Interiors, and Painting?", "qHi": "क्या स्टील रेलिंग, मॉड्यूलर इंटीरियर और पेंटिंग पर वारंटी मिलती है?", "aEn": "Yes. We use genuine Jindal 304 grade stainless steel (rust-free guarantee), branded Asian Paints/Berger emulsions with manufacturer warranty, and termite-resistant marine plywood for interiors.", "aHi": "जी हाँ, हम असली जिंदल 304 स्टील (जंग-रोधी गारंटी), ब्रांडेड एशियन पेंट्स/बर्जर पेंट और दीमक-रोधी मरीन प्लाईवुड का उपयोग करते हैं।"}], "units": [{"name": "AKS EMPIRE", "subtitle": "Main Parent Hub", "icon": "empire", "link": "https://aksempires.github.io/Aks/"}, {"name": "SOLVIA", "subtitle": "Online & Finance", "icon": "solvia", "link": "https://aksempires.github.io/Solvia/"}, {"name": "KREON", "subtitle": "Web & Mobile Tech", "icon": "kreon", "link": "https://aksempires.github.io/Kreon/"}, {"name": "ARTHAM", "subtitle": "Insurance & Loans", "icon": "artham", "link": "https://aksempires.github.io/Artham/"}, {"name": "ROOMZY", "subtitle": "Room Rentals & PG", "icon": "roomzy", "link": "https://aksempires.github.io/Roomzy/"}, {"name": "SAFAR", "subtitle": "Travel & Cabs", "icon": "safar", "link": "https://aksempires.github.io/Safar/"}], "contact": {"whatsapp": "917804872610", "phoneDisplay": "+91 78048 72610", "email": "empiresaks@gmail.com", "location": "Govindgarh, Rewa & Nearby Cities (M.P.)", "mapUrl": "https://aksempires.github.io/Aks/", "hoursNoteEn": "24×7 Online • Site Visits & Calls: 10:00 AM – 6:00 PM (Mon–Sat)", "hoursNoteHi": "24×7 ऑनलाइन • साइट विज़िट व कॉल: सुबह 10 – शाम 6 (सोम–शनि)", "domainText": "aksempire.com", "domainUrl": "https://aksempires.github.io/Aks/", "footerAboutEn": "AKS LIFESTYLE & SERVICES | An AKS EMPIRE Venture. Your trusted destination in Govindgarh, Rewa & nearby cities for Home Interiors, Floor & Wall Tiles, Railings, and Painting solutions.", "footerAboutHi": "AKS LIFESTYLE & SERVICES | An AKS EMPIRE Venture। गोविंदगढ़, रीवा और आसपास के शहरों में होम इंटीरियर, टाइल्स, रेलिंग और पेंटिंग के लिए आपका भरोसेमंद केंद्र।", "footerCopyright": "© 2026 HomeCraft — AKS LIFESTYLE & SERVICES | An AKS EMPIRE Venture", "socialTitle": "CONNECT WITH AKS EMPIRE", "empireLogoUrl": "https://aksempires.github.io/Aks/aks-empire-logo.png", "socials": {"instagram": "https://www.instagram.com/aks_empires?gwpx=MWc4aGs0NW8wc2VoYg==", "facebook": "https://www.facebook.com/share/1FHucmRz3Z/", "youtube": "https://www.youtube.com/channel/UC1mTWSUuj5QJGnz1FOPQQjw", "telegram": "https://t.me/aks_empires", "x": ""}}, "assistant": {"enabled": true, "name": "Ask Aksa", "subtitle": "AKS EMPIRE • HomeCraft Assistant", "greetingEn": "Namaste! I'm Aksa from AKS EMPIRE. Planning Home Interiors, Vitrified Tiles, SS/Glass Railings, or Painting in Govindgarh, Rewa & nearby cities?", "greetingHi": "नमस्ते! मैं अक्सा (AKS EMPIRE) हूँ। क्या आप गोविंदगढ़, रीवा और आसपास के शहरों में होम इंटीरियर, टाइल्स, स्टील/ग्लास रेलिंग या पेंटिंग करवाना चाहते हैं?"}};

  var HOMECRAFT_SVG = '<svg viewBox="0 0 120 110" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="HomeCraft Emblem">'
    + '<path d="M16 52L58 18V32" stroke="#1E323D" stroke-width="7" stroke-linecap="square"/>'
    + '<rect x="30" y="21" width="9" height="17" fill="#1E323D"/>'
    + '<path d="M62 12C66 28 78 36 92 43C104 49 108 63 98 78C101 64 96 54 83 48C69 42 59 31 62 12Z" fill="#B84A27"/>'
    + '<line x1="18" y1="58" x2="76" y2="58" stroke="#D49A3A" stroke-width="3.5"/>'
    + '<line x1="18" y1="65" x2="62" y2="65" stroke="#D49A3A" stroke-width="3"/>'
    + '<line x1="18" y1="71" x2="62" y2="71" stroke="#D49A3A" stroke-width="3"/>'
    + '<line x1="22" y1="58" x2="22" y2="75" stroke="#D49A3A" stroke-width="3.5"/>'
    + '<line x1="60" y1="58" x2="60" y2="92" stroke="#D49A3A" stroke-width="3.5"/>'
    + '<line x1="67" y1="58" x2="67" y2="92" stroke="#D49A3A" stroke-width="3"/>'
    + '<line x1="73" y1="58" x2="73" y2="92" stroke="#D49A3A" stroke-width="3"/>'
    + '<path d="M29 44V94" stroke="#1E323D" stroke-width="7"/>'
    + '<path d="M18 76H56V94H91V56" stroke="#1E323D" stroke-width="7"/>'
    + '</svg>';

  var STATIC_I18N = {
    en: {
      top_instant_est: 'Instant Estimate:',
      brand_share: 'Share HomeCraft',
      nav_book: 'Book Site Visit',
      hero_btn_est: 'Get Instant Estimate',
      hero_btn_wa: 'WhatsApp Enquiry',
      pillar_1: 'Interiors',
      pillar_2: 'Tiles',
      pillar_3: 'Railings',
      pillar_4: 'Painting',
      card_tag: 'Free Site Inspection',
      card_title: 'Why Homeowners Choose HomeCraft',
      card_sub: 'Transparent per-sq.ft rates, skilled craftsmen, and on-time project handover.',
      card_call_lbl: 'Direct Helpline',
      card_btn: 'Book Visit →',
      srv_badge: 'Our Craftsmanship',
      srv_title: 'Complete Home Craft & Finishing Services',
      srv_sub: 'Select a category below to explore our specialized residential and commercial services, or book directly on WhatsApp.',
      ba_badge: 'Real Transformations',
      ba_title: 'Slide to See Before & After Finishing',
      ba_sub: "Drag the center handle left or right to compare bare brick/plaster walls with HomeCraft's complete interior, tile, railing, and painting finish.",
      ba_btn_before: 'Show Before',
      ba_btn_after: 'Show After',
      ba_lbl_before: 'Before (Raw Site)',
      ba_lbl_after: 'After (HomeCraft)',
      vis_badge: 'Interactive Preview',
      vis_title: 'Test Wall Paint & Railing Finishes',
      vis_sub: 'Tap different paint shades and railing styles to preview how they look together in a modern home.',
      vis_wall_lbl: '1. Wall Paint Shade',
      vis_rail_lbl: '2. Balcony / Stair Railing Finish',
      est_badge: 'Instant Budget Calculator',
      est_title: 'Estimate Your Home Work Cost in Seconds',
      est_sub: 'Choose your service type, approximate area, and finish tier to see an instant ballpark estimate.',
      est_step1: '1. Select Service Category',
      est_step2: '2. Approximate Area / Length',
      est_step3: '3. Quality & Material Package',
      tier_std: 'Standard',
      tier_std_d: 'Budget & durable finish',
      tier_prm: 'Premium (Popular)',
      tier_prm_d: 'Branded material + warranty',
      tier_lux: 'Luxury Designer',
      tier_lux_d: 'Custom architectural finish',
      est_res_lbl: 'Estimated Project Budget',
      est_inc_1: '• Free On-Site Measurement',
      est_inc_2: '• Material + Skilled Labour',
      est_inc_3: '• Exact Quote After Visit',
      est_wa_btn: 'Send This Estimate on WhatsApp',
      est_note: '*Final quotation depends on exact site measurement and material selection.',
      cmb_badge: 'Bundle & Save More',
      cmb_sub: 'Combine 2 or more services for your new home or renovation project to unlock special turnkey discounts.',
      cmb_unlocked: 'Unlocked Combo Benefit',
      cmb_btn: 'Claim Combo Offer on WhatsApp',
      prc_badge: 'Simple & Transparent',
      prc_title: 'How HomeCraft Executes Your Project',
      faq_badge: 'Common Questions',
      faq_title: 'Frequently Asked Questions',
      cnt_badge: 'Get In Touch',
      cnt_title: 'Book a Free Site Visit Today',
      cnt_sub: 'Book online 24×7 or call/WhatsApp our team for doorstep inspection across Govindgarh, Rewa & nearby cities.',
      cnt_addr_lbl: 'Service Area & Official Email',
      cnt_phone_lbl: 'Call / WhatsApp Helpline',
      cnt_wa_btn: 'Chat Directly on WhatsApp',
      form_heading: 'Request Free Quote & Site Visit',
      form_sub: 'Fill out your details below and your enquiry will open directly in WhatsApp for instant response.',
      form_name: 'Your Full Name *',
      form_phone: 'Mobile / WhatsApp Number *',
      form_srv: 'Service Required *',
      form_loc: 'Site Location / City / Village *',
      form_notes: 'Project Details (Area, Rooms, Requirement)',
      form_submit: 'Send Enquiry on WhatsApp →',
      ftr_links_hdr: 'NAVIGATION',
      ftr_units_hdr: 'VENTURE PORTALS',
      ftr_reach_hdr: 'SUPPORT CONTACT',
      ftr_help: 'Help & Support'
    },
    hi: {
      top_instant_est: 'तुरंत बजट कॉल:',
      brand_share: 'HomeCraft शेयर करें',
      nav_book: 'साइट विज़िट बुक करें',
      hero_btn_est: 'तुरंत खर्च जानें',
      hero_btn_wa: 'WhatsApp पर पूछें',
      pillar_1: 'इंटीरियर',
      pillar_2: 'टाइल्स',
      pillar_3: 'रेलिंग',
      pillar_4: 'पेंटिंग',
      card_tag: 'फ्री साइट विज़िट',
      card_title: 'HomeCraft ही क्यों चुनें?',
      card_sub: 'पारदर्शी रेट, अनुभवी कारीगर और समय पर काम पूरा करने की गारंटी।',
      card_call_lbl: 'सीधी हेल्पलाइन',
      card_btn: 'विज़िट बुक करें →',
      srv_badge: 'हमारी सेवाएं',
      srv_title: 'संपूर्ण होम क्राफ्ट और फिनिशिंग सेवाएं',
      srv_sub: 'अपनी जरूरत के अनुसार कैटेगरी चुनें और सीधे WhatsApp पर कोटेशन प्राप्त करें।',
      ba_badge: 'असली बदलाव',
      ba_title: 'स्लाइड करके पहले और बाद की फिनिशिंग देखें',
      ba_sub: 'बीच वाले बटन को दाएं-बाएं खींचकर कच्ची दीवार और HomeCraft की प्रीमियम फिनिशिंग का अंतर देखें।',
      ba_btn_before: 'पहले (Before) देखें',
      ba_btn_after: 'बाद में (After) देखें',
      ba_lbl_before: 'पहले (कच्ची साइट)',
      ba_lbl_after: 'बाद में (HomeCraft)',
      vis_badge: 'लाइव कलर प्रीव्यू',
      vis_title: 'दीवार के रंग और रेलिंग डिज़ाइन टेस्ट करें',
      vis_sub: 'अलग-अलग पेंट शेड्स और रेलिंग स्टाइल पर क्लिक करके उनका लाइव लुक देखें।',
      vis_wall_lbl: '1. दीवार का पेंट शेड चुनें',
      vis_rail_lbl: '2. बालकनी / सीढ़ी रेलिंग फिनिश',
      est_badge: 'तुरंत बजट कैलकुलेटर',
      est_title: 'कुछ ही सेकंड में अपने काम का अनुमानित खर्च जानें',
      est_sub: 'सेवा का प्रकार, क्षेत्रफल (sq.ft) और क्वालिटी चुनें और तुरंत अनुमानित बजट देखें।',
      est_step1: '1. सेवा चुनें',
      est_step2: '2. अनुमानित क्षेत्रफल / लंबाई',
      est_step3: '3. क्वालिटी और मटेरियल पैकेज',
      tier_std: 'स्टैंडर्ड',
      tier_std_d: 'बजट और टिकाऊ फिनिश',
      tier_prm: 'प्रीमियम (लोकप्रिय)',
      tier_prm_d: 'ब्रांडेड मटेरियल + वारंटी',
      tier_lux: 'लग्ज़री डिज़ाइनर',
      tier_lux_d: 'कस्टम आर्किटेक्चरल फिनिश',
      est_res_lbl: 'अनुमानित प्रोजेक्ट बजट',
      est_inc_1: '• साइट पर फ्री नाप-जोख',
      est_inc_2: '• ब्रांडेड मटेरियल + कुशल लेबर',
      est_inc_3: '• विज़िट के बाद पक्का कोटेशन',
      est_wa_btn: 'यह एस्टीमेट WhatsApp पर भेजें',
      est_note: '*अंतिम रेट साइट की नाप और चुने गए मटेरियल पर निर्भर करेगा।',
      cmb_badge: 'कॉम्बो पैकेज ऑफर',
      cmb_sub: 'एक साथ 2 या अधिक सेवाएं चुनने पर लेबर और सुपरविज़न में विशेष छूट पाएं।',
      cmb_unlocked: 'आपका कॉम्बो लाभ',
      cmb_btn: 'WhatsApp पर कॉम्बो ऑफर बुक करें',
      prc_badge: 'आसान और पारदर्शी',
      prc_title: 'HomeCraft कैसे काम करता है',
      faq_badge: 'अक्सर पूछे जाने वाले सवाल',
      faq_title: 'ग्राहकों के सामान्य प्रश्न (FAQ)',
      cnt_badge: 'संपर्क करें',
      cnt_title: 'आज ही फ्री साइट विज़िट बुक करें',
      cnt_sub: '24×7 ऑनलाइन बुक करें या गोविंदगढ़, रीवा और आसपास के शहरों में होम विज़िट के लिए कॉल/WhatsApp करें।',
      cnt_addr_lbl: 'सेवा क्षेत्र और आधिकारिक ईमेल',
      cnt_phone_lbl: 'कॉल / WhatsApp हेल्पलाइन',
      cnt_wa_btn: 'सीधे WhatsApp पर बात करें',
      form_heading: 'फ्री कोटेशन और साइट विज़िट फॉर्म',
      form_sub: 'नीचे अपनी जानकारी भरें, तुरंत जवाब के लिए आपका संदेश सीधे WhatsApp पर खुल जाएगा।',
      form_name: 'आपका पूरा नाम *',
      form_phone: 'मोबाइल / WhatsApp नंबर *',
      form_srv: 'आवश्यक सेवा चुनें *',
      form_loc: 'साइट का पता / शहर / गाँव *',
      form_notes: 'काम का विवरण (क्षेत्रफल, कमरे आदि)',
      form_submit: 'WhatsApp पर जानकारी भेजें →',
      ftr_links_hdr: 'नेविगेशन',
      ftr_units_hdr: 'वेंचर पोर्टल्स',
      ftr_reach_hdr: 'सपोर्ट संपर्क',
      ftr_help: 'सहायता और सपोर्ट'
    }
  };

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));
  var currentLang = 'en';
  var currentFilter = 'all';
  var currentBAId = 'living';
  var currentBAPct = 85;
  var visWall = 'Royal Soft Ivory';
  var visRail = 'SS 304 Steel';
  var openFaqIdx = -1;
  var estState = { service: 'interiors', area: 450, tier: 'premium' };
  var firestoreLocked = false;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* Auto-fixes bare domains and blocks protocol-relative // */
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s || s.indexOf('//') === 0) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#].*)?$/i.test(s)) return 'https://' + s;
    return '#';
  }

  function getWaNum() {
    var raw = String((cms.contact && cms.contact.whatsapp) || '917804872610').replace(/\D/g, '');
    if (raw === '919630115035' || raw === '9630115035') raw = '917804872610';
    if (raw.length === 10) raw = '91' + raw;
    return raw || '917804872610';
  }

  function getDisplayPhone() {
    var p = String((cms.contact && cms.contact.phoneDisplay) || '+91 78048 72610').trim();
    if (/9630115035/.test(p.replace(/\D/g, ''))) return '+91 78048 72610';
    return p || '+91 78048 72610';
  }

  function getCleanTel() {
    return getDisplayPhone().replace(/[^\d+]/g, '');
  }

  function getEmail() {
    var em = String((cms.contact && cms.contact.email) || 'empiresaks@gmail.com').trim();
    if (!em || /^contact@aksempire\.com$/i.test(em)) return 'empiresaks@gmail.com';
    return em;
  }

  function getParentHubUrl() {
    var u = (cms.contact && cms.contact.domainUrl) ? String(cms.contact.domainUrl).trim() : '';
    if (!u || /^https?:\/\/(www\.)?aksempire\.com\/?$/i.test(u)) {
      return 'https://aksempires.github.io/Aks/';
    }
    return safeUrl(u);
  }

  function hasFirebase() {
    var cfg = window.HOMECRAFT_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }

  function mergeCms(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_CMS));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) {
          base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        } else if (base[k] && typeof base[k] === 'object') {
          base[k] = Object.assign({}, base[k], inc[k]);
          if (k === 'contact') {
            var mergedSocials = Object.assign({}, DEFAULT_CMS.contact.socials);
            var incSoc = (inc.contact && inc.contact.socials) || {};
            Object.keys(incSoc).forEach(function (sk) {
              if (String(incSoc[sk] || '').trim()) mergedSocials[sk] = String(incSoc[sk]).trim();
            });
            base.contact.socials = mergedSocials;
            if (!String(base.contact.whatsapp || '').trim() || /9630115035/.test(String(base.contact.whatsapp))) {
              base.contact.whatsapp = DEFAULT_CMS.contact.whatsapp;
            }
          }
        } else {
          base[k] = inc[k];
        }
      }
    });
    return base;
  }

  function showToast(msg) {
    var t = document.getElementById('toastBanner');
    if (!t) return;
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._tm);
    t._tm = setTimeout(function () { t.classList.add('hidden'); }, 3000);
  }

  function openWhatsApp(msg) {
    window.open('https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  }

  window.__hcLogoErr = function (img) {
    if (img && img.parentElement) img.parentElement.innerHTML = HOMECRAFT_SVG;
  };

  function renderLogoHtml() {
    var logo = (cms.brand && cms.brand.logo || '').trim();
    if (logo) {
      return '<img src="' + esc(safeUrl(logo)) + '" alt="HomeCraft Logo" class="w-full h-full object-contain" onerror="window.__hcLogoErr(this)" />';
    }
    return HOMECRAFT_SVG;
  }

  function ventureIconSvg(key) {
    var k = String(key || '').toLowerCase();
    if (k.indexOf('safar') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0v5h2v-2h10v2h2v-5m-14 0h14M7.5 16h.01M16.5 16h.01"/></svg>';
    }
    if (k.indexOf('room') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7v11m0-4h18m0 4V11a3 3 0 00-3-3H7a4 4 0 00-4 4"/></svg>';
    }
    if (k.indexOf('kreon') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';
    }
    if (k.indexOf('artham') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-2 0-3 1-3 2s1 2 3 2 3 1 3 2-1 2-3 2m0-10v2m0 8v2m8-6a8 8 0 11-16 0 8 8 0 0116 0z"/></svg>';
    }
    if (k.indexOf('solvia') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"/></svg>';
    }
    return '<svg class="h-3.5 w-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/></svg>';
  }

  function socialSvg(key) {
    if (key === 'instagram') {
      return '<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
    }
    if (key === 'facebook') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>';
    }
    if (key === 'youtube') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>';
    }
    if (key === 'telegram') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21.9 3.6L2.4 11.1c-1.3.5-1.3 1.3-.2 1.6l5 1.6 11.6-7.3c.5-.3 1-.1.6.2L10 15.7l-.4 5.2c.6 0 .8-.3 1.1-.6l2.6-2.5 5.4 4c1 .6 1.7.3 2-.9l3.5-16.5c.4-1.5-.6-2.1-1.6-1.7z"/></svg>';
    }
    return '<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  }

  function parseUnitCard(u) {
    var title = String(u.name || u.brand || '').trim();
    var sub = String(u.subtitle || u.division || '').trim();
    if (!title && sub) { title = sub; sub = 'AKS EMPIRE Venture'; }
    return {
      title: title ? title.toUpperCase() : 'AKS EMPIRE',
      subtitle: sub || 'AKS EMPIRE Venture',
      icon: u.icon || title,
      link: safeUrl(u.link)
    };
  }

  function renderEmpireSocialBar() {
    var c = cms.contact || {};
    var socials = (c.socials && typeof c.socials === 'object') ? c.socials : {};
    var headingEl = document.getElementById('footerSocialHeading');
    var barEl = document.getElementById('footerEmpireSocials');
    var logoImg = document.getElementById('footerEmpireLogoImg');
    var logoLink = document.getElementById('footerEmpireLogoLink');

    if (headingEl) headingEl.textContent = c.socialTitle || 'CONNECT WITH AKS EMPIRE';
    if (logoImg && c.empireLogoUrl) logoImg.src = safeUrl(c.empireLogoUrl);
    if (logoLink) logoLink.href = getParentHubUrl();
    if (!barEl) return;

    var socialMeta = [
      { key: 'instagram', label: 'AKS EMPIRE Instagram' },
      { key: 'facebook', label: 'AKS EMPIRE Facebook' },
      { key: 'youtube', label: 'AKS EMPIRE YouTube' },
      { key: 'telegram', label: 'AKS EMPIRE Telegram' },
      { key: 'x', label: 'AKS EMPIRE X' }
    ];

    var links = [];
    socialMeta.forEach(function (sm) {
      var val = String(socials[sm.key] || DEFAULT_CMS.contact.socials[sm.key] || '').trim();
      if (val) links.push({ key: sm.key, label: sm.label, url: safeUrl(val) });
    });

    barEl.innerHTML = links.map(function (it) {
      return '<a href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(it.label) + '" title="' + esc(it.label) + '" class="empire-social-circle">'
        + socialSvg(it.key) + '</a>';
    }).join('');
  }

  /* =========================================================================
     24x7 HYBRID IST STATUS (Single Unified Updater — No Fighting Observers!)
     ========================================================================= */
  function getISTNow() {
    var now = new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      return { day: map.weekday, hour: parseInt(map.hour, 10) % 24 };
    } catch (e) {
      var ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return { day: days[ist.getDay()], hour: ist.getHours() };
    }
  }

  function updateBusinessStatus() {
    var b = cms.brand || {};
    var openH = Number(b.openHour != null ? b.openHour : 10);
    var closeH = Number(b.closeHour != null ? b.closeHour : 18);
    var t = getISTNow();
    var isVisitOpen = (t.day !== 'Sun' && t.hour >= openH && t.hour < closeH);
    var pill = document.getElementById('businessStatusPill');
    var dot = document.getElementById('businessStatusDot');
    var txt = document.getElementById('businessStatusText');
    if (!pill || !dot || !txt) return;

    if (isVisitOpen) {
      pill.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-300/80 text-emerald-900 text-xs sm:text-sm font-bold shadow-2xs';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse';
      txt.textContent = currentLang === 'hi'
        ? '24×7 ऑनलाइन बुकिंग • साइट विज़िट व कॉल चालू (10 AM – 6 PM)'
        : '24×7 Online Booking • Site Visits & Calls Open (10 AM – 6 PM)';
    } else {
      pill.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-light border border-teal/35 text-navy text-xs sm:text-sm font-bold shadow-2xs';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-teal animate-pulse';
      txt.textContent = currentLang === 'hi'
        ? '24×7 ऑनलाइन पूछताछ • साइट विज़िट व कॉल: 10 AM – 6 PM (सोम–शनि)'
        : '24×7 Online Enquiry • Site Visits & Calls: 10 AM – 6 PM (Mon–Sat)';
    }
  }

  /* =========================================================================
     DYNAMIC RENDERERS
     ========================================================================= */
  function renderFaqs() {
    var isHi = currentLang === 'hi';
    document.getElementById('faqAccordion').innerHTML = (cms.faqs || []).map(function (fq, idx) {
      var open = openFaqIdx === idx;
      return '<div class="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">'
        + '<button type="button" data-faq-idx="' + idx + '" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base text-navy cursor-pointer">'
        + '<span>' + esc(isHi && fq.qHi ? fq.qHi : fq.qEn) + '</span>'
        + '<span class="text-teal font-extrabold text-lg">' + (open ? '−' : '+') + '</span></button>'
        + (open ? '<div class="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">' + esc(isHi && fq.aHi ? fq.aHi : fq.aEn) + '</div>' : '')
        + '</div>';
    }).join('');
  }

  function renderBrandAndLayout() {
    var b = cms.brand || {};
    var c = cms.contact || {};
    var isHi = currentLang === 'hi';
    var tel = getCleanTel();
    var dispPhone = getDisplayPhone();
    var email = getEmail();
    var hubUrl = getParentHubUrl();
    var domTxt = c.domainText || 'aksempire.com';
    var fullBrand = (b.namePart1 || 'Home') + (b.namePart2 || 'Craft');

    document.getElementById('topParentUnit').textContent = b.parentUnit || 'AKS LIFESTYLE & SERVICES';
    document.getElementById('topParentVenture').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('topCallLink').href = 'tel:' + tel;
    document.getElementById('topPhoneText').textContent = dispPhone;

    var logoHtml = renderLogoHtml();
    document.getElementById('headerLogoSlot').innerHTML = logoHtml;
    document.getElementById('showcaseLogoSlot').innerHTML = logoHtml;
    var fLogo = document.getElementById('footerLogoSlot');
    if (fLogo) fLogo.innerHTML = logoHtml;

    document.getElementById('headerBrand1').textContent = b.namePart1 || 'Home';
    document.getElementById('headerBrand2').textContent = b.namePart2 || 'Craft';
    document.getElementById('headerSubtitle').textContent = b.subtitle || 'INTERIORS • TILES • RAILINGS • PAINTING';
    document.getElementById('showcaseBrand1').textContent = b.namePart1 || 'Home';
    document.getElementById('showcaseBrand2').textContent = b.namePart2 || 'Craft';
    document.getElementById('showcaseSubtitle').textContent = b.subtitle || 'INTERIORS • TILES • RAILINGS • PAINTING';
    document.getElementById('showcaseLocText').textContent = 'Service Area: ' + (c.location || 'Govindgarh, Rewa & Nearby Cities (M.P.)');

    /* Dynamic Menu */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktopNav').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(safeUrl(m.href)) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="hover:text-navy transition">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('mobileNavLinks').innerHTML = visMenu.map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      var ext = /^https?:\/\//i.test(safeUrl(m.href)) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="mob-nav-link block py-2 px-3 rounded-xl font-semibold text-slate-700 hover:bg-ivory">' + esc(lbl) + '</a>';
    }).join('');
    document.getElementById('footerQuickLinks').innerHTML = visMenu.slice(0, 6).map(function (m) {
      var lbl = isHi && m.labelHi ? m.labelHi : m.label;
      return '<li><a href="' + esc(safeUrl(m.href)) + '" class="hover:text-gold transition">' + esc(lbl) + '</a></li>';
    }).join('');

    /* Hero */
    document.getElementById('heroParentUnit').textContent = b.parentUnit || 'AKS LIFESTYLE & SERVICES';
    document.getElementById('heroBadge').textContent = isHi && b.heroBadgeHi ? b.heroBadgeHi : (b.heroBadgeEn || 'Complete Home Solutions • Govindgarh & Rewa');
    document.getElementById('heroTitle').textContent = isHi && b.heroTitleHi ? b.heroTitleHi : (b.heroTitleEn || 'Complete Home Interiors, Tiles, Railings & Painting');
    document.getElementById('heroDesc').textContent = isHi && b.heroDescHi ? b.heroDescHi : (b.heroDescEn || '');
    document.getElementById('heroCardLoc').textContent = 'Govindgarh, Rewa & Nearby';
    document.getElementById('heroCardCallLink').href = 'tel:' + tel;
    document.getElementById('heroCardCallLink').textContent = dispPhone;

    document.getElementById('heroUspList').innerHTML = (b.usps || []).map(function (u) {
      return '<li class="flex items-start gap-3">'
        + '<span class="w-6 h-6 rounded-full bg-teal-light text-teal font-bold flex items-center justify-center shrink-0 mt-0.5">✓</span>'
        + '<div><span class="font-bold text-navy">' + esc(isHi && u.titleHi ? u.titleHi : u.titleEn) + '</span> '
        + '<span class="text-slate-600">' + esc(isHi && u.descHi ? u.descHi : u.descEn) + '</span></div></li>';
    }).join('');

    /* Steps */
    document.getElementById('stepsGrid').innerHTML = (cms.steps || []).map(function (st, idx) {
      var isLast = idx === (cms.steps || []).length - 1;
      var badgeCls = isLast ? 'bg-teal text-white' : 'bg-navy text-gold';
      return '<div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-2xs">'
        + '<div class="w-11 h-11 rounded-2xl ' + badgeCls + ' font-display font-extrabold text-lg flex items-center justify-center mb-4">' + esc(st.num || ('0' + (idx + 1))) + '</div>'
        + '<h3 class="font-display font-bold text-lg text-navy">' + esc(isHi && st.titleHi ? st.titleHi : st.titleEn) + '</h3>'
        + '<p class="mt-2 text-sm text-slate-600">' + esc(isHi && st.descHi ? st.descHi : st.descEn) + '</p></div>';
    }).join('');

    renderFaqs();

    /* Contact & Footer */
    document.getElementById('cntLocationText').textContent = c.location || 'Govindgarh, Rewa & Nearby Cities (M.P.)';
    document.getElementById('cntUnitSub').textContent = (b.parentUnit || 'AKS LIFESTYLE & SERVICES') + ' • ' + (b.parentVenture || 'An AKS EMPIRE Venture');
    var cntEmail = document.getElementById('cntEmailLink');
    if (cntEmail) { cntEmail.href = 'mailto:' + email; cntEmail.textContent = email; }
    document.getElementById('cntMapLink').href = hubUrl;
    document.getElementById('cntMapLink').textContent = domTxt + ' ↗';
    document.getElementById('cntPhoneLink').href = 'tel:' + tel;
    document.getElementById('cntPhoneLink').textContent = dispPhone;
    var hNote = isHi && c.hoursNoteHi ? c.hoursNoteHi : (c.hoursNoteEn || '24×7 Online • Site Visits & Calls: 10:00 AM – 6:00 PM (Mon–Sat)');
    if (/Mon\s*[–-]\s*Sun/i.test(hNote)) hNote = '24×7 Online • Site Visits & Calls: 10:00 AM – 6:00 PM (Mon–Sat)';
    document.getElementById('cntHoursText').textContent = hNote;

    document.getElementById('footerBrandName').textContent = fullBrand.toUpperCase();
    document.getElementById('footerUnitSub').textContent = b.parentUnit || 'AKS LIFESTYLE & SERVICES';
    document.getElementById('footerParentLine').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('footerAbout').textContent = isHi && c.footerAboutHi ? c.footerAboutHi : (c.footerAboutEn || '');
    document.getElementById('footerLoc').textContent = c.location || 'Govindgarh, Rewa & Nearby Cities (M.P.)';
    document.getElementById('footerPhoneLink').href = 'tel:' + tel;
    document.getElementById('footerCallLine').textContent = (isHi ? 'पूछताछ और बुकिंग: ' : 'Enquiry & Booking: ') + dispPhone;
    var fEmail = document.getElementById('footerEmailLink');
    if (fEmail) { fEmail.href = 'mailto:' + email; fEmail.textContent = email; }
    document.getElementById('footerDomainLink').href = hubUrl;
    document.getElementById('footerDomainLink').textContent = domTxt;
    document.getElementById('footerCopyright').textContent = c.footerCopyright || ('© ' + new Date().getFullYear() + ' HomeCraft — AKS LIFESTYLE & SERVICES | An AKS EMPIRE Venture');
    document.getElementById('footerBottomLink').href = hubUrl;
    document.getElementById('footerLocBottom').textContent = 'Govindgarh, Rewa & Nearby Cities | ' + domTxt;

    /* Clean 2-Column Venture Portals Cards */
    var units = (cms.units && cms.units.length) ? cms.units : DEFAULT_CMS.units;
    var hasEmpireHub = units.some(function (u) { return /aks\s*empire/i.test(String(u.name || u.brand || u.division || '')); });
    var displayUnits = hasEmpireHub ? units : [DEFAULT_CMS.units[0]].concat(units);

    document.getElementById('footerUnitsList').innerHTML = displayUnits.map(function (u) {
      var card = parseUnitCard(u);
      return '<a href="' + esc(card.link) + '" target="_blank" rel="noopener noreferrer" class="venture-portal-card">'
        + '<div class="venture-card-top">'
        + ventureIconSvg(card.icon)
        + '<span class="font-display text-xs font-extrabold text-white tracking-wide truncate">' + esc(card.title) + '</span>'
        + '</div>'
        + '<div class="venture-card-bottom">'
        + '<span class="text-[11px] font-medium text-slate-300 truncate">' + esc(card.subtitle) + '</span>'
        + '<span class="venture-card-arrow" aria-hidden="true">→</span>'
        + '</div>'
        + '</a>';
    }).join('');

    renderEmpireSocialBar();
  }

  function renderServices() {
    var isHi = currentLang === 'hi';
    var cats = [
      { id: 'all', label: isHi ? 'सभी सेवाएं' : 'All Services' },
      { id: 'interiors', label: isHi ? 'होम इंटीरियर' : 'Home Interiors' },
      { id: 'tiles', label: isHi ? 'टाइल्स और ग्रेनाइट' : 'Tiles & Granite' },
      { id: 'railings', label: isHi ? 'रेलिंग और ग्रिल' : 'Railings & Grills' },
      { id: 'painting', label: isHi ? 'पेंटिंग और पुट्टी' : 'Painting & Putty' }
    ];

    document.getElementById('filterBar').innerHTML = cats.map(function (ct) {
      var act = currentFilter === ct.id;
      return '<button type="button" data-filter="' + ct.id + '" class="px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer '
        + (act ? 'bg-navy text-white shadow-xs' : 'bg-white text-slate-700 border border-slate-200 hover:border-navy')
        + '">' + esc(ct.label) + '</button>';
    }).join('');

    var list = cms.services || [];
    var filtered = currentFilter === 'all' ? list : list.filter(function (s) { return s.category === currentFilter; });
    var btnTxt = isHi ? 'WhatsApp पर पूछें' : 'Enquire on WhatsApp';

    document.getElementById('servicesGrid').innerHTML = filtered.map(function (srv) {
      var tag = isHi && srv.tagHi ? srv.tagHi : srv.tagEn;
      var title = isHi && srv.titleHi ? srv.titleHi : srv.titleEn;
      var desc = isHi && srv.descHi ? srv.descHi : srv.descEn;
      var rate = isHi && srv.rateHi ? srv.rateHi : srv.rateEn;
      var mediaHtml = srv.image
        ? '<div class="mb-4 h-36 w-full rounded-2xl overflow-hidden border border-slate-200 bg-ivory"><img src="' + esc(safeUrl(srv.image)) + '" alt="' + esc(title) + '" class="w-full h-full object-cover" loading="lazy" /></div>'
        : '<div class="w-12 h-12 rounded-2xl bg-ivory border border-slate-200 flex items-center justify-center text-2xl">' + esc(srv.icon || '🏠') + '</div>';

      return '<div class="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-gold shadow-2xs hover:shadow-md transition flex flex-col justify-between">'
        + '<div>'
        + (srv.image ? mediaHtml + '<div class="mb-2"><span class="px-3 py-1 rounded-full bg-teal-light text-teal font-bold text-xs">' + esc(tag) + '</span></div>' : '<div class="flex items-center justify-between gap-2 mb-4">' + mediaHtml + '<span class="px-3 py-1 rounded-full bg-teal-light text-teal font-bold text-xs">' + esc(tag) + '</span></div>')
        + '<h3 class="font-display font-extrabold text-lg sm:text-xl text-navy">' + esc(title) + '</h3>'
        + '<p class="mt-2 text-sm text-slate-600 leading-relaxed">' + esc(desc) + '</p></div>'
        + '<div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">'
        + '<span class="text-xs font-extrabold text-terracotta">' + esc(rate) + '</span>'
        + '<button type="button" data-enq-srv="' + esc(srv.titleEn) + '" class="px-3.5 py-2 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-xs transition cursor-pointer">' + esc(btnTxt) + ' →</button>'
        + '</div></div>';
    }).join('');
  }

  /* =========================================================================
     BEFORE / AFTER SLIDER & PAINT VISUALIZER
     ========================================================================= */
  function setBASliderPercent(pct) {
    currentBAPct = Math.max(5, Math.min(95, pct));
    var bl = document.getElementById('baBeforeLayer');
    var hd = document.getElementById('baHandle');
    if (bl && hd) {
      bl.style.clipPath = 'inset(0 ' + (100 - currentBAPct) + '% 0 0)';
      hd.style.left = currentBAPct + '%';
    }
  }

  function renderBeforeAfter() {
    var scenes = cms.beforeAfter || [];
    if (!scenes.length) return;
    if (!scenes.some(function (s) { return s.id === currentBAId; })) currentBAId = scenes[0].id;
    var isHi = currentLang === 'hi';

    document.getElementById('baSceneTabs').innerHTML = scenes.map(function (sc) {
      var act = sc.id === currentBAId;
      return '<button type="button" data-ba-id="' + esc(sc.id) + '" class="px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer '
        + (act ? 'bg-navy text-white' : 'bg-white text-slate-700 border border-slate-200 hover:border-navy')
        + '">' + esc(isHi && sc.tabHi ? sc.tabHi : sc.tabEn) + '</button>';
    }).join('');

    var cur = scenes.find(function (s) { return s.id === currentBAId; }) || scenes[0];
    var bLbl = STATIC_I18N[currentLang].ba_lbl_before;
    var aLbl = STATIC_I18N[currentLang].ba_lbl_after;

    document.getElementById('baBeforeLayer').innerHTML =
      '<div class="relative w-full h-full bg-stone-700">'
      + '<img src="' + esc(safeUrl(cur.beforeImg)) + '" onerror="this.src=\'https://placehold.co/1200x700/57534E/F5F5F4?text=Before+Site\'" alt="Before Renovation" class="w-full h-full object-cover grayscale contrast-110 brightness-90" />'
      + '<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"></div>'
      + '<span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/90 text-white text-[11px] sm:text-xs font-extrabold tracking-wider uppercase shadow-md whitespace-nowrap">' + esc(bLbl) + '</span>'
      + '<div class="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-semibold">' + esc(isHi && cur.beforeCapHi ? cur.beforeCapHi : cur.beforeCapEn) + '</div></div>';

    document.getElementById('baAfterLayer').innerHTML =
      '<div class="relative w-full h-full bg-navy">'
      + '<img src="' + esc(safeUrl(cur.afterImg)) + '" onerror="this.src=\'https://placehold.co/1200x700/10273D/D49A3A?text=After+HomeCraft\'" alt="After HomeCraft" class="w-full h-full object-cover" />'
      + '<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25"></div>'
      + '<span class="absolute top-4 right-4 px-3 py-1 rounded-full bg-teal text-white text-[11px] sm:text-xs font-extrabold tracking-wider uppercase shadow-md whitespace-nowrap">' + esc(aLbl) + '</span>'
      + '<div class="absolute bottom-4 left-4 right-4 text-right text-white text-xs sm:text-sm font-semibold">' + esc(isHi && cur.afterCapHi ? cur.afterCapHi : cur.afterCapEn) + '</div></div>';

    setBASliderPercent(currentBAPct);
  }

  function renderPaintSwatches() {
    var sw = cms.paintSwatches || [];
    if (!sw.length) return;
    document.getElementById('paintSwatchesWrap').innerHTML = sw.map(function (s, idx) {
      return '<button type="button" data-wall-hex="' + esc(s.hex) + '" data-wall-name="' + esc(s.name) + '" class="w-9 h-9 rounded-full border-2 ' + (idx === 0 ? 'border-navy' : 'border-slate-300') + ' shadow-xs cursor-pointer" style="background:' + esc(s.hex) + ';" title="' + esc(s.name) + '"></button>';
    }).join('');
    visWall = sw[0].name;
    document.getElementById('roomPreviewBox').style.backgroundColor = sw[0].hex;
    document.getElementById('selectedWallName').textContent = 'Selected: ' + visWall;
    document.getElementById('previewBadgeText').textContent = visWall + ' + ' + visRail;
  }

  /* =========================================================================
     ESTIMATOR & COMBO BUILDER
     ========================================================================= */
  function updateEstimatorUI() {
    var ratesObj = cms.estimatorRates || {};
    var cfg = ratesObj[estState.service] || { unit: 'sq.ft', standardMin: 240, standardMax: 290, premiumMin: 320, premiumMax: 380, luxuryMin: 480, luxuryMax: 620 };
    var area = parseInt(document.getElementById('areaRange').value, 10) || 450;
    estState.area = area;
    document.getElementById('areaValDisplay').textContent = area.toLocaleString('en-IN');

    var minR = Number(cfg[estState.tier + 'Min']) || 100;
    var maxR = Number(cfg[estState.tier + 'Max']) || 150;
    var minTot = area * minR;
    var maxTot = area * maxR;
    var unit = cfg.unit || (estState.service === 'railings' ? 'r.ft' : 'sq.ft');
    document.getElementById('areaUnitDisplay').textContent = unit;

    document.getElementById('estPriceRange').textContent = '₹' + minTot.toLocaleString('en-IN') + ' – ₹' + maxTot.toLocaleString('en-IN');
    document.getElementById('estBreakdownText').textContent = currentLang === 'hi'
      ? (area.toLocaleString('en-IN') + ' ' + unit + ' (' + estState.tier.toUpperCase() + ' पैकेज) के लिए ब्रांडेड मटेरियल और लेबर सहित अनुमानित खर्च।')
      : ('Includes branded material & skilled installation for ' + area.toLocaleString('en-IN') + ' ' + unit + ' (' + estState.tier.toUpperCase() + ' Tier).');
  }

  function renderComboItems() {
    var cmb = cms.combo || { discount2: 8, discount3: 12, discount4: 15, items: [] };
    var isHi = currentLang === 'hi';
    document.getElementById('comboSectionTitle').textContent = isHi
      ? ('कॉम्बो पैकेज बनाएं और ' + (cmb.discount4 || 15) + '% तक बचत करें')
      : ('Build Your Home Combo Package (Save up to ' + (cmb.discount4 || 15) + '%)');

    document.getElementById('comboItemsGrid').innerHTML = (cmb.items || []).map(function (it) {
      var chk = it.defaultChecked ? ' checked' : '';
      return '<label class="combo-card flex items-start gap-3.5 p-5 rounded-3xl border-2 cursor-pointer transition ' + (it.defaultChecked ? 'bg-white/10 border-gold' : 'bg-white/5 border-white/15 hover:border-white/40') + '">'
        + '<input type="checkbox" value="' + esc(it.value) + '"' + chk + ' class="combo-chk mt-1 w-5 h-5 accent-gold rounded" />'
        + '<div><div class="font-display font-bold text-base text-white">' + esc(it.icon || '🏠') + ' ' + esc(isHi && it.titleHi ? it.titleHi : it.titleEn) + '</div>'
        + '<div class="text-xs text-slate-300 mt-1">' + esc(it.sub) + '</div></div></label>';
    }).join('');
    updateComboResult();
  }

  function updateComboResult() {
    var cmb = cms.combo || { discount2: 8, discount3: 12, discount4: 15 };
    var d2 = Number(cmb.discount2) || 8;
    var d3 = Number(cmb.discount3) || 12;
    var d4 = Number(cmb.discount4) || 15;
    var checked = document.querySelectorAll('.combo-chk:checked');
    var count = checked.length;

    document.querySelectorAll('.combo-card').forEach(function (card) {
      var inp = card.querySelector('input');
      card.className = inp.checked
        ? 'combo-card flex items-start gap-3.5 p-5 rounded-3xl bg-white/10 border-2 border-gold cursor-pointer transition'
        : 'combo-card flex items-start gap-3.5 p-5 rounded-3xl bg-white/5 border-2 border-white/15 hover:border-white/40 cursor-pointer transition';
    });

    var badge = document.getElementById('comboDiscountBadge');
    var title = document.getElementById('comboTitleResult');
    var desc = document.getElementById('comboDescResult');
    if (count <= 1) {
      badge.textContent = 'Select 2+ for Discount';
      title.textContent = count + ' Service Selected';
      desc.textContent = 'Select at least 2 services to unlock ' + d2 + '% to ' + d4 + '% turnkey bundle savings.';
    } else if (count === 2) {
      badge.textContent = d2 + '% Combo Discount';
      title.textContent = '2 Services Bundle Unlocked';
      desc.textContent = 'Includes free site measurement + ' + d2 + '% discount on total labour & supervision charges.';
    } else if (count === 3) {
      badge.textContent = d3 + '% Combo Discount';
      title.textContent = '3 Services Super Bundle';
      desc.textContent = 'Includes priority scheduling + ' + d3 + '% savings on combined execution charges.';
    } else {
      badge.textContent = d4 + '% Turnkey VIP Discount';
      title.textContent = 'All ' + count + ' Services Complete Home Pack';
      desc.textContent = 'Maximum ' + d4 + '% discount + dedicated site supervisor + complimentary deep post-work cleanup.';
    }
  }

  /* =========================================================================
     DRAGGABLE "ASK AKSA" AI ASSISTANT (HomeCraft Assistant)
     ========================================================================= */
  function appendAiMsg(htmlText, isUser) {
    var box = document.getElementById('askAksaMessages');
    if (!box) return;
    var div = document.createElement('div');
    div.className = isUser ? 'ai-msg-user' : 'ai-msg-bot';
    if (isUser) div.textContent = htmlText;
    else div.innerHTML = htmlText;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function buildAiReply(query) {
    var q = String(query || '').toLowerCase();
    var hi = currentLang === 'hi';
    var waUrl = 'https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent('Hello HomeCraft (AKS Lifestyle & Services)! I asked Aksa and need help with: ' + query);

    if (q.indexOf('interior') !== -1 || q.indexOf('kitchen') !== -1 || q.indexOf('ceiling') !== -1 || q.indexOf('wardrobe') !== -1 || q.indexOf('इंटीरियर') !== -1) {
      return (hi
        ? 'हम गोविंदगढ़, रीवा और आसपास के शहरों में <strong>मॉड्यूलर किचन (₹1,150/sq.ft से), स्लाइडिंग वार्डरोब और POP/जिप्सम फॉल सीलिंग (₹85/sq.ft से)</strong> बनाते हैं।'
        : 'We craft <strong>Modular Kitchens (from ₹1,150/sq.ft), Sliding Wardrobes &amp; POP/Gypsum False Ceilings (from ₹85/sq.ft)</strong> across Govindgarh, Rewa &amp; nearby cities.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-jump="#estimator" class="ai-chip-btn">' + (hi ? 'बजट कैलकुलेटर खोलें' : 'Cost Estimator') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">Free Site Visit →</a></div>';
    }
    if (q.indexOf('tile') !== -1 || q.indexOf('granite') !== -1 || q.indexOf('floor') !== -1 || q.indexOf('टाइल्स') !== -1) {
      return (hi
        ? 'हम <strong>विट्रिफाइड फ्लोर/वॉल टाइल्स और ग्रेनाइट मोल्डिंग</strong> (मटेरियल + लेबर या सिर्फ लेबर) दोनों विकल्पों में करते हैं।'
        : 'We handle <strong>Vitrified Floor &amp; Wall Tiles, Bathroom Anti-Skid &amp; Granite Molding</strong> (Material + Labour or Labour-only).')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-srv="tiles" class="ai-chip-btn">' + (hi ? 'टाइल्स सेवाएं देखें' : 'View Tile Services') + '</button>'
        + '<button type="button" data-ai-jump="#estimator" class="ai-chip-btn">' + (hi ? 'खर्च निकालें' : 'Estimate Cost') + '</button></div>';
    }
    if (q.indexOf('rail') !== -1 || q.indexOf('glass') !== -1 || q.indexOf('gate') !== -1 || q.indexOf('steel') !== -1 || q.indexOf('रेलिंग') !== -1) {
      return (hi
        ? '<strong>जिंदल SS 304 स्टील व टफन्ड ग्लास रेलिंग (₹450/r.ft से)</strong> और CNC मेन गेट/ग्रिल फिटिंग पर जंग-रोधी गारंटी के साथ काम होता है।'
        : '<strong>Jindal SS 304 &amp; Toughened Glass Railings (from ₹450/r.ft)</strong> and CNC Main Gates/Grills with rust-free guarantee.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-jump="#visualizer" class="ai-chip-btn">' + (hi ? 'लाइव प्रीव्यू देखें' : 'Test Railing Finish') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">Get Quote →</a></div>';
    }
    if (q.indexOf('paint') !== -1 || q.indexOf('putty') !== -1 || q.indexOf('color') !== -1 || q.indexOf('पेंट') !== -1) {
      return (hi
        ? '<strong>2-कोट पुट्टी + रॉयल इमल्शन (₹18/sq.ft से)</strong> और एक्सटीरियर वेदरप्रूफ पेंटिंग के शेड्स आप हमारे लाइव कलर विज़ुअलाइज़र पर टेस्ट कर सकते हैं!'
        : '<strong>2-Coat Putty + Royal Emulsion (from ₹18/sq.ft)</strong> &amp; Exterior Weatherproof Painting. Preview shades live right here!')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-jump="#visualizer" class="ai-chip-btn">' + (hi ? 'पेंट शेड्स टेस्ट करें' : 'Paint Visualizer') + '</button>'
        + '<button type="button" data-ai-jump="#estimator" class="ai-chip-btn">' + (hi ? 'पेंट बजट निकालें' : 'Paint Cost Calc') + '</button></div>';
    }
    if (q.indexOf('combo') !== -1 || q.indexOf('discount') !== -1 || q.indexOf('offer') !== -1 || q.indexOf('cost') !== -1 || q.indexOf('estimate') !== -1 || q.indexOf('कॉम्बो') !== -1 || q.indexOf('खर्च') !== -1) {
      return (hi
        ? '2 से अधिक सेवाएं साथ बुक करने पर <strong>8% से 15% तक कॉम्बो छूट</strong> और फ्री साइट नाप-जोख मिलती है!'
        : 'Bundle 2+ services (Interiors, Tiles, Railings, Painting) and unlock <strong>8% to 15% turnkey combo discounts</strong>!')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-jump="#combo" class="ai-chip-btn">' + (hi ? 'कॉम्बो पैकेज बनाएं →' : 'Build Combo Deal →') + '</button>'
        + '<button type="button" data-ai-jump="#estimator" class="ai-chip-btn">' + (hi ? 'बजट कैलकुलेटर' : 'Cost Estimator') + '</button></div>';
    }
    if (q.indexOf('area') !== -1 || q.indexOf('where') !== -1 || q.indexOf('contact') !== -1 || q.indexOf('call') !== -1 || q.indexOf('whatsapp') !== -1 || q.indexOf('visit') !== -1 || q.indexOf('संपर्क') !== -1) {
      return (hi
        ? 'HomeCraft की सेवाएं <strong>गोविंदगढ़, रीवा और आसपास के शहरों</strong> (सतना, सीधी, मैहर, मुकुंदपुर, बेला, गुढ़) में उपलब्ध हैं।<br>'
        : 'HomeCraft serves <strong>Govindgarh, Rewa &amp; nearby cities</strong> (Satna, Sidhi, Maihar, Mukundpur, Bela, Gurh) with free site visits.<br>')
        + '📞 WhatsApp/Call: <strong>' + esc(getDisplayPhone()) + '</strong> (Visits: 10 AM – 6 PM Mon–Sat)<br>'
        + '✉️ Email: <strong>' + esc(getEmail()) + '</strong>'
        + '<div class="mt-2"><a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">1-Tap WhatsApp →</a></div>';
    }
    return (hi
      ? 'मैं <strong>इंटीरियर, टाइल्स, स्टील/ग्लास रेलिंग, पेंटिंग बजट</strong> या <strong>फ्री साइट विज़िट</strong> में आपकी मदद कर सकती हूँ:'
      : 'I can help you with <strong>Interiors, Tiles, Railings, Painting estimates</strong>, <strong>Combo Deals</strong>, or booking a <strong>Free Site Visit</strong>:')
      + '<div class="mt-2 flex flex-wrap gap-1.5">'
      + '<button type="button" data-ai-jump="#estimator" class="ai-chip-btn">' + (hi ? 'खर्च कैलकुलेटर' : 'Cost Estimator') + '</button>'
      + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">1-Tap WhatsApp →</a></div>';
  }

  function renderAssistant() {
    var a = cms.assistant || {};
    var fab = document.getElementById('askAksaFab');
    var panel = document.getElementById('askAksaPanel');
    if (!fab || !panel) return;

    if (a.enabled === false) {
      fab.style.display = 'none';
      panel.classList.remove('open');
      return;
    }
    fab.style.display = 'inline-flex';

    var name = a.name || 'Ask Aksa';
    document.getElementById('askAksaFabName').textContent = name;
    document.getElementById('askAksaTitle').textContent = name;
    document.getElementById('askAksaSub').textContent = a.subtitle || 'AKS EMPIRE • HomeCraft Assistant';

    var box = document.getElementById('askAksaMessages');
    var greet = currentLang === 'hi'
      ? (a.greetingHi || DEFAULT_CMS.assistant.greetingHi)
      : (a.greetingEn || DEFAULT_CMS.assistant.greetingEn);
    box.innerHTML = '<div class="ai-msg-bot">' + esc(greet) + '</div>';

    var inpEl = document.getElementById('askAksaInput');
    if (inpEl) {
      inpEl.placeholder = currentLang === 'hi'
        ? 'इंटीरियर, टाइल्स, रेलिंग या पेंटिंग के बारे में पूछें...'
        : 'Ask about Interiors, Tiles, Railings, Painting...';
    }

    var chips = currentLang === 'hi'
      ? [
          { label: 'खर्च कैलकुलेटर', q: 'Cost Estimate' },
          { label: 'कॉम्बो ऑफर (15% तक)', q: 'Combo Discount' },
          { label: 'फ्री साइट विज़िट', q: 'Site Visit' },
          { label: '1-टैप WhatsApp', wa: true }
        ]
      : [
          { label: 'Cost Estimator', q: 'Cost Estimate' },
          { label: 'Combo Deals (15%)', q: 'Combo Discount' },
          { label: 'Free Site Visit', q: 'Site Visit' },
          { label: '1-Tap WhatsApp', wa: true }
        ];

    var waDirect = 'https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent('Hello HomeCraft (AKS Lifestyle & Services)! I want to book a free site visit in Govindgarh / Rewa.');
    document.getElementById('askAksaChips').innerHTML = chips.map(function (ch) {
      if (ch.wa) {
        return '<a href="' + esc(waDirect) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn" style="border-color:rgba(34,197,94,0.55);background:rgba(34,197,94,0.18);color:#86efac;">' + esc(ch.label) + '</a>';
      }
      return '<button type="button" class="ai-chip-btn" data-ai-prompt="' + esc(ch.q) + '">' + esc(ch.label) + '</button>';
    }).join('');
  }

  function initDraggableAssistant() {
    var fab = document.getElementById('askAksaFab');
    var panel = document.getElementById('askAksaPanel');
    var closeBtn = document.getElementById('askAksaClose');
    var input = document.getElementById('askAksaInput');
    var sendBtn = document.getElementById('askAksaSend');
    if (!fab || !panel) return;

    var dragging = false, moved = false, activePointerId = null;
    var startX = 0, startY = 0, origLeft = 0, origTop = 0;

    function clampFabToViewport() {
      if (fab.style.left === '' || fab.style.top === '') return;
      var maxX = Math.max(8, window.innerWidth - fab.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - fab.offsetHeight - 8);
      var curX = parseFloat(fab.style.left) || 8;
      var curY = parseFloat(fab.style.top) || 8;
      fab.style.left = Math.max(8, Math.min(maxX, curX)) + 'px';
      fab.style.top = Math.max(8, Math.min(maxY, curY)) + 'px';
    }

    function beginDrag(cx, cy) {
      var rect = fab.getBoundingClientRect();
      dragging = true;
      moved = false;
      startX = cx;
      startY = cy;
      origLeft = rect.left;
      origTop = rect.top;
    }

    function moveDrag(cx, cy) {
      if (!dragging) return;
      var dx = cx - startX;
      var dy = cy - startY;
      if (!moved && Math.sqrt(dx * dx + dy * dy) > 6) {
        moved = true;
        fab.classList.add('is-dragging');
        fab.style.right = 'auto';
        fab.style.bottom = 'auto';
      }
      if (!moved) return;
      var maxX = Math.max(8, window.innerWidth - fab.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - fab.offsetHeight - 8);
      fab.style.left = Math.max(8, Math.min(maxX, origLeft + dx)) + 'px';
      fab.style.top = Math.max(8, Math.min(maxY, origTop + dy)) + 'px';
    }

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      activePointerId = null;
      fab.classList.remove('is-dragging');
      if (!moved) panel.classList.toggle('open');
    }

    if (window.PointerEvent) {
      fab.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        activePointerId = e.pointerId;
        try { fab.setPointerCapture(e.pointerId); } catch (err) {}
        beginDrag(e.clientX, e.clientY);
      });
      fab.addEventListener('pointermove', function (e) {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        moveDrag(e.clientX, e.clientY);
      });
      fab.addEventListener('pointerup', function (e) {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
        endDrag();
      });
      fab.addEventListener('pointercancel', function () {
        dragging = false;
        activePointerId = null;
        fab.classList.remove('is-dragging');
      });
    } else {
      var lastTouchTs = 0;
      fab.addEventListener('touchstart', function (e) {
        lastTouchTs = Date.now();
        if (e.touches && e.touches[0]) beginDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchmove', function (e) {
        if (dragging && e.touches && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchend', function () {
        lastTouchTs = Date.now();
        endDrag();
      });
      fab.addEventListener('mousedown', function (e) {
        if (Date.now() - lastTouchTs < 600) return;
        beginDrag(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', function (e) { moveDrag(e.clientX, e.clientY); });
      window.addEventListener('mouseup', function () {
        if (Date.now() - lastTouchTs < 600) return;
        endDrag();
      });
    }

    window.addEventListener('resize', clampFabToViewport);

    fab.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        panel.classList.toggle('open');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) {
        panel.classList.remove('open');
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', function () { panel.classList.remove('open'); });

    function submitAiText(text) {
      var clean = String(text || '').trim();
      if (!clean) return;
      appendAiMsg(clean, true);
      setTimeout(function () { appendAiMsg(buildAiReply(clean), false); }, 180);
    }

    if (sendBtn && input) {
      sendBtn.addEventListener('click', function () {
        var v = input.value;
        input.value = '';
        submitAiText(v);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var v = input.value;
          input.value = '';
          submitAiText(v);
        }
      });
    }

    document.getElementById('askAksaChips').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ai-prompt]');
      if (!btn) return;
      submitAiText(btn.dataset.aiPrompt);
    });

    document.getElementById('askAksaMessages').addEventListener('click', function (e) {
      var srvBtn = e.target.closest('[data-ai-srv]');
      if (srvBtn) {
        panel.classList.remove('open');
        currentFilter = srvBtn.dataset.aiSrv;
        renderServices();
        var sSec = document.getElementById('services');
        if (sSec) sSec.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      var jmp = e.target.closest('[data-ai-jump]');
      if (jmp) {
        panel.classList.remove('open');
        var target = document.querySelector(jmp.dataset.aiJump);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.getElementById('langLabel').textContent = currentLang === 'en' ? 'हिंदी' : 'English';
    var dict = STATIC_I18N[currentLang] || STATIC_I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    renderBrandAndLayout();
    renderServices();
    renderBeforeAfter();
    renderPaintSwatches();
    updateEstimatorUI();
    renderComboItems();
    updateBusinessStatus();
    renderAssistant();
  }

  /* =========================================================================
     CMS LOADER — JSON Fallback + Firestore Priority Lock
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    applyLanguage();

    if (typeof fetch === 'function') {
      fetch('homecraft-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || firestoreLocked) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            cms = mergeCms(j);
            applyLanguage();
          }
        }).catch(function () {});
    }

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.HOMECRAFT_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('homecraft').get().then(function (doc) {
          if (doc.exists && doc.data()) {
            firestoreLocked = true;
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            applyLanguage();
          }
        }).catch(function () {});
      } catch (e) {}
    }
  }

  /* =========================================================================
     EVENT BINDINGS
     ========================================================================= */
  function bindEvents() {
    var mobDrawer = document.getElementById('mobileMenuDrawer');
    document.getElementById('mobileMenuBtn').addEventListener('click', function () { mobDrawer.classList.toggle('hidden'); });
    mobDrawer.addEventListener('click', function (e) { if (e.target.closest('.mob-nav-link')) mobDrawer.classList.add('hidden'); });

    document.getElementById('langToggleBtn').addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      applyLanguage();
    });

    function openGeneralWa() {
      openWhatsApp('Hello HomeCraft (AKS Lifestyle & Services), I would like to enquire about home services (Interiors / Tiles / Railings / Painting) in Govindgarh / Rewa.');
    }
    document.getElementById('heroWaBtn').addEventListener('click', openGeneralWa);
    document.getElementById('cntWaBtn').addEventListener('click', openGeneralWa);
    document.getElementById('footerWaBtn').addEventListener('click', openGeneralWa);

    document.getElementById('shareBrandBtn').addEventListener('click', function () {
      var c = cms.contact || {};
      var txt = 'HomeCraft (AKS Lifestyle & Services) — Complete Home Interiors, Tiles, Railings & Painting in ' + (c.location || 'Govindgarh, Rewa & Nearby Cities') + '. Call/WhatsApp: ' + getDisplayPhone();
      if (navigator.share) { navigator.share({ title: 'HomeCraft | AKS Lifestyle & Services', text: txt, url: window.location.href }).catch(function () {}); return; }
      var copyPayload = txt + ' ' + window.location.href;
      var copiedMsg = currentLang === 'hi' ? 'HomeCraft की जानकारी कॉपी हो गई है!' : 'HomeCraft details copied to clipboard!';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyPayload).then(function () { showToast(copiedMsg); }).catch(function () {});
        return;
      }
      var ta = document.createElement('textarea');
      ta.value = copyPayload;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(copiedMsg); } catch (e) {}
      document.body.removeChild(ta);
    });

    document.querySelectorAll('[data-hero-pillar]').forEach(function (a) {
      a.addEventListener('click', function () { currentFilter = a.dataset.heroPillar; renderServices(); });
    });

    document.getElementById('filterBar').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]');
      if (btn) { currentFilter = btn.dataset.filter; renderServices(); }
    });
    document.getElementById('servicesGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-enq-srv]');
      if (btn) openWhatsApp('Hello HomeCraft, I am interested in "' + btn.dataset.enqSrv + '". Please share details and schedule a free site visit.');
    });

    document.getElementById('baSceneTabs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ba-id]');
      if (b) { currentBAId = b.dataset.baId; renderBeforeAfter(); }
    });
    document.getElementById('btnBaShowBefore').addEventListener('click', function () { setBASliderPercent(92); });
    document.getElementById('btnBaShowAfter').addEventListener('click', function () { setBASliderPercent(8); });

    var baBox = document.getElementById('baContainer');
    var dragging = false;
    function moveBA(clientX) {
      var rect = baBox.getBoundingClientRect();
      if (rect.width > 0) setBASliderPercent(((clientX - rect.left) / rect.width) * 100);
    }
    baBox.addEventListener('mousedown', function (e) { dragging = true; moveBA(e.clientX); });
    window.addEventListener('mouseup', function () { dragging = false; });
    window.addEventListener('mousemove', function (e) { if (dragging) moveBA(e.clientX); });
    baBox.addEventListener('touchstart', function (e) { dragging = true; moveBA(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend', function () { dragging = false; });
    window.addEventListener('touchmove', function (e) { if (dragging) moveBA(e.touches[0].clientX); }, { passive: true });

    document.getElementById('paintSwatchesWrap').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-wall-hex]');
      if (!btn) return;
      document.querySelectorAll('#paintSwatchesWrap button').forEach(function (b) { b.classList.remove('border-navy'); b.classList.add('border-slate-300'); });
      btn.classList.remove('border-slate-300'); btn.classList.add('border-navy');
      visWall = btn.dataset.wallName;
      document.getElementById('roomPreviewBox').style.backgroundColor = btn.dataset.wallHex;
      document.getElementById('selectedWallName').textContent = 'Selected: ' + visWall;
      document.getElementById('previewBadgeText').textContent = visWall + ' + ' + visRail;
    });

    document.getElementById('railVisBtns').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-rail-btn]');
      if (!btn) return;
      var style = btn.dataset.railBtn;
      document.querySelectorAll('.rail-vis-btn').forEach(function (b) {
        b.className = b.dataset.railBtn === style
          ? 'rail-vis-btn py-2 px-2.5 rounded-xl border-2 border-navy bg-navy text-white text-xs font-bold cursor-pointer'
          : 'rail-vis-btn py-2 px-2.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 text-xs font-bold cursor-pointer';
      });
      var g = document.getElementById('previewRailingGraphic');
      if (style === 'ss304') {
        visRail = 'SS 304 Steel';
        g.className = 'h-12 w-full border-t-4 border-slate-400 flex justify-around items-stretch bg-gradient-to-b from-slate-200/40 to-transparent';
        g.innerHTML = '<div class="w-1.5 bg-slate-400"></div><div class="w-1.5 bg-slate-400"></div><div class="w-1.5 bg-slate-400"></div><div class="w-1.5 bg-slate-400"></div><div class="w-1.5 bg-slate-400"></div>';
      } else if (style === 'glass') {
        visRail = 'Toughened Glass';
        g.className = 'h-12 w-full border-t-4 border-amber-700 flex justify-around items-stretch bg-teal-300/25 backdrop-blur-xs';
        g.innerHTML = '<div class="w-2 bg-amber-800"></div><div class="w-2 bg-amber-800"></div><div class="w-2 bg-amber-800"></div>';
      } else {
        visRail = 'Matte Black MS';
        g.className = 'h-12 w-full border-t-4 border-zinc-900 flex justify-around items-stretch bg-transparent';
        g.innerHTML = '<div class="w-1.5 bg-zinc-900"></div><div class="w-1.5 bg-zinc-900"></div><div class="w-1.5 bg-zinc-900"></div><div class="w-1.5 bg-zinc-900"></div><div class="w-1.5 bg-zinc-900"></div><div class="w-1.5 bg-zinc-900"></div>';
      }
      document.getElementById('previewBadgeText').textContent = visWall + ' + ' + visRail;
    });

    document.getElementById('estServiceBtns').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-est-srv]');
      if (!btn) return;
      estState.service = btn.dataset.estSrv;
      document.querySelectorAll('.est-srv-btn').forEach(function (b) {
        b.className = b.dataset.estSrv === estState.service
          ? 'est-srv-btn p-3 rounded-2xl border-2 border-navy bg-navy text-white font-bold text-xs sm:text-sm text-center transition cursor-pointer'
          : 'est-srv-btn p-3 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs sm:text-sm text-center hover:border-navy transition cursor-pointer';
      });
      var sl = document.getElementById('areaRange');
      if (estState.service === 'railings') {
        sl.min = 20; sl.max = 500; sl.step = 5; sl.value = 80;
        document.getElementById('areaMinLbl').textContent = '20';
        document.getElementById('areaMidLbl').textContent = '250';
        document.getElementById('areaMaxLbl').textContent = '500';
      } else {
        sl.min = 100; sl.max = 3000; sl.step = 25; sl.value = 450;
        document.getElementById('areaMinLbl').textContent = '100';
        document.getElementById('areaMidLbl').textContent = '1,500';
        document.getElementById('areaMaxLbl').textContent = '3,000';
      }
      updateEstimatorUI();
    });

    document.getElementById('areaRange').addEventListener('input', updateEstimatorUI);
    document.getElementById('estTierBtns').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-est-tier]');
      if (!btn) return;
      estState.tier = btn.dataset.estTier;
      document.querySelectorAll('.est-tier-btn').forEach(function (b) {
        b.className = b.dataset.estTier === estState.tier
          ? 'est-tier-btn p-3.5 rounded-2xl border-2 border-gold bg-gold-light/60 text-left transition cursor-pointer'
          : 'est-tier-btn p-3.5 rounded-2xl border-2 border-slate-200 bg-white text-left transition cursor-pointer';
      });
      updateEstimatorUI();
    });

    document.getElementById('sendEstimateWaBtn').addEventListener('click', function () {
      var pr = document.getElementById('estPriceRange').textContent.trim();
      var u = document.getElementById('areaUnitDisplay').textContent.trim();
      var msg = [
        'Hello HomeCraft! I calculated an estimate on your website:',
        '• Service: ' + estState.service.toUpperCase(),
        '• Area/Length: ' + estState.area + ' ' + u,
        '• Package: ' + estState.tier.toUpperCase(),
        '• Estimated Budget: ' + pr,
        'Please arrange a free site visit.'
      ].join('\n');
      openWhatsApp(msg);
    });

    document.getElementById('comboItemsGrid').addEventListener('change', updateComboResult);
    document.getElementById('claimComboWaBtn').addEventListener('click', function () {
      var sel = Array.from(document.querySelectorAll('.combo-chk:checked')).map(function (el) { return el.value; });
      var offer = document.getElementById('comboDiscountBadge').textContent;
      var msg = [
        'Hello HomeCraft! I want to claim the Combo Offer (' + offer + ') for:',
        '• Services: ' + (sel.length ? sel.join(', ') : 'General Home Services'),
        'Please share a combined quotation and schedule a site visit.'
      ].join('\n');
      openWhatsApp(msg);
    });

    /* Fixed: Only re-render FAQs instead of whole page */
    document.getElementById('faqAccordion').addEventListener('click', function (e) {
      var b = e.target.closest('[data-faq-idx]');
      if (!b) return;
      var idx = Number(b.dataset.faqIdx);
      openFaqIdx = openFaqIdx === idx ? -1 : idx;
      renderFaqs();
    });

    document.getElementById('quoteForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var ph = document.getElementById('custPhone').value.trim();
      if (ph.replace(/\D/g, '').length < 10) {
        showToast(currentLang === 'hi' ? 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.');
        return;
      }
      var msg = [
        'Hello HomeCraft (AKS Lifestyle & Services),',
        'New Site Visit & Quote Request:',
        '• Name: ' + document.getElementById('custName').value.trim(),
        '• Phone: ' + ph,
        '• Service: ' + document.getElementById('custService').value,
        '• Location: ' + document.getElementById('custLocation').value.trim(),
        '• Details: ' + (document.getElementById('custNotes').value.trim() || 'N/A')
      ].join('\n');
      openWhatsApp(msg);
    });
  }

  function init() {
    bindEvents();
    initDraggableAssistant();
    loadCmsData();
    setInterval(updateBusinessStatus, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
