const jsWarning = document.getElementById("js-warning");
if (jsWarning) jsWarning.style.display = "none";

const baseTranslations = {
    panning: {
        English: "First step is panning.\n\nPanning is all about preparing frozen breadsticks for slow defrosting called retarding.\n\n1. Take out frozen breadsticks from the freezer (-18°C).\n2. Remove the breadsticks from the pack.\n3. Put 10 frozen breadsticks into a bread pan with a Silpat liner.\n4. Do not put more than 10 breads on a single tray.",
        Hindi: "पहला स्टेप पैनिंग है।\n\nपैनिंग का मतलब जमे हुए ब्रेडस्टिक्स को धीरे-धीरे डिफ्रॉस्ट (रिटार्डिंग) करने के लिए तैयार करना है।\n\n1. फ्रीजर (-18°C) से जमे हुए ब्रेडस्टिक्स बाहर निकालें।\n2. पैकेट से ब्रेडस्टिक्स निकालें।\n3. सिलपैट (Silpat) लाइनर लगे ब्रेड पैन में 10 जमे हुए ब्रेडस्टिक्स रखें।\n4. एक ट्रे में 10 से ज्यादा ब्रेड न रखें।",
        Marathi: "पहिली स्टेप पॅनिंग आहे.\n\nपॅनिंग म्हणजे गोठवलेल्या ब्रेडस्टिक्स हळूहळू डीफ्रॉस्ट (रिटार्डिंग) करण्यासाठी तयार करणे.\n\n1. फ्रीजरमधून (-18°C) गोठवलेल्या ब्रेडस्टिक्स बाहेर काढा.\n2. पॅकेटमधून ब्रेडस्टिक्स काढा.\n3. सिलपॅट (Silpat) लायनर असलेल्या ब्रेड पॅनमध्ये 10 गोठवलेल्या ब्रेडस्टिक्स ठेवा.\n4. एका ट्रेमध्ये 10 पेक्षा जास्त ब्रेड ठेवू नका.",
        Bangla: "প্রথম ধাপ হলো প্যানিং।\n\nপ্যানিং মানে হলো জমে থাকা ব্রেডস্টিকগুলোকে ধীরে ধীরে ডিফ্রস্ট (রিটার্ডিং) করার জন্য প্রস্তুত করা।\n\n১. ফ্রিজার (-18°C) থেকে জমে থাকা ব্রেডস্টিক বের করুন।\n২. প্যাকেট থেকে ব্রেডস্টিকগুলো বের করুন।\n৩. সিলপ্যাট (Silpat) লাইনার দেওয়া ব্রেড প্যানে ১০টি জমে থাকা ব্রেডস্টিক রাখুন।\n৪. একটি ট্রেতে ১০টির বেশি ব্রেড রাখবেন না।",
        Kannada: "ಮೊದಲ ಹಂತ ಪ್ಯಾನಿಂಗ್.\n\nಪ್ಯಾನಿಂಗ್ ಎಂದರೆ ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ನಿಧಾನವಾಗಿ ಡಿಫ್ರಾಸ್ಟ್ (ರಿಟಾರ್ಡಿಂಗ್) ಮಾಡಲು ಸಿದ್ಧಪಡಿಸುವುದು.\n\n1. ಫ್ರೀಜರ್‌ನಿಂದ (-18°C) ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ.\n2. ಪ್ಯಾಕೆಟ್‌ನಿಂದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ತೆಗೆಯಿರಿ.\n3. ಸಿಲ್‌ಪ್ಯಾಟ್ (Silpat) ಲೈನರ್ ಇರುವ ಬ್ರೆಡ್ ಪ್ಯಾನ್‌ನಲ್ಲಿ 10 ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಇಡಿ.\n4. ಒಂದು ಟ್ರೇಯಲ್ಲಿ 10 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ರೆಡ್ ಇಡಬೇಡಿ."
    },
    cutting: {
        English: "Cutting.\n\nTake out the frozen breadsticks from the freezer, arrange 5 breadsticks on a Silpat liner on a bun tray, keep the breadstick on a chopping board for cutting, cut the breadsticks into two equal halves using a knife, now cut both halves into two equal sizes, arrange the pieces in the bun tray again 3 pieces in a row with a proper gap and repeat the process for all 5 breadsticks and put the breads in the bread retarder for thawing (8 to 12 hours), put MRD sticker (Name date time) so it is clear when it was kept for thawing and how much time has passed so over-thawing does not happen.",
        Hindi: "कटिंग।\n\nफ्रीजर से जमे हुए ब्रेडस्टिक्स बाहर निकालें, बन ट्रे पर सिलपैट लाइनर पर 5 ब्रेडस्टिक्स रखें, काटने के लिए ब्रेडस्टिक को चॉपिंग बोर्ड पर रखें, चाकू से ब्रेडस्टिक्स को दो बराबर हिस्सों में काटें, अब दोनों हिस्सों को फिर दो बराबर साइज में काटें, टुकड़ों को बन ट्रे में उचित गैप के साथ एक लाइन में 3 पीस करके रखें, सभी 5 ब्रेडस्टिक्स के लिए यही प्रक्रिया दोहराएं और ब्रेड को थॉइंग (8 से 12 घंटे) के लिए ब्रेड रिटार्डर में रखें, MRD स्टिकर (नाम, तारीख, समय) लगाएं ताकि पता चल सके कब थॉइंग के लिए रखा है और कितना समय हो गया है ताकि ओवर-थॉइंग न हो।",
        Marathi: "कटिंग.\n\nफ्रीजरमधून गोठवलेल्या ब्रेडस्टिक्स बाहेर काढा, बन ट्रेवरील सिलपॅट लाइनरवर 5 ब्रेडस्टिक्स ठेवा, कापण्यासाठी ब्रेडस्टिक चॉपिंग बोर्डवर ठेवा, सुरीने ब्रेडस्टिक्स दोन समान भागांत कापा, दोन्ही भाग पुन्हा दोन समान आकारांत कापा, योग्य अंतराने एका रांगेत 3 तुकडे याप्रमाणे बन ट्रेमध्ये पुन्हा ठेवा, सर्व 5 ब्रेडस्टिक्ससाठी हीच प्रक्रिया करा आणि ब्रेड थॉइंगसाठी (8 ते 12 तास) रिटार्डरमध्ये ठेवा, MRD स्टिकर (नाव, तारीख, वेळ) लावा जेणेकरून ओव्हर-थॉइंग होणार नाही.",
        Bangla: "কাটিং।\n\nফ্রিজার থেকে জমে থাকা ব্রেডস্টিক বের করুন, বান ট্রের সিলপ্যাট লাইনারে ৫টি ব্রেডস্টিক সাজান, কাটার জন্য চপিং বোর্ডে রাখুন, ছুরি দিয়ে সমান দুই ভাগে কাটুন, এরপর দুটি অংশকে আবার সমান দুই ভাগে কাটুন, সঠিক গ্যাপ রেখে এক সারিতে ৩টি করে টুকরো বান ট্রেতে সাজান, সব ৫টি ব্রেডস্টিকের জন্য একই কাজ করুন এবং ৮ থেকে ১২ ঘণ্টা থয়িংয়ের জন্য রিটার্ডারে রাখুন, MRD স্টিকার (নাম, তারিখ, সময়) লাগান যাতে ওভার-থয়িং না হয়।",
        Kannada: "ಕಟಿಂಗ್.\n\nಫ್ರೀಜರ್‌ನಿಂದ ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ, ಬನ್ ಟ್ರೇಯ ಸಿಲ್‌ಪ್ಯಾಟ್ ಲೈನರ್ ಮೇಲೆ 5 ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಜೋಡಿಸಿ, ಕತ್ತರಿಸಲು ಚಾಪಿಂಗ್ ಬೋರ್ಡ್ ಮೇಲೆ ಇಡಿ, ಚಾಕುವಿನಿಂದ ಎರಡು ಸಮ ಭಾಗಗಳಾಗಿ ಕತ್ತರಿಸಿ, ಅವುಗಳನ್ನು ಮತ್ತೆ ಎರಡು ಸಮ ಭಾಗಗಳಾಗಿ ಕತ್ತರಿಸಿ, ಸರಿಯಾದ ಅಂತರದೊಂದಿಗೆ ಸಾಲಿನಲ್ಲಿ 3 ತುಂಡುಗಳಂತೆ ಬನ್ ಟ್ರೇಯಲ್ಲಿ ಜೋಡಿಸಿ, ಎಲ್ಲಾ 5 ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳಿಗೆ ಪುನರಾವರ್ತಿಸಿ ಮತ್ತು 8 ರಿಂದ 12 ಗಂಟೆ ಥಾಯಿಂಗ್‌ಗಾಗಿ ರಿಟಾರ್ಡರ್‌ನಲ್ಲಿ ಇಡಿ, MRD ಸ್ಟಿಕ್ಕರ್ (ಹೆಸರು, ದಿನಾಂಕ, ಸಮಯ) ಅಂಟಿಸಿ."
    },
    retarding_12: {
        English: "Retarding is an important step.\n\nRetarding is defrosting bread at the correct temperature for the correct amount of time.\n\n1. Keep the breads in the chiller for a minimum of 8 hours and a maximum of 12 hours.\n2. Put MRD sticker (Name date time) so it is clear when it was kept for thawing and how much time has passed so over-thawing does not happen.\n\nWhy is it important?\nIt slowly and gently wakes up the yeast and brings it back to life.\n\nMinimum 8 hours - Maximum 12 hours retarding.",
        Hindi: "रिटार्डिंग एक महत्वपूर्ण स्टेप है।\n\nरिटार्डिंग का मतलब सही तापमान पर और सही समय के लिए ब्रेड को डिफ्रॉस्ट करना है।\n\n1. ब्रेड को चिलर में कम से कम 8 घंटे और ज्यादा से ज्यादा 12 घंटे तक रखें।\n2. MRD स्टिकर (नाम, तारीख, समय) लगाएं ताकि पता चल सके कब थॉइंग के लिए रखा है और कितना समय हो गया है ताकि ओवर-थॉइंग न हो।\n\nयह क्यों जरूरी है?\nयह धीरे-धीरे यीस्ट को जगाता है और सक्रिय करता है।",
        Marathi: "रिटार्डिंग ही एक महत्त्वाची स्टेप आहे.\n\n1. ब्रेड चिलरमध्ये किमान 8 तास आणि जास्तीत जास्त 12 तास ठेवा.\n2. MRD स्टिकर (नाव, तारीख, वेळ) लावा जेणेकरून थॉइंगसाठी कधी ठेवले आणि किती वेळ झाला हे समजेल आणि ओव्हर-थॉइंग होणार नाही.",
        Bangla: "রিটার্ডিং একটি গুরুত্বপূর্ণ ধাপ।\n\n১. ব্রেড চিলারে কমপক্ষে ৮ ঘণ্টা এবং সর্বোচ্চ ১২ ঘণ্টা রাখুন।\n২. MRD স্টিকার (নাম, তারিখ, সময়) লাগান যাতে ওভার-থয়িং না হয়।",
        Kannada: "ರಿಟಾರ್ಡಿಂಗ್ ಒಂದು ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.\n\n1. ಬ್ರೆಡ್ ಅನ್ನು ಚಿಲ್ಲರ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ 8 ಗಂಟೆ ಮತ್ತು ಗರಿಷ್ಠ 12 ಗಂಟೆ ಇಡಿ.\n2. MRD ಸ್ಟಿಕ್ಕರ್ (ಹೆಸರು, ದಿನಾಂಕ, ಸಮಯ) ಅಂಟಿಸಿ ಇದರಿಂದ ಓವರ್-ಥಾಯಿಂಗ್ ಆಗುವುದಿಲ್ಲ."
    },
    retarding_4: {
        English: "Retarding is an important step.\n\nRetarding is defrosting bread at the correct temperature for the correct amount of time.\n\n1. Keep the breads in the chiller for a minimum of 8 hours and a maximum of 12 hours.\n\nWhy is it important?\nIt slowly and gently wakes up the yeast and brings it back to life.",
        Hindi: "रिटार्डिंग एक महत्वपूर्ण स्टेप है।\n\n1. ब्रेड को चिलर में कम से कम 8 घंटे और ज्यादा से ज्यादा 12 घंटे तक रखें।\n\nयह क्यों जरूरी है?\nयह धीरे-धीरे यीस्ट को जगाता है और सक्रिय करता है।",
        Marathi: "रिटार्डिंग ही एक महत्त्वाची स्टेप आहे.\n\n1. ब्रेड चिलरमध्ये किमान 8 तास आणि जास्तीत जास्त 12 तास ठेवा.",
        Bangla: "রিটার্ডিং একটি গুরুত্বপূর্ণ ধাপ।\n\n১. ব্রেড চিলারে কমপক্ষে ৮ ঘণ্টা এবং সর্বোচ্চ ১২ ঘণ্টা রাখুন।",
        Kannada: "ರಿಟಾರ್ಡಿಂಗ್ ಒಂದು ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.\n\n1. ಬ್ರೆಡ್ ಅನ್ನು ಚಿಲ್ಲರ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ 8 ಗಂಟೆ ಮತ್ತು ಗರಿಷ್ಠ 12 ಗಂಟೆ ಇಡಿ."
    },
    preheating: {
        English: "Preheating is all about making your equipment ready for proofing and baking.\n\nPrepare the proofer:\n1. Press the \"Proofer\" button.\n2. Temperature range: 100°F (37.8°C) to 105°F (40.6°C).\n3. Humidity range: 80% to 85%.\n\nPrepare your oven:\n1. Set oven temperature up to 350°F (176.7°C).",
        Hindi: "प्रीहीटिंग का मतलब प्रूफिंग और बेकिंग के लिए उपकरण तैयार करना है।\n\n1. प्रूफर तापमान: 100°F से 105°F।\n2. ह्यूमिडिटी: 80% से 85%।\n3. ओवन तापमान: 350°F (176.7°C)।",
        Marathi: "प्रीहीटिंग म्हणजे प्रूफिंग आणि बेकिंगसाठी उपकरणे तयार करणे.\n\n1. प्रूफर: 100°F ते 105°F.\n2. ह्युमिडिटी: 80% ते 85%.\n3. ओव्हन: 350°F.",
        Bangla: "প্রিহিটিং মানে প্রুফিং ও বেকিংয়ের জন্য যন্ত্র প্রস্তুত করা।\n\n১. প্রুফার: 100°F–105°F.\n২. হিউমিডিটি: 80%–85%.\n৩. ওভেন: 350°F.",
        Kannada: "ಪ್ರಿಹೀಟಿಂಗ್ ಎಂದರೆ ಪ್ರೂಫಿಂಗ್ ಮತ್ತು ಬೇಕಿಂಗ್‌ಗಾಗಿ ಉಪಕರಣ ಸಿದ್ಧಪಡಿಸುವುದು.\n\n1. ಪ್ರೂಫರ್: 100°F–105°F.\n2. ಹ್ಯುಮಿಡಿಟಿ: 80%–85%.\n3. ಓವನ್: 350°F."
    },
    spraying: {
        English: "Spraying.\n\nBefore spraying, prepare the bread in forms and avoid over-handling.\n\nSpraying is applying a fine mist of water on top of your bread to keep it moist.\n\nPrecautions:\n1. Do not overspray.\n2. Overspraying can affect texture, colour, and cause blisters.",
        Hindi: "स्प्रेइंग।\n\nब्रेड को नमी देने के लिए हल्का मिस्ट (फुहारा) छिड़कें।\n\nसावधानियां:\n1. ज्यादा पानी न छिड़कें।\n2. ज्यादा स्प्रे करने से छाले (blisters) पड़ सकते हैं।",
        Marathi: "स्प्रेइंग.\n\nब्रेड ओलसर ठेवण्यासाठी पाण्याचा हलका फवारा मारा. जास्त पाणी फवारू नका.",
        Bangla: "স্প্রেয়িং।\n\nব্রেড আর্দ্র রাখতে হালকা পানির কুয়াশা স্প্রে করুন। অতিরিক্ত স্প্রে করবেন না।",
        Kannada: "ಸ್ಪ್ರೇಯಿಂಗ್.\n\nತೇವಾಂಶಕ್ಕಾಗಿ ತೆಳುವಾದ ಸ್ಪ್ರೇ ಮಾಡಿ. ಹೆಚ್ಚು ನೀರು ಸ್ಪ್ರೇ ಮಾಡಬೇಡಿ."
    },
    seasoning: {
        English: "Seasoning is the next step after spraying.\n\n1. Parmesan Oregano bread - Parmesan Oregano Seasoning.\n2. Roasted Garlic bread - Roasted Garlic Seasoning.\n3. Multigrain Honey Oat bread - Honey Oat Mix.\n4. White Italian bread - No seasoning required.\n5. Multigrain bread - No seasoning required.",
        Hindi: "स्प्रेइंग के बाद सीजनिंग।\n\n1. Parmesan Oregano - Parmesan Oregano Seasoning.\n2. Roasted Garlic - Roasted Garlic Seasoning.\n3. Multigrain Honey Oat - Honey Oat Mix.\n4. White Italian व Multigrain - कोई सीजनिंग नहीं।",
        Marathi: "स्प्रेइंगनंतर सिझनिंग.\n\nयोग्य ब्रेडसाठी योग्य सिझनिंग वापरा. White Italian आणि Multigrain ला सिझनिंग लागत नाही.",
        Bangla: "স্প্রেয়িংয়ের পর সিজনিং।\n\nসঠিক ব্রেডে সঠিক সিজনিং দিন। White Italian ও Multigrain-এ সিজনিং নেই।",
        Kannada: "ಸ್ಪ್ರೇಯಿಂಗ್ ನಂತರ ಸೀಸನಿಂಗ್.\n\nಸರಿಯಾದ ಬ್ರೆಡ್‌ಗೆ ಸೀಸನಿಂಗ್ ಬಳಸಿ. White Italian ಮತ್ತು Multigrain ಗೆ ಅಗತ್ಯವಿಲ್ಲ."
    },
    scoring: {
        English: "Scoring is making slight diagonal cuts on the top of each breadstick.\n\n1. Use only an approved scoring knife.\n2. Make four diagonal slashes on each breadstick.\n3. Each slash: 38 mm long and 3 mm deep.\n4. Keep a 3-finger gap between slashes.",
        Hindi: "स्कोरिंग में हर ब्रेडस्टिक पर तिरछे कट लगाए जाते हैं।\n\n1. स्वीकृत स्कोरिंग चाकू का उपयोग करें।\n2. 4 तिरछे कट (38 mm लंबा, 3 mm गहरा)।\n3. 3 उंगलियों की दूरी रखें।",
        Marathi: "स्कोरिंग म्हणजे 4 तिरके कट (38 mm लांब, 3 mm खोल), 3 बोटांचे अंतर.",
        Bangla: "স্কোরিং: ৪টি তির্যক কাট (৩৮ মিমি লম্বা, ৩ মিমি গভীর), ৩ আঙুলের ফাঁক।",
        Kannada: "ಸ್ಕೋರಿಂಗ್: 4 ಓರೆಯಾದ ಕಟ್‌ಗಳು (38 mm ಉದ್ದ, 3 mm ಆಳ), 3 ಬೆರಳುಗಳ ಅಂತರ."
    },
    floortime: {
        English: "Floor Time is the most critical step.\n\n1. Keep bread until temperature reaches 10°C to 13°C.\n2. Never exceed 13°C.\n3. Prevents temperature shock to yeast.",
        Hindi: "फ्लोर टाइम सबसे जरूरी स्टेप है।\n\n1. तापमान 10°C से 13°C के बीच रखें।\n2. 13°C से ज्यादा न होने दें।",
        Marathi: "फ्लोर टाइम: तापमान 10°C ते 13°C दरम्यान ठेवा, 13°C पेक्षा जास्त नको.",
        Bangla: "ফ্লোর টাইম: তাপমাত্রা 10°C–13°C রাখুন, 13°C অতিক্রম করবেন না।",
        Kannada: "ಫ್ಲೋರ್ ಟೈಮ್: ತಾಪಮಾನ 10°C–13°C ಇರಲಿ, 13°C ಮೀರಬಾರದು."
    },
    proofing: {
        English: "Proofing.\n\n1. Proofer: 100°F–105°F, Humidity: 80%–85%.\n2. Place only 6 trays at a time.\n3. Wait 20 minutes before next 6 trays.\n4. Dough should touch the rim of the proofing template.",
        Hindi: "प्रूफिंग।\n\n1. 100°F–105°F, ह्यूमिडिटी 80%–85%.\n2. एक बार में 6 ट्रे.\n3. अगली 6 ट्रे से पहले 20 मिनट का अंतर।",
        Marathi: "प्रूफिंग: 100°F–105°F, 80%–85% ह्युमिडिटी, एका वेळी 6 ट्रे, 20 मिनिटांचा गॅप.",
        Bangla: "প্রুফিং: 100°F–105°F, 80%–85% হিউমিডিটি, একসাথে ৬ ট্রে, ২০ মিনিটের গ্যাপ।",
        Kannada: "ಪ್ರೂಫಿಂಗ್: 100°F–105°F, 80%–85% ಹ್ಯುಮಿಡಿಟಿ, ಒಮ್ಮೆಗೆ 6 ಟ್ರೇ, 20 ನಿಮಿಷದ ಅಂತರ."
    },
    baking: {
        English: "Baking.\n\n1. Oven temperature: 350°F.\n2. Analog oven: approx 13 to 22 minutes.\n3. Digital oven: approx 12 to 14 minutes.\n4. Bake by golden brown colour, not just timer.",
        Hindi: "बेकिंग।\n\n1. ओवन 350°F.\n2. एनालॉग: 13–22 मिनट, डिजिटल: 12–14 मिनट.\n3. सुनहरे भूरे रंग (golden brown) देखकर निकालें।",
        Marathi: "बेकिंग: 350°F, अ‍ॅनालॉग 13–22 मिनिटे, डिजिटल 12–14 मिनिटे, सोनेरी तपकिरी रंग.",
        Bangla: "বেকিং: 350°F, অ্যানালগ ১৩–২২ মিনিট, ডিজিটাল ১২–১৪ মিনিট।",
        Kannada: "ಬೇಕಿಂಗ್: 350°F, ಅನಲಾಗ್ 13–22 ನಿಮಿಷ, ಡಿಜಿಟಲ್ 12–14 ನಿಮಿಷ."
    },
    cooling: {
        English: "Cooling.\n\n1. Cool for 30 minutes on open-air rack.\n2. Keep hot bread above cold bread.\n3. Do not over-cool to avoid dryness.",
        Hindi: "कूलिंग।\n\n1. खुले रैक पर 30 मिनट ठंडा करें.\n2. गर्म ब्रेड को ठंडी ब्रेड के ऊपर रखें।",
        Marathi: "कूलिंग: खुल्या रॅकवर 30 मिनिटे, गरम ब्रेड थंड ब्रेडच्या वर.",
        Bangla: "কুলিং: খোলা র‍্যাকে ৩০ মিনিট, গরম ব্রেডের নিচে ঠান্ডা ব্রেড নয়।",
        Kannada: "ಕೂಲಿಂಗ್: ತೆರೆದ ರ್ಯಾಕ್‌ನಲ್ಲಿ 30 ನಿಮಿಷ, ಬಿಸಿ ಬ್ರೆಡ್ ಮೇಲೆ ಇರಲಿ."
    },
    storing: {
        English: "Storing / Storage.\n\n1. Do not stack more than 9 breads in one tray.\n2. Store only after breads are completely cooled.",
        Hindi: "स्टोरिंग / स्टोरेज।\n\n1. एक ट्रे में 9 से ज्यादा ब्रेड न रखें.\n2. पूरी तरह ठंडा होने के बाद ही रखें।",
        Marathi: "स्टोअरिंग: एका ट्रेमध्ये 9 पेक्षा जास्त ब्रेड नको, पूर्ण थंड झाल्यावरच ठेवा.",
        Bangla: "স্টোরিং: এক ট্রেতে ৯টির বেশি ব্রেড নয়, পুরো ঠান্ডা হলেই রাখুন।",
        Kannada: "ಸ್ಟೋರಿಂಗ್: ಒಂದು ಟ್ರೇಯಲ್ಲಿ 9 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ರೆಡ್ ಬೇಡ, ಸಂಪೂರ್ಣ ತಣ್ಣಗಾದ ಮೇಲೆ ಇಡಿ."
    }
};

const modes = {
    "12inch": {
        title: "12 Inch Bread Making Process",
        steps: [
            { id: "panning", name: "Panning", image: "images/panning.jpg", specs: ["-18°C", "Max 10 / tray"], text: baseTranslations.panning },
            { id: "retarding", name: "Retarding", image: "images/retarding.jpg", specs: ["8–12 hrs", "MRD Sticker Required"], text: baseTranslations.retarding_12 },
            { id: "preheating", name: "Preheating", image: "images/preheating.jpg", specs: ["100°F–105°F", "Oven 350°F"], text: baseTranslations.preheating },
            { id: "spraying", name: "Spraying", image: "images/spraying.jpg", specs: ["Fine mist", "No overspray"], text: baseTranslations.spraying },
            { id: "seasoning", name: "Seasoning", image: "images/seasoning.jpg", specs: ["5 Breads", "3 Seasonings"], text: baseTranslations.seasoning },
            { id: "scoring", name: "Scoring", image: "images/scoring.jpg", specs: ["4 slashes", "38mm × 3mm"], text: baseTranslations.scoring },
            { id: "floortime", name: "Floor Time", image: "images/floortime.jpg", specs: ["10°C–13°C", "Max 13°C"], text: baseTranslations.floortime },
            { id: "proofing", name: "Proofing", image: "images/proofing.jpg", specs: ["6 trays", "20-min gap"], text: baseTranslations.proofing },
            { id: "baking", name: "Baking", image: "images/baking.jpg", specs: ["350°F", "12–22 min"], text: baseTranslations.baking },
            { id: "cooling", name: "Cooling", image: "images/cooling.jpg", specs: ["30 min", "Open-air rack"], text: baseTranslations.cooling },
            { id: "storing", name: "Storing", image: "images/storing.jpg", specs: ["Max 9 / tray", "Fully cooled"], text: baseTranslations.storing }
        ]
    },
    "4inch": {
        title: "4 Inch Bread Making Process",
        steps: [
            { id: "panning", name: "Panning", image: "images/panning.jpg", specs: ["-18°C", "Silpat liner"], text: baseTranslations.panning },
            { id: "cutting", name: "Cutting", image: "images/cutting.jpg", specs: ["5 sticks", "3 in a row + MRD"], text: baseTranslations.cutting },
            { id: "retarding", name: "Retarding", image: "images/retarding.jpg", specs: ["8–12 hrs", "Thawing"], text: baseTranslations.retarding_4 },
            { id: "preheating", name: "Preheating", image: "images/preheating.jpg", specs: ["100°F–105°F", "Oven 350°F"], text: baseTranslations.preheating },
            { id: "spraying", name: "Spraying", image: "images/spraying.jpg", specs: ["Fine mist", "No overspray"], text: baseTranslations.spraying },
            { id: "scoring", name: "Scoring", image: "images/scoring.jpg", specs: ["4 slashes", "38mm × 3mm"], text: baseTranslations.scoring },
            { id: "floortime", name: "Floor Time", image: "images/floortime.jpg", specs: ["10°C–13°C", "Max 13°C"], text: baseTranslations.floortime },
            { id: "proofing", name: "Proofing", image: "images/proofing.jpg", specs: ["6 trays", "20-min gap"], text: baseTranslations.proofing },
            { id: "baking", name: "Baking", image: "images/baking.jpg", specs: ["350°F", "12–22 min"], text: baseTranslations.baking },
            { id: "cooling", name: "Cooling", image: "images/cooling.jpg", specs: ["30 min", "Open-air rack"], text: baseTranslations.cooling },
            { id: "storage", name: "Storage", image: "images/storing.jpg", specs: ["Max 9 / tray", "Fully cooled"], text: baseTranslations.storing }
        ]
    }
};

const voiceLanguages = {
    English: "en-IN",
    Hindi: "hi-IN",
    Marathi: "mr-IN",
    Bangla: "bn-IN",
    Kannada: "kn-IN"
};

let currentMode = null;
let currentGlobalLang = "English";
let activeListenBtn = null;
const completedByMode = {
    "12inch": new Set(),
    "4inch": new Set()
};

function stopSpeech() {
    try {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    } catch (e) {}
    if (activeListenBtn) {
        activeListenBtn.textContent = "🔊 Listen";
        activeListenBtn.classList.remove("playing");
        activeListenBtn = null;
    }
}

function showModeSelector() {
    stopSpeech();
    currentMode = null;
    document.getElementById("guide-workspace").classList.add("is-hidden");
    document.getElementById("mode-selector-section").classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProgress() {
    if (!currentMode) return;
    const modeSteps = modes[currentMode].steps;
    const doneSet = completedByMode[currentMode];
    const count = doneSet.size;
    const total = modeSteps.length;

    document.getElementById("progress-text").textContent =
        count + " / " + total + " Completed";
    document.getElementById("progress-fill").style.width = ((count / total) * 100) + "%";
}

function updateReadMore(card) {
    const desc = card.querySelector(".step-description");
    const btn = card.querySelector(".read-more");
    if (!desc || !btn) return;
    desc.classList.remove("expanded");
    btn.style.display = "none";
    btn.textContent = "Read More";
    requestAnimationFrame(function () {
        if (desc.scrollHeight > desc.clientHeight + 4) {
            btn.style.display = "inline-block";
        }
    });
}

function setCardLanguage(card, lang) {
    const stepId = card.getAttribute("data-step-id");
    const step = modes[currentMode].steps.find(function (s) { return s.id === stepId; });
    if (!step) return;

    card.setAttribute("data-lang", lang);
    card.querySelector(".language-name").textContent = lang;
    card.querySelector(".step-description").textContent = step.text[lang] || step.text.English;

    card.querySelectorAll(".lang-btn").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    updateReadMore(card);
}

function openMode(modeKey) {
    stopSpeech();
    currentMode = modeKey;
    const modeData = modes[modeKey];
    const doneSet = completedByMode[modeKey];

    document.getElementById("mode-selector-section").classList.add("is-hidden");
    document.getElementById("guide-workspace").classList.remove("is-hidden");

    document.getElementById("banner-title").textContent = modeData.title;
    document.getElementById("banner-count").textContent = modeData.steps.length + " Steps";

    const quickNav = document.getElementById("quick-nav");
    const container = document.getElementById("steps-container");
    quickNav.innerHTML = "";
    container.innerHTML = "";

    modeData.steps.forEach(function (step, index) {
        const num = String(index + 1).padStart(2, "0");
        const isDone = doneSet.has(step.id);

        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "step-jump-btn" + (index === 0 ? " active" : "") + (isDone ? " done" : "");
        jumpBtn.setAttribute("data-jump", step.id);
        jumpBtn.innerHTML = '<span class="jump-num">' + (index + 1) + '</span><span>' + step.name + '</span>';
        quickNav.appendChild(jumpBtn);

        const specsHTML = step.specs.map(function (sp) {
            return '<span class="spec-badge">' + sp + '</span>';
        }).join("");

        const card = document.createElement("section");
        card.className = "step-card" + (isDone ? " completed" : "");
        card.id = modeKey + "-" + step.id;
        card.setAttribute("data-step-id", step.id);
        card.setAttribute("data-lang", currentGlobalLang);

        card.innerHTML =
            '<div class="step-content">' +
                '<div class="step-header-row">' +
                    '<span class="step-number">STEP ' + num + '</span>' +
                    '<button class="complete-toggle' + (isDone ? " checked" : "") + '" type="button" data-complete="' + step.id + '">' +
                        (isDone ? "✓ Completed" : "Mark Complete") +
                    '</button>' +
                '</div>' +
                '<h2>' + step.name + '</h2>' +
                '<div class="specs-row">' + specsHTML + '</div>' +
                '<div class="language-section">' +
                    '<span class="language-name">' + currentGlobalLang + '</span>' +
                    '<div class="languages">' +
                        '<button type="button" class="lang-btn" data-lang="English">English</button>' +
                        '<button type="button" class="lang-btn" data-lang="Hindi">हिंदी</button>' +
                        '<button type="button" class="lang-btn" data-lang="Marathi">मराठी</button>' +
                        '<button type="button" class="lang-btn" data-lang="Bangla">বাংলা</button>' +
                        '<button type="button" class="lang-btn" data-lang="Kannada">ಕನ್ನಡ</button>' +
                    '</div>' +
                '</div>' +
                '<p class="step-description"></p>' +
                '<div class="actions-row">' +
                    '<button class="read-more" type="button">Read More</button>' +
                    '<button class="listen-button" type="button">🔊 Listen</button>' +
                '</div>' +
            '</div>' +
            '<div class="image-section">' +
                '<div class="image-box">' +
                    '<img src="' + step.image + '" alt="' + step.name + '" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'flex\';">' +
                    '<div class="image-placeholder">Add Image: ' + step.image + '</div>' +
                '</div>' +
                '<p class="image-caption">' + modeData.title + ' • Step ' + num + '</p>' +
            '</div>';

        container.appendChild(card);
        setCardLanguage(card, currentGlobalLang);
    });

    updateProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", function (e) {
    if (e.target.closest("#back-to-modes")) {
        showModeSelector();
        return;
    }

    const modeBtn = e.target.closest(".mode-btn");
    if (modeBtn) {
        openMode(modeBtn.getAttribute("data-mode"));
        return;
    }

    const jumpBtn = e.target.closest(".step-jump-btn");
    if (jumpBtn && currentMode) {
        const stepId = jumpBtn.getAttribute("data-jump");
        const targetCard = document.getElementById(currentMode + "-" + stepId);
        const toolbar = document.getElementById("sticky-toolbar");
        const toolbarHeight = toolbar ? toolbar.offsetHeight : 140;
        if (targetCard) {
            const y = targetCard.getBoundingClientRect().top + window.pageYOffset - toolbarHeight - 10;
            window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
            document.querySelectorAll(".step-jump-btn").forEach(function (b) {
                b.classList.toggle("active", b === jumpBtn);
            });
            jumpBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        return;
    }

    const langBtn = e.target.closest(".lang-btn");
    if (langBtn && currentMode) {
        stopSpeech();
        const card = langBtn.closest(".step-card");
        setCardLanguage(card, langBtn.getAttribute("data-lang"));
        return;
    }

    const compBtn = e.target.closest(".complete-toggle");
    if (compBtn && currentMode) {
        const stepId = compBtn.getAttribute("data-complete");
        const doneSet = completedByMode[currentMode];
        const card = document.getElementById(currentMode + "-" + stepId);
        const jump = document.querySelector('.step-jump-btn[data-jump="' + stepId + '"]');

        if (doneSet.has(stepId)) {
            doneSet.delete(stepId);
            compBtn.classList.remove("checked");
            compBtn.textContent = "Mark Complete";
            if (card) card.classList.remove("completed");
            if (jump) jump.classList.remove("done");
        } else {
            doneSet.add(stepId);
            compBtn.classList.add("checked");
            compBtn.textContent = "✓ Completed";
            if (card) card.classList.add("completed");
            if (jump) jump.classList.add("done");
        }
        updateProgress();
        return;
    }

    const readBtn = e.target.closest(".read-more");
    if (readBtn) {
        const card = readBtn.closest(".step-card");
        const desc = card.querySelector(".step-description");
        const isExpanded = desc.classList.toggle("expanded");
        readBtn.textContent = isExpanded ? "Read Less" : "Read More";
        return;
    }

    const listenBtn = e.target.closest(".listen-button");
    if (listenBtn) {
        if (!("speechSynthesis" in window)) {
            alert("Text-to-speech is not supported on this browser.");
            return;
        }
        if (activeListenBtn === listenBtn) {
            stopSpeech();
            return;
        }
        stopSpeech();
        try {
            const card = listenBtn.closest(".step-card");
            const lang = card.getAttribute("data-lang") || "English";
            const text = card.querySelector(".step-description").textContent.trim();

            const speech = new SpeechSynthesisUtterance(text);
            speech.lang = voiceLanguages[lang] || "en-IN";
            speech.rate = 0.92;

            activeListenBtn = listenBtn;
            listenBtn.textContent = "⏹ Stop";
            listenBtn.classList.add("playing");

            speech.onend = stopSpeech;
            speech.onerror = stopSpeech;
            window.speechSynthesis.speak(speech);
        } catch (err) {
            stopSpeech();
        }
    }
});

document.getElementById("global-language").addEventListener("change", function (e) {
    if (!currentMode) return;
    stopSpeech();
    currentGlobalLang = e.target.value;
    document.querySelectorAll(".step-card").forEach(function (card) {
        setCardLanguage(card, currentGlobalLang);
    });
});