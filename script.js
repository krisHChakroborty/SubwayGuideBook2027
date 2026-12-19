const steps = [
    {
        id: "panning",
        name: "Panning",
        image: "images/panning.jpg",
        specs: ["Freezer: -18°C", "Max: 10 breads / tray", "Use Silpat liner"],
        text: {
            English: `First step is panning.

Panning is all about preparing frozen breadsticks for slow defrosting called retarding.

1. Take out frozen breadsticks from the freezer (-18°C).
2. Remove the breadsticks from the pack.
3. Put 10 frozen breadsticks into a bread pan with a Silpat liner.
4. Do not put more than 10 breads on a single tray.`,
            Hindi: `पहला स्टेप पैनिंग है।

पैनिंग का मतलब जमे हुए ब्रेडस्टिक्स को धीरे-धीरे डिफ्रॉस्ट (रिटार्डिंग) करने के लिए तैयार करना है।

1. फ्रीजर (-18°C) से जमे हुए ब्रेडस्टिक्स बाहर निकालें।
2. पैकेट से ब्रेडस्टिक्स निकालें।
3. सिलपैट (Silpat) लाइनर लगे ब्रेड पैन में 10 जमे हुए ब्रेडस्टिक्स रखें।
4. एक ट्रे में 10 से ज्यादा ब्रेड न रखें।`,
            Marathi: `पहिली स्टेप पॅनिंग आहे.

पॅनिंग म्हणजे गोठवलेल्या ब्रेडस्टिक्स हळूहळू डीफ्रॉस्ट (रिटार्डिंग) करण्यासाठी तयार करणे.

1. फ्रीजरमधून (-18°C) गोठवलेल्या ब्रेडस्टिक्स बाहेर काढा.
2. पॅकेटमधून ब्रेडस्टिक्स काढा.
3. सिलपॅट (Silpat) लायनर असलेल्या ब्रेड पॅनमध्ये 10 गोठवलेल्या ब्रेडस्टिक्स ठेवा.
4. एका ट्रेमध्ये 10 पेक्षा जास्त ब्रेड ठेवू नका.`,
            Bangla: `প্রথম ধাপ হলো প্যানিং।

প্যানিং মানে হলো জমে থাকা ব্রেডস্টিকগুলোকে ধীরে ধীরে ডিফ্রস্ট (রিটার্ডিং) করার জন্য প্রস্তুত করা।

১. ফ্রিজার (-18°C) থেকে জমে থাকা ব্রেডস্টিক বের করুন।
২. প্যাকেট থেকে ব্রেডস্টিকগুলো বের করুন।
৩. সিলপ্যাট (Silpat) লাইনার দেওয়া ব্রেড প্যানে ১০টি জমে থাকা ব্রেডস্টিক রাখুন।
৪. একটি ট্রেতে ১০টির বেশি ব্রেড রাখবেন না।`,
            Kannada: `ಮೊದಲ ಹಂತ ಪ್ಯಾನಿಂಗ್.

ಪ್ಯಾನಿಂಗ್ ಎಂದರೆ ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ನಿಧಾನವಾಗಿ ಡಿಫ್ರಾಸ್ಟ್ (ರಿಟಾರ್ಡಿಂಗ್) ಮಾಡಲು ಸಿದ್ಧಪಡಿಸುವುದು.

1. ಫ್ರೀಜರ್‌ನಿಂದ (-18°C) ಫ್ರೀಜ್ ಮಾಡಿದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ.
2. ಪ್ಯಾಕೆಟ್‌ನಿಂದ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ತೆಗೆಯಿರಿ.
3. ಸಿಲ್‌ಪ್ಯಾಟ್ (Silpat) ಲೈನರ್ ಇರುವ ಬ್ರೆಡ್ ಪ್ಯಾನ್‌ನಲ್ಲಿ 10 ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ಇಡಿ.
4. ಒಂದು ಟ್ರೇಯಲ್ಲಿ 10 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ರೆಡ್ ಇಡಬೇಡಿ.`
        }
    },
    {
        id: "retarding",
        name: "Retarding",
        image: "images/retarding.jpg",
        specs: ["Min: 8 hrs", "Max: 12 hrs", "Chiller defrost"],
        text: {
            English: `Retarding is an important step.

Retarding is defrosting bread at the correct temperature for the correct amount of time.

1. Keep the breads in the chiller for a minimum of 8 hours and a maximum of 12 hours.

Why is it important?
It slowly and gently wakes up the yeast and brings it back to life.

Minimum 8 hours - Maximum 12 hours retarding.`,
            Hindi: `रिटार्डिंग एक महत्वपूर्ण स्टेप है।

रिटार्डिंग का मतलब सही तापमान पर और सही समय के लिए ब्रेड को डिफ्रॉस्ट करना है।

1. ब्रेड को चिलर में कम से कम 8 घंटे और ज्यादा से ज्यादा 12 घंटे तक रखें।

यह क्यों जरूरी है?
यह धीरे-धीरे यीस्ट को जगाता है और सक्रिय करता है।

कम से कम 8 घंटे - ज्यादा से ज्यादा 12 घंटे रिटार्डिंग।`,
            Marathi: `रिटार्डिंग ही एक महत्त्वाची स्टेप आहे.

रिटार्डिंग म्हणजे योग्य तापमानात आणि योग्य वेळेसाठी ब्रेड डीफ्रॉस्ट करणे.

1. ब्रेड चिलरमध्ये किमान 8 तास आणि जास्तीत जास्त 12 तास ठेवा.

हे का महत्त्वाचे आहे?
यामुळे यीस्ट हळूहळू सक्रिय होते.

किमान 8 तास - जास्तीत जास्त 12 तास रिटार्डिंग.`,
            Bangla: `রিটার্ডিং একটি গুরুত্বপূর্ণ ধাপ।

রিটার্ডিং মানে সঠিক তাপমাত্রায় এবং সঠিক সময়ের জন্য ব্রেড ডিফ্রস্ট করা।

১. ব্রেড চিলারে কমপক্ষে ৮ ঘণ্টা এবং সর্বোচ্চ ১২ ঘণ্টা রাখুন।

এটি কেন গুরুত্বপূর্ণ?
এটি ধীরে ধীরে ইস্টকে জাগিয়ে তোলে এবং সক্রিয় করে।

কমপক্ষে ৮ ঘণ্টা - সর্বোচ্চ ১২ ঘণ্টা রিটার্ডিং।`,
            Kannada: `ರಿಟಾರ್ಡಿಂಗ್ ಒಂದು ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.

ರಿಟಾರ್ಡಿಂಗ್ ಎಂದರೆ ಸರಿಯಾದ ತಾಪಮಾನದಲ್ಲಿ ಮತ್ತು ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಬ್ರೆಡ್ ಅನ್ನು ಡಿಫ್ರಾಸ್ಟ್ ಮಾಡುವುದು.

1. ಬ್ರೆಡ್ ಅನ್ನು ಚಿಲ್ಲರ್‌ನಲ್ಲಿ ಕನಿಷ್ಠ 8 ಗಂಟೆ ಮತ್ತು ಗರಿಷ್ಠ 12 ಗಂಟೆ ಇಡಿ.

ಇದು ಏಕೆ ಮುಖ್ಯ?
ಇದು ನಿಧಾನವಾಗಿ ಯೀಸ್ಟ್ ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ.

ಕನಿಷ್ಠ 8 ಗಂಟೆ - ಗರಿಷ್ಠ 12 ಗಂಟೆ ರಿಟಾರ್ಡಿಂಗ್.`
        }
    },
    {
        id: "preheating",
        name: "Preheating",
        image: "images/preheating.jpg",
        specs: ["Proofer: 100°F–105°F", "Humidity: 80%–85%", "Oven: 350°F (176.7°C)"],
        text: {
            English: `Preheating is all about making your equipment ready for proofing and baking.

Prepare the proofer:
1. Press the "Proofer" button.
2. The temperature should range between 100°F (37.8°C) and 105°F (40.6°C).
3. Humidity should range between 80% and 85%.

Prepare your oven:
1. Press the appropriate button so that the temperature can reach up to 350°F (176.7°C).

Your equipment needs to be well maintained to achieve Gold Standard bread.`,
            Hindi: `प्रीहीटिंग का मतलब प्रूफिंग और बेकिंग के लिए अपने उपकरणों को तैयार करना है।

प्रूफर तैयार करें:
1. "Proofer" बटन दबाएं।
2. तापमान 100°F (37.8°C) से 105°F (40.6°C) के बीच होना चाहिए।
3. ह्यूमिडिटी (नमी) 80% से 85% के बीच होनी चाहिए।

ओवन तैयार करें:
1. सही बटन दबाएं ताकि तापमान 350°F (176.7°C) तक पहुंच सके।

Gold Standard ब्रेड के लिए उपकरणों का सही रहना जरूरी है।`,
            Marathi: `प्रीहीटिंग म्हणजे प्रूफिंग आणि बेकिंगसाठी उपकरणे तयार करणे.

प्रूफर तयार करा:
1. "Proofer" बटण दाबा.
2. तापमान 100°F (37.8°C) ते 105°F (40.6°C) दरम्यान असावे.
3. ह्युमिडिटी 80% ते 85% दरम्यान असावी.

ओव्हन तयार करा:
1. योग्य बटण दाबा जेणेकरून तापमान 350°F (176.7°C) पर्यंत पोहोचेल.`,
            Bangla: `প্রিহিটিং মানে প্রুফিং এবং বেকিংয়ের জন্য যন্ত্রপাতি প্রস্তুত করা।

প্রুফার প্রস্তুত করুন:
১. "Proofer" বোতাম চাপুন।
২. তাপমাত্রা 100°F (37.8°C) থেকে 105°F (40.6°C) এর মধ্যে থাকা উচিত।
৩. হিউমিডিটি 80% থেকে 85% এর মধ্যে থাকা উচিত।

ওভেন প্রস্তুত করুন:
১. সঠিক বোতাম চাপুন যাতে তাপমাত্রা 350°F (176.7°C) পর্যন্ত পৌঁছায়।`,
            Kannada: `ಪ್ರಿಹೀಟಿಂಗ್ ಎಂದರೆ ಪ್ರೂಫಿಂಗ್ ಮತ್ತು ಬೇಕಿಂಗ್‌ಗಾಗಿ ಉಪಕರಣಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು.

ಪ್ರೂಫರ್ ಸಿದ್ಧಪಡಿಸಿ:
1. "Proofer" ಬಟನ್ ಒತ್ತಿ.
2. ತಾಪಮಾನ 100°F (37.8°C) ಮತ್ತು 105°F (40.6°C) ನಡುವೆ ಇರಬೇಕು.
3. ಹ್ಯುಮಿಡಿಟಿ 80% ಮತ್ತು 85% ನಡುವೆ ಇರಬೇಕು.

ಓವನ್ ಸಿದ್ಧಪಡಿಸಿ:
1. ತಾಪಮಾನ 350°F (176.7°C) ತಲುಪುವಂತೆ ಸರಿಯಾದ ಬಟನ್ ಒತ್ತಿ.`
        }
    },
    {
        id: "spraying",
        name: "Spraying",
        image: "images/spraying.jpg",
        specs: ["Fine mist only", "Do not overspray"],
        text: {
            English: `Spraying.

Before spraying, prepare the bread:
1. Remove the bread from the retarder and place it into the bread forms.
2. Gently lift the form. Do not over-handle the bread.
3. Straighten out the breadsticks.
4. Make sure all the breadsticks reach from end to end in the form.
5. Do not overstretch the bread.

Spraying is the process of applying a fine mist of water on top of your bread to keep it moist.

Precautions:
1. Do not overspray the water.
2. Overspraying can affect texture, colour, and cause blisters on top.`,
            Hindi: `स्प्रेइंग।

स्प्रेइंग से पहले ब्रेड तैयार करें:
1. रिटार्डर से ब्रेड निकालकर ब्रेड फॉर्म में रखें।
2. फॉर्म को आराम से उठाएं। ब्रेड को ज्यादा न छुएं।
3. ब्रेडस्टिक्स को सीधा करें और सुनिश्चित करें कि वे दोनों सिरों तक पहुंचें।
4. ब्रेड को ज्यादा न खींचें।

स्प्रेइंग में ब्रेड के ऊपर पानी का हल्का मिस्ट (फुहारा) छिड़का जाता है ताकि नमी बनी रहे।

सावधानियां:
1. ज्यादा पानी न छिड़कें।
2. ज्यादा स्प्रे करने से ब्रेड के ऊपर छाले (blisters) पड़ सकते हैं और रंग खराब हो सकता है।`,
            Marathi: `स्प्रेइंग.

स्प्रेइंगपूर्वी ब्रेड तयार करा:
1. रिटार्डरमधून ब्रेड काढून ब्रेड फॉर्ममध्ये ठेवा.
2. ब्रेडस्टिक्स सरळ करा आणि दोन्ही टोकांपर्यंत पोहोचतील याची खात्री करा.
3. ब्रेड जास्त ताणू नका.

ब्रेड ओलसर ठेवण्यासाठी वर पाण्याचा हलका फवारा मारला जातो.

काळजी:
1. जास्त पाणी फवारू नका, त्यामुळे ब्रेडवर फोड (blisters) येऊ शकतात.`,
            Bangla: `স্প্রেয়িং।

স্প্রে করার আগে ব্রেড প্রস্তুত করুন:
১. রিটার্ডার থেকে ব্রেড বের করে ব্রেড ফর্মে রাখুন।
২. ব্রেডস্টিকগুলো সোজা করুন যেন দুই প্রান্ত পর্যন্ত পৌঁছায়।
৩. ব্রেড অতিরিক্ত টানবেন না।

ব্রেড আর্দ্র রাখতে উপরে হালকা পানির কুয়াশা স্প্রে করা হয়।

সতর্কতা:
১. অতিরিক্ত পানি স্প্রে করবেন না, এতে ব্রেডের উপরে ফোস্কা পড়তে পারে।`,
            Kannada: `ಸ್ಪ್ರೇಯಿಂಗ್.

ಸ್ಪ್ರೇ ಮಾಡುವ ಮೊದಲು ಬ್ರೆಡ್ ಸಿದ್ಧಪಡಿಸಿ:
1. ರಿಟಾರ್ಡರ್‌ನಿಂದ ಬ್ರೆಡ್ ತೆಗೆದು ಬ್ರೆಡ್ ಫಾರ್ಮ್‌ನಲ್ಲಿ ಇಡಿ.
2. ಬ್ರೆಡ್‌ಸ್ಟಿಕ್‌ಗಳನ್ನು ನೇರಗೊಳಿಸಿ ಮತ್ತು ಎರಡೂ ತುದಿಗಳಿಗೆ ತಲುಪುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.
3. ಬ್ರೆಡ್ ಅನ್ನು ಹೆಚ್ಚು ಎಳೆಯಬೇಡಿ.

ಬ್ರೆಡ್‌ನಲ್ಲಿ ತೇವಾಂಶ ಉಳಿಸಲು ಮೇಲೆ ನೀರಿನ ತೆಳುವಾದ ಸ್ಪ್ರೇ ಮಾಡಲಾಗುತ್ತದೆ.

ಎಚ್ಚರಿಕೆ:
1. ಹೆಚ್ಚು ನೀರು ಸ್ಪ್ರೇ ಮಾಡಬೇಡಿ, ಇದರಿಂದ ಗುಳ್ಳೆಗಳು (blisters) ಉಂಟಾಗಬಹುದು.`
        }
    },
    {
        id: "seasoning",
        name: "Seasoning",
        image: "images/seasoning.jpg",
        specs: ["5 Bread Types", "3 Seasonings", "After spraying"],
        text: {
            English: `Seasoning is the next step after spraying.

Which bread needs which seasoning?
1. Parmesan Oregano bread - Use Parmesan Oregano Seasoning.
2. Roasted Garlic bread - Use Roasted Garlic Seasoning.
3. Multigrain Honey Oat bread - Use Honey Oat Mix.
4. White Italian bread - No seasoning required.
5. Multigrain bread - No seasoning required.

Always use the correct seasoning for the correct bread type.`,
            Hindi: `स्प्रेइंग के बाद अगला स्टेप सीजनिंग है।

किस ब्रेड में कौन सी सीजनिंग लगती है?
1. Parmesan Oregano ब्रेड - Parmesan Oregano सीजनिंग।
2. Roasted Garlic ब्रेड - Roasted Garlic सीजनिंग।
3. Multigrain Honey Oat ब्रेड - Honey Oat Mix।
4. White Italian ब्रेड - कोई सीजनिंग नहीं।
5. Multigrain ब्रेड - कोई सीजनिंग नहीं।

हमेशा सही ब्रेड के लिए सही सीजनिंग का ही इस्तेमाल करें।`,
            Marathi: `स्प्रेइंगनंतर पुढील स्टेप सिझनिंग आहे.

कोणत्या ब्रेडला कोणते सिझनिंग लावावे?
1. Parmesan Oregano ब्रेड - Parmesan Oregano सिझनिंग.
2. Roasted Garlic ब्रेड - Roasted Garlic सिझनिंग.
3. Multigrain Honey Oat ब्रेड - Honey Oat Mix.
4. White Italian ब्रेड - सिझनिंग नाही.
5. Multigrain ब्रेड - सिझनिंग नाही.`,
            Bangla: `স্প্রেয়িংয়ের পরের ধাপ হলো সিজনিং।

কোন ব্রেডে কোন সিজনিং লাগে?
১. Parmesan Oregano ব্রেড - Parmesan Oregano সিজনিং।
২. Roasted Garlic ব্রেড - Roasted Garlic সিজনিং।
৩. Multigrain Honey Oat ব্রেড - Honey Oat Mix।
৪. White Italian ব্রেড - কোনো সিজনিং নেই।
৫. Multigrain ব্রেড - কোনো সিজনিং নেই।`,
            Kannada: `ಸ್ಪ್ರೇಯಿಂಗ್ ನಂತರದ ಹಂತ ಸೀಸನಿಂಗ್.

ಯಾವ ಬ್ರೆಡ್‌ಗೆ ಯಾವ ಸೀಸನಿಂಗ್ ಬೇಕು?
1. Parmesan Oregano ಬ್ರೆಡ್ - Parmesan Oregano ಸೀಸನಿಂಗ್.
2. Roasted Garlic ಬ್ರೆಡ್ - Roasted Garlic ಸೀಸನಿಂಗ್.
3. Multigrain Honey Oat ಬ್ರೆಡ್ - Honey Oat Mix.
4. White Italian ಬ್ರೆಡ್ - ಸೀಸನಿಂಗ್ ಇಲ್ಲ.
5. Multigrain ಬ್ರೆಡ್ - ಸೀಸನಿಂಗ್ ಇಲ್ಲ.`
        }
    },
    {
        id: "scoring",
        name: "Scoring",
        image: "images/scoring.jpg",
        specs: ["4 Diagonal slashes", "38 mm long × 3 mm deep", "3-finger gap"],
        text: {
            English: `Scoring is making slight diagonal cuts on the top of each breadstick.

How to do scoring?
1. Use only an approved scoring knife.
2. Make four diagonal slashes on each breadstick.
3. Each slash should be 38 mm long and 3 mm deep.
4. Maintain a distance of 3 fingers between each slash.

Do not press the knife too hard, otherwise deep cuts will affect bread quality.`,
            Hindi: `स्कोरिंग में हर ब्रेडस्टिक्स के ऊपर हल्के तिरछे कट लगाए जाते हैं।

स्कोरिंग कैसे करें?
1. केवल स्वीकृत स्कोरिंग चाकू का ही उपयोग करें।
2. हर ब्रेडस्टिक्स पर 4 तिरछे कट लगाएं।
3. हर कट 38 mm लंबा और 3 mm गहरा होना चाहिए।
4. हर कट के बीच 3 उंगलियों की दूरी रखें।

चाकू को ज्यादा जोर से न दबाएं, वरना गहरे कट ब्रेड की क्वालिटी खराब कर सकते हैं।`,
            Marathi: `स्कोरिंग म्हणजे प्रत्येक ब्रेडस्टिकवर हलके तिरके कट मारणे.

स्कोरिंग कसे करावे?
1. फक्त मान्यताप्राप्त स्कोरिंग चाकू वापरा.
2. प्रत्येक ब्रेडस्टिकवर 4 तिरके कट मारा.
3. प्रत्येक कट 38 mm लांब आणि 3 mm खोल असावा.
4. दोन कटमध्ये 3 बोटांचे अंतर ठेवा.`,
            Bangla: `স্কোরিং হলো প্রতিটি ব্রেডস্টিকের উপরে হালকা আড়াআড়ি কাট দেওয়া।

কীভাবে করবেন?
১. শুধুমাত্র অনুমোদিত স্কোরিং ছুরি ব্যবহার করুন।
২. প্রতিটি ব্রেডস্টিকে ৪টি আড়াআড়ি কাট দিন।
৩. প্রতিটি কাট ৩৮ মিমি লম্বা এবং ৩ মিমি গভীর হতে হবে।
৪. প্রতিটি কাটের মধ্যে ৩ আঙুলের দূরত্ব রাখুন।`,
            Kannada: `ಸ್ಕೋರಿಂಗ್ ಎಂದರೆ ಪ್ರತಿ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್ ಮೇಲೆ ತೆಳುವಾದ ಓರೆಯಾದ ಕಟ್‌ಗಳನ್ನು ಮಾಡುವುದು.

ಹೇಗೆ ಮಾಡುವುದು?
1. ಅನುಮೋದಿತ ಸ್ಕೋರಿಂಗ್ ಚಾಕುವನ್ನು ಮಾತ್ರ ಬಳಸಿ.
2. ಪ್ರತಿ ಬ್ರೆಡ್‌ಸ್ಟಿಕ್ ಮೇಲೆ 4 ಓರೆಯಾದ ಕಟ್‌ಗಳನ್ನು ಮಾಡಿ.
3. ಪ್ರತಿ ಕಟ್ 38 mm ಉದ್ದ ಮತ್ತು 3 mm ಆಳವಿರಬೇಕು.
4. ಪ್ರತಿ ಕಟ್ ನಡುವೆ 3 ಬೆರಳುಗಳ ಅಂತರವಿಡಿ.`
        }
    },
    {
        id: "floortime",
        name: "Floor Time",
        image: "images/floortime.jpg",
        specs: ["Target: 10°C–13°C", "Never exceed 13°C"],
        text: {
            English: `Floor Time is the most critical step.

During this step, we keep the bread on the floor until its temperature reaches between 10°C and 13°C.

Important:
1. Bread temperature must be between 10°C and 13°C.
2. Never let the temperature exceed 13°C.
3. This helps prevent temperature shock to the yeast before going into the proofer.`,
            Hindi: `फ्लोर टाइम सबसे महत्वपूर्ण स्टेप है।

इस दौरान ब्रेड को तब तक बाहर (फ्लोर पर) रखा जाता है जब तक उसका तापमान 10°C से 13°C के बीच न आ जाए।

महत्वपूर्ण:
1. ब्रेड का तापमान 10°C से 13°C के बीच होना चाहिए।
2. तापमान कभी भी 13°C से ज्यादा नहीं होना चाहिए।
3. इससे प्रूफर में जाने से पहले यीस्ट को तापमान का झटका (shock) नहीं लगता।`,
            Marathi: `फ्लोर टाइम ही सर्वात महत्त्वाची स्टेप आहे.

या टप्प्यात ब्रेडचे तापमान 10°C ते 13°C दरम्यान येईपर्यंत ती बाहेर ठेवली जाते.

महत्त्वाचे:
1. तापमान 13°C पेक्षा जास्त कधीही होऊ देऊ नका.
2. यामुळे प्रूफरमध्ये जाण्यापूर्वी यीस्टला तापमान शॉक बसत नाही.`,
            Bangla: `ফ্লোর টাইম সবচেয়ে গুরুত্বপূর্ণ ধাপ।

এই ধাপে ব্রেডের তাপমাত্রা 10°C থেকে 13°C এর মধ্যে না আসা পর্যন্ত বাইরে রাখা হয়।

গুরুত্বপূর্ণ:
১. তাপমাত্রা কখনোই 13°C অতিক্রম করতে দেবেন না।
২. এটি প্রুফারে দেওয়ার আগে ইস্টকে তাপমাত্রার শক থেকে রক্ষা করে।`,
            Kannada: `ಫ್ಲೋರ್ ಟೈಮ್ ಅತ್ಯಂತ ಪ್ರಮುಖ ಹಂತವಾಗಿದೆ.

ಈ ಹಂತದಲ್ಲಿ ಬ್ರೆಡ್ ತಾಪಮಾನ 10°C ಮತ್ತು 13°C ನಡುವೆ ಬರುವವರೆಗೆ ಹೊರಗೆ ಇಡಲಾಗುತ್ತದೆ.

ಮುಖ್ಯ:
1. ತಾಪಮಾನ 13°C ಮೀರದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.
2. ಇದು ಪ್ರೂಫರ್‌ಗೆ ಹೋಗುವ ಮೊದಲು ಯೀಸ್ಟ್‌ಗೆ ಶಾಕ್ ಆಗುವುದನ್ನು ತಡೆಯುತ್ತದೆ.`
        }
    },
    {
        id: "proofing",
        name: "Proofing",
        image: "images/proofing.jpg",
        specs: ["Max: 6 trays", "20-min gap", "Touch template rim"],
        text: {
            English: `Proofing.

1. Proofer temperature: 100°F to 105°F.
2. Humidity: 80% to 85%.
3. Place only 6 trays at a time in the proofer.
4. Wait 20 minutes before placing the next 6 trays.
5. Proofed dough should touch the rim of the proofing template.

Overproofing causes wrinkles and collapse. Underproofing leaves bread small.`,
            Hindi: `प्रूफिंग।

1. प्रूफर का तापमान: 100°F से 105°F के बीच।
2. ह्यूमिडिटी: 80% से 85% के बीच।
3. एक बार में प्रूफर में केवल 6 ट्रे रखें।
4. अगली 6 ट्रे रखने से पहले 20 मिनट का अंतर रखें।
5. प्रूफ हुआ आटा प्रूफिंग टेम्पलेट के किनारे (rim) को छूना चाहिए।

ज्यादा प्रूफिंग से झुर्रियां पड़ती हैं और कम प्रूफिंग से ब्रेड छोटी रह जाती है।`,
            Marathi: `प्रूफिंग.

1. प्रूफर तापमान: 100°F ते 105°F.
2. ह्युमिडिटी: 80% ते 85%.
3. एका वेळी फक्त 6 ट्रे ठेवा.
4. पुढील 6 ट्रे ठेवण्यापूर्वी 20 मिनिटे थांबा.
5. पीठ प्रूफिंग टेम्पलेटच्या कडेला (rim) लागले पाहिजे.`,
            Bangla: `প্রুফিং।

১. প্রুফার তাপমাত্রা: 100°F থেকে 105°F।
২. হিউমিডিটি: 80% থেকে 85%।
৩. একসাথে মাত্র ৬টি ট্রে রাখুন।
৪. পরবর্তী ৬টি ট্রে রাখার আগে ২০ মিনিট অপেক্ষা করুন।
৫. ডো প্রুফিং টেমপ্লেটের কিনারায় (rim) স্পর্শ করতে হবে।`,
            Kannada: `ಪ್ರೂಫಿಂಗ್.

1. ಪ್ರೂಫರ್ ತಾಪಮಾನ: 100°F ದಿಂದ 105°F.
2. ಹ್ಯುಮಿಡಿಟಿ: 80% ದಿಂದ 85%.
3. ಒಂದೇ ಬಾರಿ ಕೇವಲ 6 ಟ್ರೇಗಳನ್ನು ಇಡಿ.
4. ಮುಂದಿನ 6 ಟ್ರೇ ಇಡುವ ಮೊದಲು 20 ನಿಮಿಷ ಕಾಯಿರಿ.
5. ಹಿಟ್ಟು ಪ್ರೂಫಿಂಗ್ ಟೆಂಪ್ಲೇಟ್ ಅಂಚನ್ನು (rim) ಮುಟ್ಟಬೇಕು.`
        }
    },
    {
        id: "baking",
        name: "Baking",
        image: "images/baking.jpg",
        specs: ["Oven: 350°F", "Digital: 12–14 min", "Analog: 13–22 min"],
        text: {
            English: `Baking.

1. Ensure the oven is calibrated and set to 350°F.
2. Analog dial oven: approx 13 to 22 minutes.
3. Digital oven: approx 12 to 14 minutes.
4. Always bake by golden brown colour, not just the timer.
5. Do not open the oven door repeatedly.
6. Fresh bread must be baked twice every day.`,
            Hindi: `बेकिंग।

1. ओवन कैलिब्रेटेड हो और तापमान 350°F पर सेट हो।
2. एनालॉग ओवन: लगभग 13 से 22 मिनट।
3. डिजिटल ओवन: लगभग 12 से 14 मिनट।
4. हमेशा सुनहरे भूरे रंग (golden brown) को देखकर बेक करें, सिर्फ टाइमर से नहीं।
5. बेकिंग के समय ओवन का दरवाजा बार-बार न खोलें।
6. हर रोज कम से कम दो बार ताजी ब्रेड बेक की जानी चाहिए।`,
            Marathi: `बेकिंग.

1. ओव्हनचे तापमान 350°F सेट करा.
2. अ‍ॅनालॉग ओव्हन: सुमारे 13 ते 22 मिनिटे.
3. डिजिटल ओव्हन: सुमारे 12 ते 14 मिनिटे.
4. फक्त टायमरवर न राहता सोनेरी तपकिरी रंग पाहून बेक करा.
5. ओव्हनचा दरवाजा वारंवार उघडू नका.`,
            Bangla: `বেকিং।

১. ওভেনের তাপমাত্রা 350°F সেট করুন।
২. অ্যানালগ ওভেন: প্রায় ১৩ থেকে ২২ মিনিট।
৩. ডিজিটাল ওভেন: প্রায় ১২ থেকে ১৪ মিনিট।
৪. শুধু টাইমার নয়, সোনালি বাদামী রঙ দেখে বেক করুন।
৫. বারবার ওভেনের দরজা খুলবেন না।`,
            Kannada: `ಬೇಕಿಂಗ್.

1. ಓವನ್ ತಾಪಮಾನವನ್ನು 350°F ಗೆ ಸೆಟ್ ಮಾಡಿ.
2. ಅನಲಾಗ್ ಓವನ್: ಸುಮಾರು 13 ರಿಂದ 22 ನಿಮಿಷಗಳು.
3. ಡಿಜಿಟಲ್ ಓವನ್: ಸುಮಾರು 12 ರಿಂದ 14 ನಿಮಿಷಗಳು.
4. ಕೇವಲ ಟೈಮರ್ ಅಲ್ಲದೆ ಗೋಲ್ಡನ್ ಬ್ರೌನ್ ಬಣ್ಣ ನೋಡಿ ಬೇಕ್ ಮಾಡಿ.
5. ಪದೇ ಪದೇ ಓವನ್ ಬಾಗಿಲು ತೆರೆಯಬೇಡಿ.`
        }
    },
    {
        id: "cooling",
        name: "Cooling",
        image: "images/cooling.jpg",
        specs: ["Time: 30 min", "Open-air rack", "Hot above cold"],
        text: {
            English: `Cooling.

In this step, we cool the bread for 30 minutes on the open-air rack.

Important cooling instructions:
1. Cool the bread for 30 minutes on the open-air rack.
2. Keep the hot bread above the cold bread.
3. Do not cool longer than required, or the bread may become dry.`,
            Hindi: `कूलिंग।

इस चरण में ब्रेड को खुले हवा वाले रैक पर 30 मिनट तक ठंडा किया जाता है।

महत्वपूर्ण निर्देश:
1. ब्रेड को खुले हवा वाले रैक पर 30 मिनट तक ठंडा करें।
2. गर्म ब्रेड को ठंडी ब्रेड के ऊपर रखें।
3. जरूरत से ज्यादा देर तक ठंडा करने पर ब्रेड सूख सकती है।`,
            Marathi: `कूलिंग.

या टप्प्यात ब्रेड खुल्या हवेच्या रॅकवर 30 मिनिटे थंड केली जाते.

महत्त्वाच्या सूचना:
1. ब्रेड खुल्या हवेच्या रॅकवर 30 मिनिटे थंड करा.
2. गरम ब्रेड थंड ब्रेडच्या वर ठेवा.
3. जास्त वेळ कूलिंग केल्यास ब्रेड कोरडी होऊ शकते.`,
            Bangla: `কুলিং।

এই ধাপে ব্রেড খোলা বাতাসের র‍্যাকে ৩০ মিনিট ঠান্ডা করা হয়।

গুরুত্বপূর্ণ নির্দেশাবলী:
১. ব্রেড খোলা বাতাসের র‍্যাকে ৩০ মিনিট ঠান্ডা করুন।
২. গরম ব্রেড ঠান্ডা ব্রেডের উপরে রাখুন।
৩. প্রয়োজনের চেয়ে বেশি সময় ঠান্ডা করলে ব্রেড শুকিয়ে যেতে পারে।`,
            Kannada: `ಕೂಲಿಂಗ್.

ಈ ಹಂತದಲ್ಲಿ ಬ್ರೆಡ್ ಅನ್ನು ತೆರೆದ ಗಾಳಿಯ ರ್ಯಾಕ್‌ನಲ್ಲಿ 30 ನಿಮಿಷಗಳ ಕಾಲ ತಣ್ಣಗಾಗಿಸಲಾಗುತ್ತದೆ.

ಮುಖ್ಯ ಸೂಚನೆಗಳು:
1. ಬ್ರೆಡ್ ಅನ್ನು ತೆರೆದ ಗಾಳಿಯ ರ್ಯಾಕ್‌ನಲ್ಲಿ 30 ನಿಮಿಷಗಳ ಕಾಲ ತಣ್ಣಗಾಗಿಸಿ.
2. ಬಿಸಿ ಬ್ರೆಡ್ ಅನ್ನು ತಣ್ಣನೆಯ ಬ್ರೆಡ್‌ನ ಮೇಲಿಡಿ.
3. ಹೆಚ್ಚು ಸಮಯ ತಣ್ಣಗಾಗಿಸಿದರೆ ಬ್ರೆಡ್ ಒಣಗಬಹುದು.`
        }
    },
    {
        id: "storing",
        name: "Storing",
        image: "images/storing.jpg",
        specs: ["Max: 9 breads / tray", "Must be completely cooled"],
        text: {
            English: `Storing.

In this final step, the breads are stored in the bread cabinet.

Important storing instructions:
1. Do not stack more than 9 breads in one tray.
2. Make sure the breads are completely cooled before placing them into the storage cabinet.

Storing warm bread causes wrinkles and loss of moisture.`,
            Hindi: `स्टोरिंग।

इस अंतिम चरण में ब्रेड को ब्रेड कैबिनेट में रखा जाता है।

स्टोरिंग के महत्वपूर्ण निर्देश:
1. एक ट्रे में 9 से ज्यादा ब्रेड एक के ऊपर एक न रखें।
2. ब्रेड को स्टोरेज कैबिनेट में रखने से पहले पूरी तरह ठंडा होना चाहिए।

गर्म ब्रेड रखने से झुर्रियां आ सकती हैं और नमी कम हो सकती है।`,
            Marathi: `स्टोरिंग.

या शेवटच्या टप्प्यात ब्रेड ब्रेड कॅबिनेटमध्ये ठेवली जाते.

स्टोरिंगसाठी महत्त्वाच्या सूचना:
1. एका ट्रेमध्ये 9 पेक्षा जास्त ब्रेड एकावर एक ठेवू नका.
2. ब्रेड स्टोरेज कॅबिनेटमध्ये ठेवण्यापूर्वी पूर्णपणे थंड झालेली असावी.`,
            Bangla: `স্টোরিং।

এই শেষ ধাপে ব্রেড ব্রেড ক্যাবিনেটে সংরক্ষণ করা হয়।

গুরুত্বপূর্ণ নির্দেশাবলী:
১. একটি ট্রেতে ৯টির বেশি ব্রেড রাখবেন না।
২. সংরক্ষণের আগে ব্রেড সম্পূর্ণ ঠান্ডা হতে হবে।`,
            Kannada: `ಸ್ಟೋರಿಂಗ್.

ಈ ಕೊನೆಯ ಹಂತದಲ್ಲಿ ಬ್ರೆಡ್ ಅನ್ನು ಬ್ರೆಡ್ ಕ್ಯಾಬಿನೆಟ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ.

ಪ್ರಮುಖ ಸೂಚನೆಗಳು:
1. ಒಂದು ಟ್ರೇಯಲ್ಲಿ 9 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ರೆಡ್‌ಗಳನ್ನು ಇಡಬೇಡಿ.
2. ಸಂಗ್ರಹಿಸುವ ಮೊದಲು ಬ್ರೆಡ್ ಸಂಪೂರ್ಣವಾಗಿ ತಣ್ಣಗಾಗಿರಬೇಕು.`
        }
    }
];

const voiceLanguages = {
    English: "en-IN",
    Hindi: "hi-IN",
    Marathi: "mr-IN",
    Bangla: "bn-IN",
    Kannada: "kn-IN"
};

const STORAGE_KEY = "subway_bread_sop_completed";

function loadCompleted() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
        return new Set();
    }
}

function saveCompleted(set) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    } catch (e) {}
}

const completedSteps = loadCompleted();
let activeListenButton = null;
let activeStepId = steps[0].id;

function stopAllSpeech() {
    try {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
    } catch (e) {}
    if (activeListenButton) {
        activeListenButton.textContent = "🔊 Listen";
        activeListenButton.classList.remove("playing");
        activeListenButton = null;
    }
}

function setActiveJumpButton(stepId) {
    activeStepId = stepId;
    document.querySelectorAll(".step-jump-btn").forEach(btn => {
        const isCurrent = btn.getAttribute("data-step") === stepId;
        btn.classList.toggle("active", isCurrent);
        if (isCurrent) {
            btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
    });
}

function updateProgressUI() {
    const count = completedSteps.size;
    const total = steps.length;
    const progressText = document.getElementById("progress-text");
    const progressFill = document.getElementById("progress-fill");

    if (progressText) progressText.textContent = `Progress: ${count} / ${total} Steps Completed`;
    if (progressFill) progressFill.style.width = `${(count / total) * 100}%`;

    steps.forEach(step => {
        const jumpBtn = document.querySelector(`.step-jump-btn[data-step="${step.id}"]`);
        const card = document.getElementById(step.id);
        const toggleBtn = card ? card.querySelector(".complete-toggle") : null;
        const isDone = completedSteps.has(step.id);

        if (jumpBtn) jumpBtn.classList.toggle("done", isDone);
        if (card) card.classList.toggle("completed", isDone);
        if (toggleBtn) {
            toggleBtn.classList.toggle("checked", isDone);
            toggleBtn.textContent = isDone ? "✓ Completed" : "Mark Complete";
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const quickNav = document.getElementById("quick-nav");
    const container = document.getElementById("steps-container");
    const globalSelect = document.getElementById("global-language");
    const cardControllers = [];

    steps.forEach((step, index) => {
        const num = String(index + 1).padStart(2, "0");

        // Big Jump Button
        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "step-jump-btn";
        jumpBtn.setAttribute("data-step", step.id);
        jumpBtn.innerHTML = `<span class="jump-num">${index + 1}</span><span>${step.name}</span>`;
        jumpBtn.addEventListener("click", () => {
            const target = document.getElementById(step.id);
            const toolbarHeight = document.querySelector(".sticky-toolbar")?.offsetHeight || 190;
            if (target) {
                const top = target.getBoundingClientRect().top + window.scrollY - toolbarHeight - 14;
                window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
                setActiveJumpButton(step.id);
            }
        });
        quickNav.appendChild(jumpBtn);

        // Step Card
        const card = document.createElement("section");
        card.className = "step-card";
        card.id = step.id;

        const specsHTML = step.specs
            .map(spec => `<span class="spec-badge">${spec}</span>`)
            .join("");

        card.innerHTML = `
            <div class="step-content">
                <div class="step-header-row">
                    <span class="step-number">STEP ${num}</span>
                    <button class="complete-toggle" type="button">Mark Complete</button>
                </div>

                <h2>${step.name}</h2>

                <div class="specs-row">${specsHTML}</div>

                <div class="language-section">
                    <span class="language-name">English</span>
                    <div class="languages">
                        <button type="button" data-language="English">English</button>
                        <button type="button" data-language="Hindi">हिंदी</button>
                        <button type="button" data-language="Marathi">मराठी</button>
                        <button type="button" data-language="Bangla">বাংলা</button>
                        <button type="button" data-language="Kannada">ಕನ್ನಡ</button>
                    </div>
                </div>

                <p class="step-description"></p>

                <div class="actions-row">
                    <button class="read-more" type="button">Read More</button>
                    <button class="listen-button" type="button">🔊 Listen</button>
                </div>
            </div>

            <div class="image-section">
                <div class="image-box">
                    <img
                        src="${step.image}"
                        alt="${step.name} step"
                        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                    >
                    <div class="image-placeholder">
                        <span>Add Image: ${step.image}</span>
                    </div>
                </div>
                <p class="image-caption">Step ${num}: ${step.name} Process</p>
            </div>
        `;

        container.appendChild(card);

        const description = card.querySelector(".step-description");
        const languageName = card.querySelector(".language-name");
        const readMore = card.querySelector(".read-more");
        const listenButton = card.querySelector(".listen-button");
        const completeBtn = card.querySelector(".complete-toggle");
        const languageButtons = card.querySelectorAll(".languages button");

        let selectedLanguage = "English";
        let expanded = false;

        function updateReadMore() {
            description.classList.remove("expanded");
            readMore.style.display = "none";
            readMore.textContent = "Read More";

            setTimeout(() => {
                if (description.scrollHeight > description.clientHeight + 2) {
                    readMore.style.display = "inline-block";
                }
            }, 50);
        }

        function changeLanguage(language) {
            if (activeListenButton === listenButton) {
                stopAllSpeech();
            }
            selectedLanguage = language;
            expanded = false;

            languageName.textContent = language;
            description.textContent = step.text[language] || step.text.English;

            languageButtons.forEach(btn => {
                btn.classList.toggle("active", btn.getAttribute("data-language") === language);
            });

            updateReadMore();
        }

        languageButtons.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                changeLanguage(btn.getAttribute("data-language"));
            });
        });

        readMore.addEventListener("click", () => {
            expanded = !expanded;
            description.classList.toggle("expanded", expanded);
            readMore.textContent = expanded ? "Read Less" : "Read More";
        });

        completeBtn.addEventListener("click", () => {
            if (completedSteps.has(step.id)) {
                completedSteps.delete(step.id);
            } else {
                completedSteps.add(step.id);
            }
            saveCompleted(completedSteps);
            updateProgressUI();
        });

        listenButton.addEventListener("click", () => {
            if (!("speechSynthesis" in window)) {
                alert("Your browser does not support text-to-speech.");
                return;
            }

            if (activeListenButton === listenButton) {
                stopAllSpeech();
                return;
            }

            stopAllSpeech();

            const speech = new SpeechSynthesisUtterance(description.textContent.trim());
            speech.lang = voiceLanguages[selectedLanguage] || "en-IN";
            speech.rate = 0.92;

            activeListenButton = listenButton;
            listenButton.textContent = "⏹ Stop";
            listenButton.classList.add("playing");

            speech.onend = stopAllSpeech;
            speech.onerror = stopAllSpeech;

            window.speechSynthesis.speak(speech);
        });

        changeLanguage("English");
        cardControllers.push(changeLanguage);
    });

    if (globalSelect) {
        globalSelect.addEventListener("change", (e) => {
            const lang = e.target.value;
            cardControllers.forEach(fn => fn(lang));
        });
    }

    // Highlight active step button on scroll
    window.addEventListener("scroll", () => {
        const toolbarHeight = document.querySelector(".sticky-toolbar")?.offsetHeight || 190;
        let current = steps[0].id;
        for (const step of steps) {
            const el = document.getElementById(step.id);
            if (el && el.getBoundingClientRect().top <= toolbarHeight + 45) {
                current = step.id;
            }
        }
        if (current !== activeStepId) {
            setActiveJumpButton(current);
        }
    }, { passive: true });

    updateProgressUI();
    setActiveJumpButton(steps[0].id);
});

window.addEventListener("beforeunload", stopAllSpeech);