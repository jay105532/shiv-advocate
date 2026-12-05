Shiv Advocate & Associates — Website / Android Install Package

इस ZIP में:
- index.html: आपका V8 ऑफिस और ग्राहक पोर्टल
- manifest.webmanifest और icons: Android पर Install सुविधा
- sw.js: सीमित offline app-shell support

महत्वपूर्ण:
1. इसे Vercel पर HTTPS वेबसाइट के रूप में deploy करना होगा।
2. Deploy होने के बाद Android Chrome में वेबसाइट खोलें।
3. Chrome के मेन्यू में “Install app” या “Add to Home screen” चुनें।
4. Offline होने पर केवल app का खोलने वाला ढाँचा उपलब्ध होगा। Supabase login, ग्राहक डेटा,
   भुगतान, दस्तावेज़ और अन्य live सुविधाओं के लिए इंटरनेट आवश्यक है।
5. इस Service Worker में Supabase/API या निजी ग्राहक डेटा cache नहीं किया जाता।

यह ZIP तैयार है, लेकिन इससे अपने-आप Vercel पर deploy नहीं हुआ है।
