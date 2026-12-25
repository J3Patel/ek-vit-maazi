// ─────────────────────────────────────────────────────────────
//  एक वीट माझी — all editable site content lives here.
//  Monthly update: add one entry to `donations` (newest last)
//  and set `currentOrg`. Nothing else needs to change.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Google Form for new members. Leave '' until the form exists —
  // the Join button then shows a "coming soon" note instead of breaking.
  formUrl: '',

  // WhatsApp number with country code, digits only, e.g. '919800000000'.
  // Leave '' to hide the WhatsApp button.
  whatsapp: '',

  startedYear: 2022,
  members: '१००+',          // shown as-is
  monthlyPool: 40000,       // typical monthly collection, ₹

  // This month's organisation. Set to null to hide the section.
  // { name, nameEn, place, type, note }
  currentOrg: null,

  // Donations made by the group (oldest first). amount: ₹ or null if in kind.
  // type: 'children' | 'oldage' | 'divyang' | 'education' | 'tribal' | 'shelter'
  donations: [
    { month: '2022-06', name: 'मिल के चलो असोसिएशन', nameEn: 'Mil Ke Chalo Association', place: 'अमळनेर', type: 'children', amount: 33001 },
    { month: '2022-09', name: 'ग्राममंगल — अन्नदाता योजना', nameEn: 'Grammangal, Annadata Yojana', place: 'डहाणू', type: 'tribal', amount: null, note: '२३० आदिवासी विद्यार्थ्यांचे भोजन' },
    { month: '2022-10', name: 'श्रावणबाळ आश्रम', nameEn: 'Shravanbal Ashram (Shri Mauli Pratishthan)', place: 'इंदापूर', type: 'oldage', amount: 39000, note: 'संगीत वाद्ये भेट' },
    { month: '2023-04', name: 'अजित फाउंडेशन', nameEn: 'Ajit Foundation', place: 'बार्शी', type: 'children', amount: 34101 },
    { month: '2023-07', name: 'सहवास बहुउद्देशीय संस्था', nameEn: 'Sahwas Bahuddeshiya Sanstha', place: 'एरंडोल, जळगाव', type: 'divyang', amount: 39501 },
    { month: '2023-08', name: 'कोकण कला व शिक्षण विकास संस्था — श्रीलोचन', nameEn: 'Kokan Kala va Shikshan Vikas Sanstha (ShriLochan)', place: 'पुणे', type: 'children', amount: 32501 },
    { month: '2024-01', name: 'सावली वृद्धाश्रम', nameEn: 'Sawali Old Age Home', place: '', type: 'oldage', amount: 40851 },
    { month: '2024-02', name: 'दिव्यांग बालगृह', nameEn: 'Divyang Balgruha', place: '', type: 'divyang', amount: 39310 },
    { month: '2024-03', name: 'मनोहर पाटील शिक्षण', nameEn: 'Manohar Patil Education', place: '', type: 'education', amount: 42808 },
    { month: '2024-04', name: 'समाजबंध', nameEn: 'Samajbandh', place: '', type: 'shelter', amount: 42477 },
    { month: '2024-07', name: 'वर्धिष्णू — आनंदघर', nameEn: 'Vardhishnu Anandghar', place: 'चोपडा', type: 'children', amount: 43101 },
    { month: '2024-10', name: 'राधाबाई हर्डीकर प्राणिजात मंगल संस्था — सुमती बालवन', nameEn: 'Radhabai Hardikar Sanstha (Sumati Balvan)', place: 'कात्रज, पुणे', type: 'children', amount: 39101 },
  ],

  // Thank-you letters shown in the gallery (images in assets/letters/).
  letters: [
    { file: 'vardhishnu.jpg', name: 'वर्धिष्णू', nameEn: 'Vardhishnu, Jalgaon' },
    { file: 'sahwas.jpg', name: 'सहवास', nameEn: 'Sahwas, Erandol' },
    { file: 'ajit.jpg', name: 'अजित फाउंडेशन', nameEn: 'Ajit Foundation, Barshi' },
    { file: 'kokan.jpg', name: 'कोकण कला व शिक्षण', nameEn: 'Kokan Kala, Mumbai–Pune' },
    { file: 'grammangal.jpg', name: 'ग्राममंगल', nameEn: 'Grammangal, Dahanu' },
  ],
};
