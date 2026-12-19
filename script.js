const jsWarning = document.getElementById("js-warning");
if (jsWarning) jsWarning.style.display = "none";

const baseTranslations = {
    panning: {
        English: "First step is panning.\n\nPanning is all about preparing frozen breadsticks for slow defrosting called retarding.\n\n1. Take out frozen breadsticks from the freezer (-18°C).\n2. Remove the breadsticks from the pack.\n3. Put 10 frozen breadsticks into a bread pan with a Silpat liner.\n4. Do not put more than 10 breads on a single tray.\n\nWhy is this important?\nProper spacing ensures even thawing and prevents breadsticks from sticking together during retarding and proofing.",
        Hindi: "पहला स्टेप पैनिंग है।\n\nपैनिंग का मतलब जमे हुए ब्रेडस्टिक्स को धीरे-धीरे डिफ्रॉस्ट (रिटार्डिंग) करने के लिए तैयार करना है।\n\n1. फ्रीजर (-18°C) से जमे हुए ब्रेडस्टिक्स बाहर निकालें।\n2. पैकेट से ब्रेडस्टिक्स निकालें।\n3. सिलपैट (Silpat) लाइनर लगे ब्रेड पैन में 10 जमे हुए ब्रेडस्टिक्स रखें।\n4. एक ट्रे में 10 से ज्यादा ब्रेड न रखें।\n\nयह क्यों जरूरी है?\nसही दूरी रखने से ब्रेड समान रूप से डिफ्रॉस्ट होती है और आपस में चिपकती नहीं है।",
        Marathi: "पहिली स्टेप पॅनिंग आहे.\n\nपॅनिंग म्हणजे गोठवलेल्या ब्रेडस्टिक्स हळूहळू डीफ्रॉस्ट (रिटार्डिंग) करण्यासाठी तयार करणे.\n\n1. फ्रीजरमधून (-18°C) गोठवलेल्या ब्रेडस्टिक्स बाहेर काढा.\n2. पॅकेटमधून ब्रेडस्टिक्स काढा.\n3. सिलपॅट (Silpat) लायनर असलेल्या ब्रेड पॅनमध्ये 10 गोठवलेल्या ब्रेडस्टिक्स ठेवा.\n4. एका ट्रेमध्ये 10 पेक्षा जास्त ब्रेड ठेवू नका.\n\nहे का महत्त्वाचे आहे?\nयोग्य अंतर ठेवल्यामुळे ब्रेड समान रीतीने डीफ्रॉस्ट होतात आणि एकमेकांना चिकटत नाहीत.",
        Bangla: "প্রথম ধাপ হলো প্যানিং।\n\nপ্যানিং মানে হলো জমে থাকা ব্রেডস্টিকগুলোকে ধীরে ধীরে ডিফ্রস্ট (রিটার্ডিং) করার জন্য প্রস্তুত করা।\n\n১. ফ্রিজার (-18°C) থেকে জমে থাকা ব্রেডস্টিক বের করুন।\n২. প্যাকেট থেকে ব্রেডস্টিকগুলো বের করুন।\n৩. সিলপ্যাট (Silpat) লাইনার দেওয়া ব্রেড প্যানে ১০টি জমে থাকা ব্রেডস্টিক রাখুন।\n৪. একটি ট্রেতে ১০টির বেশি ব্রেড রাখবেন না।\n\nএটি কেন গুরুত্বপূর্ণ?\nসঠিক দূরত্ব রাখলে ব্রেড সমানভাবে ডিফ্রস্ট হয় এবং একে অপরের সাথে লেগে যায় না।",
        Kannada: "ಮೊದಲ ಹಂತ ಪ್ಯಾನಿಂಗ್.\n\nಪ್ಯಾನಿಂಗ್ ಎಂದರೆ ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ನಿಧಾನವಾಗಿ ಡಿಫ್ರಾಸ್ಟ್ (ರಿಟಾರ್ಡಿಂಗ್) ಮಾಡಲು ಸಿದ್ಧಪಡಿಸುವುದು.\n\n1. ಫ್ರೀಜರ್‌ನಿಂದ (-18°C) ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ.\n2. ಪ್ಯಾಕೆಟ್‌ನಿಂದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ತೆಗೆಯಿರಿ.\n3. ಸಿಲ್‌ಪ್ಯಾಟ್ (Silpat) ಲೈನರ್ ಇರುವ ಬ್ರೆಡ್ ಪ್ಯಾನ್‌ನಲ್ಲಿ 10 ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಇಡಿ.\n4. ಒಂದು ಟ್ರೇಯಲ್ಲಿ 10 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ರೆಡ್ ಇಡಬೇಡಿ.\n\nಇದು ಏಕೆ ಮುಖ್ಯ?\nಸರಿಯಾದ ಅಂತರ ಇರುವುದರಿಂದ ಬ್ರೆಡ್ ಸಮವಾಗಿ ಡಿಫ್ರಾಸ್ಟ್ ಆಗುತ್ತದೆ ಮತ್ತು ಪರಸ್ಪರ ಅಂಟಿಕೊಳ್ಳುವುದಿಲ್ಲ."
    },
    cutting: {
        English: "Cutting.\n\nTake out the frozen breadsticks from the freezer, arrange 5 breadsticks on a silpat liner on a bun tray, keep the breadstick on a chopping for cutting, cut the breadsticks into two equal halves using a knife, now cut both halves into two equal sizes, arrange the pieces in the bun tray again 3 pieces in a row with a proper gap and repeat the process for all 5 breadsticks and put the breads in the bread retarder for thawing (8 to 12 hours), put MRD sticker (Name date time) taki pata chal paaye kab thawing ke liye rakha hai aur kitna time ho gaya hai taki over thawing na ho.",
        Hindi: "कटिंग।\n\nफ्रीजर से जमे हुए ब्रेडस्टिक्स बाहर निकालें, बन ट्रे पर सिलपैट लाइनर पर 5 ब्रेडस्टिक्स रखें, काटने के लिए ब्रेडस्टिक को चॉपिंग बोर्ड पर रखें, चाकू से ब्रेडस्टिक्स को दो बराबर हिस्सों में काटें, अब दोनों हिस्सों को फिर दो बराबर साइज में काटें, टुकड़ों को बन ट्रे में उचित गैप के साथ एक लाइन में 3 पीस करके रखें, सभी 5 ब्रेडस्टिक्स के लिए यही प्रक्रिया दोहराएं और ब्रेड को थॉइंग (8 से 12 घंटे) के लिए ब्रेड रिटार्डर में रखें, MRD स्टिकर (Name date time) लगाएं ताकि पता चल पाए कब थॉइंग के लिए रखा है और कितना समय हो गया है ताकि ओवर थॉइंग न हो।",
        Marathi: "कटिंग.\n\nफ्रीजरमधून गोठवलेल्या ब्रेडस्टिक्स बाहेर काढा, बन ट्रेवरील सिलपॅट लाइनरवर 5 ब्रेडस्टिक्स ठेवा, कापण्यासाठी ब्रेडस्टिक चॉपिंग बोर्डवर ठेवा, सुरीने ब्रेडस्टिक्स दोन समान भागांत कापा, दोन्ही भाग पुन्हा दोन समान आकारांत कापा, योग्य अंतराने एका रांगेत 3 तुकडे याप्रमाणे बन ट्रेमध्ये पुन्हा ठेवा, सर्व 5 ब्रेडस्टिक्ससाठी हीच प्रक्रिया पुन्हा करा आणि ब्रेड थॉइंगसाठी (8 ते 12 तास) ब्रेड रिटार्डरमध्ये ठेवा, MRD स्टिकर (नाव, तारीख, वेळ) लावा जेणेकरून कधी थॉइंगसाठी ठेवले आणि किती वेळ झाला हे समजेल आणि ओव्हर-थॉइंग होणार नाही.",
        Bangla: "কাটিং।\n\nফ্রিজার থেকে জমে থাকা ব্রেডস্টিক বের করুন, বান ট্রের সিলপ্যাট লাইনারে ৫টি ব্রেডস্টিক সাজান, কাটার জন্য ব্রেডস্টিক চপিং বোর্ডে রাখুন, ছুরি দিয়ে ব্রেডস্টিকগুলো সমান দুই ভাগে কাটুন, এরপর দুটি অংশকে আবার সমান দুই ভাগে কাটুন, সঠিক গ্যাপ রেখে এক সারিতে ৩টি করে টুকরো বান ট্রেতে সাজান, সব ৫টি ব্রেডস্টিকের জন্য একই প্রক্রিয়া পুনরাবৃত্তি করুন এবং ৮ থেকে ১২ ঘণ্টা থয়িংয়ের জন্য ব্রেড রিটার্ডারে রাখুন, MRD স্টিকার (নাম, তারিখ, সময়) লাগান যাতে বোঝা যায় কখন থয়িংয়ের জন্য রাখা হয়েছে এবং কত সময় হয়েছে, যাতে ওভার-থয়িং না হয়।",
        Kannada: "ಕಟಿಂಗ್.\n\nಫ್ರೀಜರ್‌ನಿಂದ ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ, ಬನ್ ಟ್ರೇಯ ಸಿಲ್‌ಪ್ಯಾಟ್ ಲೈನರ್ ಮೇಲೆ 5 ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಜೋಡಿಸಿ, ಕತ್ತರಿಸಲು ಬ್ರೆಡ್‌ಸ್ಟಿಕ್ ಅನ್ನು ಚಾಪಿಂಗ್ ಬೋರ್ಡ್ ಮೇಲೆ ಇಡಿ, ಚಾಕುವಿನಿಂದ ಎರಡು ಸಮ ಭಾಗಗಳಾಗಿ ಕತ್ತರಿಸಿ, ಈಗ ಎರಡೂ ಭಾಗಗಳನ್ನು ಮತ್ತೆ ಎರಡು ಸಮ ಭಾಗಗಳಾಗಿ ಕತ್ತರಿಸಿ, ಸರಿಯಾದ ಅಂತರದೊಂದಿಗೆ ಸಾಲಿನಲ್ಲಿ 3 ತುಂಡುಗಳಂತೆ ಬನ್ ಟ್ರೇಯಲ್ಲಿ ಮತ್ತೆ ಜೋಡಿಸಿ, ಎಲ್ಲಾ 5 ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳಿಗೆ ಈ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪುನರಾವರ್ತಿಸಿ ಮತ್ತು 8 ರಿಂದ 12 ಗಂಟೆ ಥಾಯಿಂಗ್‌ಗಾಗಿ ಬ್ರೆಡ್ ರಿಟಾರ್ಡರ್‌ನಲ್ಲಿ ಇಡಿ, MRD ಸ್ಟಿಕ್ಕರ್ (ಹೆಸರು, ದಿನಾಂಕ, ಸಮಯ) ಅಂಟಿಸಿ ಇದರಿಂದ ಯಾವಾಗ ಥಾಯಿಂಗ್‌ಗೆ ಇಡಲಾಗಿದೆ ಮತ್ತು ಎಷ್ಟು ಸಮಯವಾಗಿದೆ ಎಂದು ತಿಳಿಯುತ್ತದೆ ಮತ್ತು ಓವರ್-ಥಾಯಿಂಗ್ ಆಗುವುದಿಲ್ಲ."
    },
    retarding_12: {
        English: "Retarding is an important step.\n\nRetarding is defrosting bread at the correct temperature for the correct amount of time.\n\n1. Keep the breads in the chiller / bread retarder for a minimum of 8 hours and a maximum of 12 hours.\n2. put MRD sticker (Name date time) taki pata chal paaye kab thawing ke liye rakha hai aur kitna time ho gaya hai taki over thawing na ho.\n\nWhy is it important?\nIt slowly and gently wakes up the yeast and brings it back to life, giving the bread proper volume, texture, and freshness.\n\nMinimum 8 hours - Maximum 12 hours retarding.",
        Hindi: "रिटार्डिंग एक महत्वपूर्ण स्टेप है।\n\nरिटार्डिंग का मतलब सही तापमान पर और सही समय के लिए ब्रेड को धीरे-धीरे डिफ्रॉस्ट करना है।\n\n1. ब्रेड को चिलर / ब्रेड रिटार्डर में कम से कम 8 घंटे और ज्यादा से ज्यादा 12 घंटे तक रखें।\n2. MRD स्टिकर (Name date time) लगाएं ताकि पता चल पाए कब थॉइंग के लिए रखा है और कितना समय हो गया है ताकि ओवर थॉइंग न हो।\n\nयह क्यों जरूरी है?\nयह धीरे-धीरे यीस्ट को जगाता है और सक्रिय करता है, जिससे ब्रेड को सही आकार, मुलायमपन और ताजगी मिलती है।\n\nकम से कम 8 घंटे - ज्यादा से ज्यादा 12 घंटे रिटार्डिंग।",
        Marathi: "रिटार्डिंग ही एक महत्त्वाची स्टेप आहे.\n\nरिटार्डिंग म्हणजे योग्य तापमानावर आणि योग्य वेळेसाठी ब्रेड हळूहळू डीफ्रॉस्ट करणे.\n\n1. ब्रेड चिलर / ब्रेड रिटार्डरमध्ये किमान 8 तास आणि जास्तीत जास्त 12 तास ठेवा.\n2. MRD स्टिकर (नाव, तारीख, वेळ) लावा जेणेकरून कधी थॉइंगसाठी ठेवले आणि किती वेळ झाला हे समजेल आणि ओव्हर-थॉइंग होणार नाही.\n\nहे का महत्त्वाचे आहे?\nहे यीस्टला हळूहळू जागे करून पुन्हा सक्रिय करते.\n\nकिमान 8 तास - जास्तीत जास्त 12 तास रिटार्डिंग.",
        Bangla: "রিটার্ডিং একটি গুরুত্বপূর্ণ ধাপ।\n\nরিটার্ডিং মানে সঠিক তাপমাত্রায় এবং সঠিক সময়ের জন্য ব্রেড ধীরে ধীরে ডিফ্রস্ট করা।\n\n১. ব্রেড চিলার / ব্রেড রিটার্ডারে কমপক্ষে ৮ ঘণ্টা এবং সর্বোচ্চ ১২ ঘণ্টা রাখুন।\n২. MRD স্টিকার (নাম, তারিখ, সময়) লাগান যাতে বোঝা যায় কখন থয়িংয়ের জন্য রাখা হয়েছে এবং কত সময় হয়েছে, যাতে ওভার-থয়িং না হয়।\n\nএটি কেন গুরুত্বপূর্ণ?\nএটি ধীরে ধীরে ইস্টকে জাগিয়ে তোলে এবং সক্রিয় করে।\n\nকমপক্ষে ৮ ঘণ্টা - সর্বোচ্চ ১২ ঘণ্টা রিটার্ডিং।",
        Kannada: "ರಿಟಾರ್ಡಿಂಗ್ ಒಂದು ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.\n\nರಿಟಾರ್ಡಿಂಗ್ ಎಂದರೆ ಸರಿಯಾದ ತಾಪಮಾನದಲ್ಲಿ ಮತ್ತು ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಬ್ರೆಡ್ ಅನ್ನು ನಿಧಾನವಾಗಿ ಡಿಫ್ರಾಸ್ಟ್ ಮಾಡುವುದು.\n\n1. ಬ್ರೆಡ್ ಅನ್ನು ಚಿಲ್ಲರ್ / ಬ್ರೆಡ್ ರಿಟಾರ್ಡರ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ 8 ಗಂಟೆ ಮತ್ತು ಗರಿಷ್ಠ 12 ಗಂಟೆ ಇಡಿ.\n2. MRD ಸ್ಟಿಕ್ಕರ್ (ಹೆಸರು, ದಿನಾಂಕ, ಸಮಯ) ಅಂಟಿಸಿ ಇದರಿಂದ ಯಾವಾಗ ಥಾಯಿಂಗ್‌ಗೆ ಇಡಲಾಗಿದೆ ಮತ್ತು ಎಷ್ಟು ಸಮಯವಾಗಿದೆ ಎಂದು ತಿಳಿಯುತ್ತದೆ ಮತ್ತು ಓವರ್-ಥಾಯಿಂಗ್ ಆಗುವುದಿಲ್ಲ.\n\nಇದು ಏಕೆ ಮುಖ್ಯ?\nಇದು ಯೀಸ್ಟ್ ಅನ್ನು ನಿಧಾನವಾಗಿ ಎಚ್ಚರಗೊಳಿಸಿ ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ."
    },
    retarding_4: {
        English: "Retarding is an important step.\n\nRetarding is defrosting bread at the correct temperature for the correct amount of time.\n\n1. Keep the breads in the chiller / bread retarder for a minimum of 8 hours and a maximum of 12 hours.\n\nWhy is it important?\nIt slowly and gently wakes up the yeast and brings it back to life, giving the bread proper volume, texture, and freshness.\n\nMinimum 8 hours - Maximum 12 hours retarding.",
        Hindi: "रिटार्डिंग एक महत्वपूर्ण स्टेप है।\n\nरिटार्डिंग का मतलब सही तापमान पर और सही समय के लिए ब्रेड को धीरे-धीरे डिफ्रॉस्ट करना है।\n\n1. ब्रेड को चिलर / ब्रेड रिटार्डर में कम से कम 8 घंटे और ज्यादा से ज्यादा 12 घंटे तक रखें।\n\nयह क्यों जरूरी है?\nयह धीरे-धीरे यीस्ट को जगाता है और सक्रिय करता है।\n\nकम से कम 8 घंटे - ज्यादा से ज्यादा 12 घंटे रिटार्डिंग।",
        Marathi: "रिटार्डिंग ही एक महत्त्वाची स्टेप आहे.\n\n1. ब्रेड चिलर / ब्रेड रिटार्डरमध्ये किमान 8 तास आणि जास्तीत जास्त 12 तास ठेवा.\n\nहे का महत्त्वाचे आहे?\nहे यीस्टला हळूहळू जागे करून पुन्हा सक्रिय करते.",
        Bangla: "রিটার্ডিং একটি গুরুত্বপূর্ণ ধাপ।\n\n১. ব্রেড চিলার / ব্রেড রিটার্ডারে কমপক্ষে ৮ ঘণ্টা এবং সর্বোচ্চ ১২ ঘণ্টা রাখুন।\n\nএটি কেন গুরুত্বপূর্ণ?\nএটি ধীরে ধীরে ইস্টকে জাগিয়ে তোলে এবং সক্রিয় করে।",
        Kannada: "ರಿಟಾರ್ಡಿಂಗ್ ಒಂದು ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.\n\n1. ಬ್ರೆಡ್ ಅನ್ನು ಚಿಲ್ಲರ್ / ಬ್ರೆಡ್ ರಿಟಾರ್ಡರ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ 8 ಗಂಟೆ ಮತ್ತು ಗರಿಷ್ಠ 12 ಗಂಟೆ ಇಡಿ.\n\nಇದು ಏಕೆ ಮುಖ್ಯ?\nಇದು ಯೀಸ್ಟ್ ಅನ್ನು ನಿಧಾನವಾಗಿ ಎಚ್ಚರಗೊಳಿಸಿ ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ."
    },
    preheating: {
        English: "Preheating is all about making your equipment ready for proofing and baking.\n\nPrepare the proofer:\n1. Press the \"Proofer\" button.\n2. Temperature range: 100°F (37.8°C) to 105°F (40.6°C).\n3. Humidity range: 80% to 85%.\n\nPrepare your oven:\n1. Press the oven power/preheat button.\n2. Set oven temperature up to 350°F (176.7°C).\n\nTip: Always make sure both proofer and oven reach the target temperature before putting bread inside.",
        Hindi: "प्रीहीटिंग का मतलब प्रूफिंग और बेकिंग के लिए अपने उपकरणों को पहले से तैयार करना है।\n\nप्रूफर तैयार करें:\n1. \"Proofer\" बटन दबाएं।\n2. तापमान: 100°F (37.8°C) से 105°F (40.6°C)।\n3. ह्यूमिडिटी (नमी): 80% से 85%।\n\nओवन तैयार करें:\n1. ओवन का तापमान 350°F (176.7°C) पर सेट करें।\n\nसलाह: ब्रेड अंदर रखने से पहले हमेशा जांच लें कि प्रूफर और ओवन सही तापमान पर पहुंच गए हैं।",
        Marathi: "प्रीहीटिंग म्हणजे प्रूफिंग आणि बेकिंगसाठी आपली उपकरणे आधीच तयार करणे.\n\nप्रूफर तयार करा:\n1. \"Proofer\" बटण दाबा.\n2. तापमान: 100°F (37.8°C) ते 105°F (40.6°C).\n3. ह्युमिडिटी: 80% ते 85%.\n\nओव्हन तयार करा:\n1. ओव्हनचे तापमान 350°F (176.7°C) वर सेट करा.\n\nटीप: ब्रेड आत ठेवण्यापूर्वी दोन्ही उपकरणे योग्य तापमानाला पोहोचल्याची खात्री करा.",
        Bangla: "প্রিহিটিং মানে প্রুফিং ও বেকিংয়ের জন্য যন্ত্রপাতি আগে থেকেই প্রস্তুত করা।\n\nপ্রুফার প্রস্তুত করুন:\n১. \"Proofer\" বোতাম চাপুন।\n২. তাপমাত্রা: 100°F (37.8°C) থেকে 105°F (40.6°C)।\n৩. হিউমিডিটি: 80% থেকে 85%।\n\nওভেন প্রস্তুত করুন:\n১. ওভেনের তাপমাত্রা 350°F (176.7°C) এ সেট করুন।",
        Kannada: "ಪ್ರಿಹೀಟಿಂಗ್ ಎಂದರೆ ಪ್ರೂಫಿಂಗ್ ಮತ್ತು ಬೇಕಿಂಗ್‌ಗಾಗಿ ಉಪಕರಣಗಳನ್ನು ಮುಂಚಿತವಾಗಿ ಸಿದ್ಧಪಡಿಸುವುದು.\n\nಪ್ರೂಫರ್ ಸಿದ್ಧಪಡಿಸಿ:\n1. \"Proofer\" ಬಟನ್ ಒತ್ತಿರಿ.\n2. ತಾಪಮಾನ: 100°F (37.8°C) ರಿಂದ 105°F (40.6°C).\n3. ಹ್ಯುಮಿಡಿಟಿ: 80% ರಿಂದ 85%.\n\nಓವನ್ ಸಿದ್ಧಪಡಿಸಿ:\n1. ಓವನ್ ತಾಪಮಾನವನ್ನು 350°F (176.7°C) ಗೆ ಹೊಂದಿಸಿ."
    },
    spraying: {
        English: "Spraying.\n\nBefore spraying, prepare the bread in forms and avoid over-handling the dough.\n\nSpraying is applying a fine mist of clean water on top of your bread to keep it moist and help seasoning stick properly.\n\nPrecautions:\n1. Spray evenly from a proper distance.\n2. Do not overspray.\n3. Overspraying can affect texture, colour, and cause blisters on the crust during baking.",
        Hindi: "स्प्रेइंग।\n\nस्प्रेइंग से पहले ब्रेड को पैन/फॉर्म में सही से सेट करें और बार-बार हाथ न लगाएं।\n\nस्प्रेइंग का मतलब ब्रेड के ऊपर साफ पानी का हल्का मिस्ट (फुहारा) छिड़कना है ताकि वह नमीदार रहे और सीजनिंग अच्छे से चिपके।\n\nसावधानियां:\n1. सही दूरी से समान रूप से स्प्रे करें।\n2. ज्यादा पानी (overspray) न छिड़कें।\n3. ज्यादा स्प्रे करने से ब्रेड का टेक्सचर, रंग खराब हो सकता है और बेकिंग के दौरान छाले (blisters) पड़ सकते हैं।",
        Marathi: "स्प्रेइंग.\n\nस्प्रेइंग करण्यापूर्वी ब्रेड फॉर्ममध्ये व्यवस्थित ठेवा आणि जास्त हात लावू नका.\n\nब्रेड ओलसर ठेवण्यासाठी आणि सिझनिंग नीट चिकटण्यासाठी स्वच्छ पाण्याचा हलका फवारा मारा.\n\nकाळजी:\n1. योग्य अंतरावरून समान फवारा मारा.\n2. जास्त पाणी फवारू नका.\n3. जास्त पाण्यामुळे पोत आणि रंग बिघडू शकतो व ब्रेडवर फोड (blisters) येऊ शकतात.",
        Bangla: "স্প্রেয়িং।\n\nস্প্রেয়িংয়ের আগে ব্রেড ফর্মে ঠিকমতো সাজান এবং অতিরিক্ত নাড়াচাড়া করবেন না।\n\nব্রেড আর্দ্র রাখতে ও সিজনিং ভালোভাবে লাগার জন্য পরিষ্কার পানির হালকা কুয়াশা স্প্রে করুন।\n\nসতর্কতা:\n১. অতিরিক্ত স্প্রে করবেন না।\n২. অতিরিক্ত স্প্রে করলে রঙ ও টেক্সচার নষ্ট হতে পারে এবং ব্লাস্টার/ফোস্কা পড়তে পারে।",
        Kannada: "ಸ್ಪ್ರೇಯಿಂಗ್.\n\nಸ್ಪ್ರೇ ಮಾಡುವ ಮೊದಲು ಬ್ರೆಡ್ ಅನ್ನು ಫಾರ್ಮ್‌ಗಳಲ್ಲಿ ಸರಿಯಾಗಿ ಇರಿಸಿ ಮತ್ತು ಹೆಚ್ಚು ಮುಟ್ಟಬೇಡಿ.\n\nತೇವಾಂಶ ಕಾಪಾಡಲು ಮತ್ತು ಸೀಸನಿಂಗ್ ಅಂಟಿಕೊಳ್ಳಲು ಶುದ್ಧ ನೀರಿನ ತೆಳುವಾದ ಸ್ಪ್ರೇ ಮಾಡಿ.\n\nಎಚ್ಚರಿಕೆಗಳು:\n1. ಹೆಚ್ಚು ನೀರು ಸ್ಪ್ರೇ ಮಾಡಬೇಡಿ.\n2. ಓವರ್-ಸ್ಪ್ರೇ ಮಾಡುವುದರಿಂದ ಬಣ್ಣ, ವಿನ್ಯಾಸ ಹಾಳಾಗಬಹುದು ಮತ್ತು ಗುಳ್ಳೆಗಳು (blisters) ಬರಬಹುದು."
    },
    seasoning: {
        English: "Seasoning is the next step after spraying.\n\nApply the correct seasoning evenly while the bread surface is still lightly moist:\n\n1. Parmesan Oregano bread - Parmesan Oregano Seasoning.\n2. Roasted Garlic bread - Roasted Garlic Seasoning.\n3. Multigrain Honey Oat bread - Honey Oat Mix.\n4. White Italian bread - No seasoning required.\n5. Multigrain bread - No seasoning required.",
        Hindi: "स्प्रेइंग के बाद अगला स्टेप सीजनिंग है।\n\nजब ब्रेड हल्की गीली हो, तभी सही सीजनिंग समान रूप से लगाएं:\n\n1. Parmesan Oregano bread - Parmesan Oregano Seasoning।\n2. Roasted Garlic bread - Roasted Garlic Seasoning।\n3. Multigrain Honey Oat bread - Honey Oat Mix।\n4. White Italian bread - कोई सीजनिंग नहीं।\n5. Multigrain bread - कोई सीजनिंग नहीं।",
        Marathi: "स्प्रेइंगनंतरची पुढची स्टेप सिझनिंग आहे.\n\nब्रेड हलका ओलसर असतानाच योग्य सिझनिंग समान रीतीने लावा:\n\n1. Parmesan Oregano bread - Parmesan Oregano Seasoning.\n2. Roasted Garlic bread - Roasted Garlic Seasoning.\n3. Multigrain Honey Oat bread - Honey Oat Mix.\n4. White Italian bread - सिझनिंगची गरज नाही.\n5. Multigrain bread - सिझनिंगची गरज नाही.",
        Bangla: "স্প্রেয়িংয়ের পরের ধাপ হলো সিজনিং।\n\nব্রেড হালকা ভেজা থাকতেই সঠিক সিজনিং সমানভাবে দিন:\n\n১. Parmesan Oregano bread - Parmesan Oregano Seasoning.\n২. Roasted Garlic bread - Roasted Garlic Seasoning.\n৩. Multigrain Honey Oat bread - Honey Oat Mix.\n৪. White Italian bread - সিজনিং লাগে না।\n৫. Multigrain bread - সিজনিং লাগে না।",
        Kannada: "ಸ್ಪ್ರೇಯಿಂಗ್ ನಂತರದ ಮುಂದಿನ ಹಂತ ಸೀಸನಿಂಗ್.\n\nಬ್ರೆಡ್ ಸ್ವಲ್ಪ ತೇವ ಇರುವಾಗಲೇ ಸರಿಯಾದ ಸೀಸನಿಂಗ್ ಸಮವಾಗಿ ಹಾಕಿ:\n\n1. Parmesan Oregano bread - Parmesan Oregano Seasoning.\n2. Roasted Garlic bread - Roasted Garlic Seasoning.\n3. Multigrain Honey Oat bread - Honey Oat Mix.\n4. White Italian bread - ಸೀಸನಿಂಗ್ ಅಗತ್ಯವಿಲ್ಲ.\n5. Multigrain bread - ಸೀಸನಿಂಗ್ ಅಗತ್ಯವಿಲ್ಲ."
    },
    scoring: {
        English: "Scoring is making slight diagonal cuts on the top of each breadstick.\n\n1. Use only an approved scoring knife.\n2. Make four diagonal slashes on each breadstick.\n3. Each slash should be 38 mm long and 3 mm deep.\n4. Keep a 3-finger gap between slashes.\n\nWhy is this important?\nScoring allows steam to escape evenly during baking so the bread expands properly without cracking unevenly.",
        Hindi: "स्कोरिंग में हर ब्रेडस्टिक के ऊपर हल्के तिरछे कट लगाए जाते हैं।\n\n1. केवल स्वीकृत स्कोरिंग चाकू का ही उपयोग करें।\n2. हर ब्रेडस्टिक पर चार तिरछे कट लगाएं।\n3. हर कट 38 mm लंबा और 3 mm गहरा होना चाहिए।\n4. कट के बीच 3 उंगलियों की दूरी रखें।\n\nयह क्यों जरूरी है?\nइससे बेकिंग के समय भाप सही से बाहर निकलती है और ब्रेड फटे बिना बराबर फूलती है।",
        Marathi: "स्कोरिंग म्हणजे प्रत्येक ब्रेडस्टिकच्या वरच्या बाजूला हलके तिरके कट मारणे.\n\n1. फक्त मंजूर स्कोरिंग चाकूच वापरा.\n2. प्रत्येक ब्रेडस्टिकवर चार तिरके कट मारा.\n3. प्रत्येक कट 38 mm लांब आणि 3 mm खोल असावा.\n4. कटमध्ये 3 बोटांचे अंतर ठेवा.\n\nहे का महत्त्वाचे आहे?\nबेकिंगमध्ये वाफ समान रीतीने बाहेर पडते आणि ब्रेड व्यवस्थित फुलतो.",
        Bangla: "স্কোরিং মানে প্রতিটি ব্রেডস্টিকের উপরে হালকা তির্যক কাট দেওয়া।\n\n১. শুধুমাত্র অনুমোদিত স্কোরিং ছুরি ব্যবহার করুন।\n২. প্রতিটি ব্রেডস্টিকে ৪টি তির্যক কাট দিন।\n৩. প্রতিটি কাট ৩৮ মিমি লম্বা ও ৩ মিমি গভীর হওয়া উচিত।\n৪. কাটের মধ্যে ৩ আঙুলের ফাঁক রাখুন।",
        Kannada: "ಸ್ಕೋರಿಂಗ್ ಎಂದರೆ ಪ್ರತಿ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಓರೆಯಾದ ಕಟ್‌ಗಳನ್ನು ಮಾಡುವುದು.\n\n1. ಅನುಮೋದಿತ ಸ್ಕೋರಿಂಗ್ ಚಾಕುವನ್ನೇ ಬಳಸಿ.\n2. ಪ್ರತಿ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ನಲ್ಲಿ 4 ಓರೆಯಾದ ಕಟ್‌ಗಳನ್ನು ಮಾಡಿ.\n3. ಪ್ರತಿ ಕಟ್ 38 mm ಉದ್ದ ಮತ್ತು 3 mm ಆಳವಾಗಿರಬೇಕು.\n4. ಕಟ್‌ಗಳ ನಡುವೆ 3 ಬೆರಳುಗಳ ಅಂತರವಿರಲಿ."
    },
    floortime: {
        English: "Floor Time is the most critical step in the bread making process.\n\n1. Keep the bread trays at room temperature until the internal bread temperature reaches 10°C to 13°C.\n2. Never exceed 13°C.\n3. Check temperature using a clean, sanitized probe thermometer.\n\nWhy is it important?\nProper floor time prevents temperature shock to the yeast when moving bread into the warm proofer.",
        Hindi: "फ्लोर टाइम ब्रेड बनाने की प्रक्रिया का सबसे महत्वपूर्ण स्टेप है।\n\n1. ब्रेड ट्रे को तब तक कमरे के तापमान पर रखें जब तक तापमान 10°C से 13°C के बीच न पहुंच जाए।\n2. तापमान कभी भी 13°C से ज्यादा न होने दें।\n3. साफ और सैनिटाइज्ड प्रोब थर्मामीटर से तापमान चेक करें।\n\nयह क्यों जरूरी है?\nइससे प्रूफर में रखने पर यीस्ट को टेम्परेचर शॉक नहीं लगता और ब्रेड अच्छे से फूलती है।",
        Marathi: "फ्लोर टाइम ही ब्रेड बनवण्यातील सर्वात महत्त्वाची स्टेप आहे.\n\n1. ब्रेडचे तापमान 10°C ते 13°C दरम्यान येईपर्यंत खोलीच्या तापमानावर ठेवा.\n2. तापमान कधीही 13°C पेक्षा जास्त होऊ देऊ नका.\n\nहे का महत्त्वाचे आहे?\nयामुळे प्रूफरमध्ये ठेवताना यीस्टला टेम्परेचर शॉक बसत नाही.",
        Bangla: "ফ্লোর টাইম ব্রেড তৈরির সবচেয়ে গুরুত্বপূর্ণ ধাপ।\n\n১. ব্রেডের তাপমাত্রা 10°C থেকে 13°C না পৌঁছানো পর্যন্ত রুম টেম্পারেচারে রাখুন।\n২. কখনোই 13°C অতিক্রম করতে দেবেন না।\n\nএটি কেন গুরুত্বপূর্ণ?\nএতে প্রুফারে দেওয়ার সময় ইস্টের টেম্পারেচার শক হয় না।",
        Kannada: "ಫ್ಲೋರ್ ಟೈಮ್ ಬ್ರೆಡ್ ತಯಾರಿಕೆಯ ಅತ್ಯಂತ ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.\n\n1. ಬ್ರೆಡ್ ತಾಪಮಾನ 10°C ರಿಂದ 13°C ತಲುಪುವವರೆಗೆ ರೂಮ್ ಟೆಂಪರೇಚರ್‌ನಲ್ಲಿ ಇಡಿ.\n2. ಎಂದಿಗೂ 13°C ಮೀರಬಾರದು.\n\nಇದು ಏಕೆ ಮುಖ್ಯ?\nಇದರಿಂದ ಪ್ರೂಫರ್‌ನಲ್ಲಿ ಇಟ್ಟಾಗ ಯೀಸ್ಟ್‌ಗೆ ಟೆಂಪರೇಚರ್ ಶಾಕ್ ಆಗುವುದಿಲ್ಲ."
    },
    proofing: {
        English: "Proofing.\n\n1. Proofer temperature: 100°F (37.8°C) to 105°F (40.6°C).\n2. Proofer humidity: 80% to 85%.\n3. Place only 6 trays in the proofer at a time.\n4. Wait 20 minutes before placing the next 6 trays (stagger loading).\n5. The dough is properly proofed when it touches the rim of the proofing template.\n6. Do not over-proof or under-proof the bread.",
        Hindi: "प्रूफिंग।\n\n1. प्रूफर तापमान: 100°F (37.8°C) से 105°F (40.6°C)।\n2. प्रूफर ह्यूमिडिटी: 80% से 85%।\n3. एक बार में प्रूफर में केवल 6 ट्रे ही रखें।\n4. अगली 6 ट्रे रखने से पहले 20 मिनट का अंतर रखें।\n5. जब आटा प्रूफिंग टेम्पलेट के किनारे (rim) को छू ले, तो समझें कि ब्रेड सही प्रूफ हो गई है।\n6. ब्रेड को ओवर-प्रूफ या अंडर-प्रूफ न करें।",
        Marathi: "प्रूफिंग.\n\n1. प्रूफर तापमान: 100°F (37.8°C) ते 105°F (40.6°C).\n2. ह्युमिडिटी: 80% ते 85%.\n3. एका वेळी फक्त 6 ट्रे ठेवा.\n4. पुढच्या 6 ट्रे ठेवण्यापूर्वी 20 मिनिटे थांबा.\n5. पीठ प्रूफिंग टेम्पलेटच्या कडेला (rim) लागले की ब्रेड तयार झाली.",
        Bangla: "প্রুফিং।\n\n১. প্রুফার তাপমাত্রা: 100°F থেকে 105°F।\n২. হিউমিডিটি: 80% থেকে 85%।\n৩. একসাথে মাত্র ৬টি ট্রে রাখুন।\n৪. পরের ৬টি ট্রে দেওয়ার আগে ২০ মিনিট অপেক্ষা করুন।\n৫. ডো প্রুফিং টেমপ্লেটের কিনারায় স্পর্শ করলে বুঝবেন প্রুফিং সম্পন্ন।",
        Kannada: "ಪ್ರೂಫಿಂಗ್.\n\n1. ಪ್ರೂಫರ್ ತಾಪಮಾನ: 100°F ರಿಂದ 105°F.\n2. ಹ್ಯುಮಿಡಿಟಿ: 80% ರಿಂದ 85%.\n3. ಒಮ್ಮೆಗೆ ಕೇವಲ 6 ಟ್ರೇಗಳನ್ನು ಮಾತ್ರ ಇಡಿ.\n4. ಮುಂದಿನ 6 ಟ್ರೇ ಇಡುವ ಮೊದಲು 20 ನಿಮಿಷ ಕಾಯಿರಿ.\n5. ಹಿಟ್ಟು ಪ್ರೂಫಿಂಗ್ ಟೆಂಪ್ಲೇಟ್‌ನ ಅಂಚನ್ನು ಮುಟ್ಟಿದಾಗ ಸರಿಯಾಗಿ ಪ್ರೂಫ್ ಆಗಿದೆ ಎಂದರ್ಥ."
    },
    baking: {
        English: "Baking.\n\n1. Oven temperature: 350°F (176.7°C).\n2. Analog oven: approximately 13 to 22 minutes.\n3. Digital oven: approximately 12 to 14 minutes.\n4. Always bake by golden brown colour and crust quality, not just by the timer.",
        Hindi: "बेकिंग।\n\n1. ओवन तापमान: 350°F (176.7°C)।\n2. एनालॉग ओवन: लगभग 13 से 22 मिनट।\n3. डिजिटल ओवन: लगभग 12 से 14 मिनट।\n4. केवल टाइमर के भरोसे न रहें, सुनहरा भूरा रंग (golden brown colour) देखकर ही ब्रेड निकालें।",
        Marathi: "बेकिंग.\n\n1. ओव्हन तापमान: 350°F (176.7°C).\n2. अ‍ॅनालॉग ओव्हन: अंदाजे 13 ते 22 मिनिटे.\n3. डिजिटल ओव्हन: अंदाजे 12 ते 14 मिनिटे.\n4. फक्त टायमरवर अवलंबून न राहता सोनेरी तपकिरी रंग पाहूनच ब्रेड बाहेर काढा.",
        Bangla: "বেকিং।\n\n১. ওভেনের তাপমাত্রা: 350°F (176.7°C)।\n২. অ্যানালগ ওভেন: প্রায় ১৩ থেকে ২২ মিনিট।\n৩. ডিজিটাল ওভেন: প্রায় ১২ থেকে ১৪ মিনিট।\n৪. শুধু টাইমার নয়, সোনালি বাদামি রঙ দেখে বেকিং শেষ করুন।",
        Kannada: "ಬೇಕಿಂಗ್.\n\n1. ಓವನ್ ತಾಪಮಾನ: 350°F (176.7°C).\n2. ಅನಲಾಗ್ ಓವನ್: ಸುಮಾರು 13 ರಿಂದ 22 ನಿಮಿಷ.\n3. ಡಿಜಿಟಲ್ ಓವನ್: ಸುಮಾರು 12 ರಿಂದ 14 ನಿಮಿಷ.\n4. ಕೇವಲ ಟೈಮರ್ ಅಲ್ಲ, ಚಿನ್ನದ ಕಂದು ಬಣ್ಣ (golden brown) ನೋಡಿ ಬ್ರೆಡ್ ತೆಗೆಯಿರಿ."
    },
    cooling: {
        English: "Cooling.\n\n1. Cool the freshly baked bread for 30 minutes on an open-air cooling rack.\n2. Always keep hot bread trays above cold bread trays.\n3. Do not over-cool the bread, otherwise it will become dry and hard.",
        Hindi: "कूलिंग।\n\n1. ताजी बेक की हुई ब्रेड को खुले एयर रैक पर 30 मिनट तक ठंडा होने दें।\n2. हमेशा गर्म ब्रेड को ठंडी ब्रेड के ऊपर वाले रैक पर रखें।\n3. ब्रेड को बहुत ज्यादा देर तक खुला रखकर ओवर-कूल न करें, नहीं तो वह सूख जाएगी।",
        Marathi: "कूलिंग.\n\n1. ताजा बेक केलेला ब्रेड खुल्या एअर रॅकवर 30 मिनिटे थंड होऊ द्या.\n2. गरम ब्रेड नेहमी थंड ब्रेडच्या वरच्या रॅकवर ठेवा.\n3. ओव्हर-कूल करू नका, नाहीतर ब्रेड कोरडा होईल.",
        Bangla: "কুলিং।\n\n১. সদ্য বেক করা ব্রেড খোলা র‍্যাকে ৩০ মিনিট ঠান্ডা করুন।\n২. সবসময় গরম ব্রেড ঠান্ডা ব্রেডের উপরে রাখুন।\n৩. অতিরিক্ত ঠান্ডা করবেন না, তাতে ব্রেড শুকিয়ে যেতে পারে।",
        Kannada: "ಕೂಲಿಂಗ್.\n\n1. ಹೊಸದಾಗಿ ಬೇಕ್ ಮಾಡಿದ ಬ್ರೆಡ್ ಅನ್ನು ತೆರೆದ ರ್ಯಾಕ್‌ನಲ್ಲಿ 30 ನಿಮಿಷ ತಣ್ಣಗಾಗಲು ಬಿಡಿ.\n2. ಬಿಸಿ ಬ್ರೆಡ್ ಅನ್ನು ಯಾವಾಗಲೂ ತಣ್ಣಗಾದ ಬ್ರೆಡ್‌ನ ಮೇಲಿನ ರ್ಯಾಕ್‌ನಲ್ಲಿ ಇಡಿ.\n3. ಹೆಚ್ಚು ತಣ್ಣಗಾಗಲು ಬಿಡಬೇಡಿ, ಇಲ್ಲದಿದ್ದರೆ ಬ್ರೆಡ್ ಒಣಗುತ್ತದೆ."
    },
    storing: {
        English: "Storing / Storage.\n\n1. Do not stack more than 9 breads in a single storage tray.\n2. Store the breads only after they are completely cooled to avoid moisture buildup and sogginess.",
        Hindi: "स्टोरिंग / स्टोरेज।\n\n1. एक स्टोरेज ट्रे में 9 से ज्यादा ब्रेड एक साथ न रखें।\n2. ब्रेड पूरी तरह ठंडा होने के बाद ही स्टोर करें ताकि उसमें भाप से नमी (sogginess) न आए।",
        Marathi: "स्टोअरिंग / स्टोरेज.\n\n1. एका स्टोरेज ट्रेमध्ये 9 पेक्षा जास्त ब्रेड ठेवू नका.\n2. ब्रेड पूर्णपणे थंड झाल्यावरच स्टोअर करा जेणेकरून ओलसरपणा येणार नाही.",
        Bangla: "স্টোরিং / স্টোরেজ।\n\n১. একটি স্টোরেজ ট্রেতে ৯টির বেশি ব্রেড রাখবেন না।\n২. ব্রেড পুরোপুরি ঠান্ডা হওয়ার পরই সংরক্ষণ করুন।",
        Kannada: "ಸ್ಟೋರಿಂಗ್ / ಸ್ಟೋರೇಜ್.\n\n1. ಒಂದು ಸ್ಟೋರೇಜ್ ಟ್ರೇಯಲ್ಲಿ 9 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ರೆಡ್ ಇಡಬೇಡಿ.\n2. ಬ್ರೆಡ್ ಸಂಪೂರ್ಣವಾಗಿ ತಣ್ಣಗಾದ ಮೇಲೆಯೇ ಸ್ಟೋರ್ ಮಾಡಿ."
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