// بيانات الشخصيات والأسلحة - characters & weapons (prices are in-game coins only)
const CHARACTERS = [
  {id:'saif',  name:'سيف',  price:0,   hair:'#2b6cff', eye:'#18a0ff', skin:'#ffd9b8', outfit:'#f2f2f8', accent:'#ff4d4d', style:'spiky'},
  {id:'laila', name:'ليلى', price:150, hair:'#ff6fa5', eye:'#a23cff', skin:'#ffe0c8', outfit:'#7a3fc7', accent:'#ffd400', style:'ponytail'},
  {id:'yousef',name:'يوسف', price:250, hair:'#27c46e', eye:'#222222', skin:'#e8b88a', outfit:'#2a2a3a', accent:'#27c46e', style:'spiky'},
  {id:'nour',  name:'نور',  price:400, hair:'#ffd23f', eye:'#e0407a', skin:'#ffe0c8', outfit:'#e0407a', accent:'#ffffff', style:'long'}
];
const WEAPONS = [
  {id:'stick', name:'العصا',        price:0,   kind:'melee',  range:36, dmg:1, cd:18, col:'#c58b4a'},
  {id:'sword', name:'السيف',        price:100, kind:'melee',  range:52, dmg:2, cd:22, col:'#dfe8ff'},
  {id:'star',  name:'نجمة النينجا', price:200, kind:'ranged', speed:7,  dmg:1, cd:20, col:'#cfd8e3'},
  {id:'fire',  name:'كرة النار',    price:350, kind:'ranged', speed:6,  dmg:2, cd:26, col:'#ff7a1a', fire:true},
  // أسلحة النار الجديدة (كلها بتضرب نار، ولكل واحد شكل وطريقة مختلفة)
  {id:'flame', name:'شعلة النار',   price:450, kind:'flame',  dmg:1, cd:9,  range:104, col:'#ff8a1a', fire:true},
  {id:'lava',  name:'مدفع الحمم',   price:650, kind:'ranged', speed:5.5, dmg:4, cd:42, col:'#ff4a0a', fire:true, splash:46, big:true},
  {id:'phoenix',name:'قوس العنقاء', price:900, kind:'ranged', speed:9,  dmg:3, cd:24, col:'#ffb300', fire:true, pierce:2},
  {id:'inferno',name:'مدفع الجحيم', price:1200,kind:'ranged', speed:7,  dmg:6, cd:55, col:'#ff2a00', fire:true, splash:64, big:true, pierce:1}
];
const DEFAULT_KEYS = {left:['ArrowLeft','KeyA'], right:['ArrowRight','KeyD'], jump:['ArrowUp','KeyW','Space'], attack:['KeyX','KeyJ']};
// Image credits (all from Wikimedia Commons, free licences). Shown in the game under "المصادر".
// Backgrounds are cropped/resized for gameplay. Faraskour is a historical illustration, not a photograph.
// 2026-12-06: edge signatures cropped from Nile images and Faraskour; distracting signs/foreground faces excluded where possible.
const CREDITS = [
  {level:'دسوق', title:'Mosque of Saint Ibrahim El-Desouki5-Desouk.jpg', author:'Faris knight', license:'CC0 1.0', url:'https://commons.wikimedia.org/wiki/File:Mosque_of_Saint_Ibrahim_El-Desouki5-Desouk.jpg'},
  {level:'فوّة', title:'فوة المساكن - panoramio.jpg', author:'AboAlwe', license:'CC BY 3.0', url:'https://commons.wikimedia.org/wiki/File:فوة_المساكن_-_panoramio.jpg'},
  {level:'بلطيم', title:'بلطيم1.jpg', author:'Kafr El-Sheikh Governorate', license:'Public domain', url:'https://commons.wikimedia.org/wiki/File:بلطيم1.jpg'},
  {level:'كفر الشيخ', title:'Main building of Kafr El-Sheikh Governorate.JPG', author:'Faris El-Gwely', license:'CC BY-SA 3.0', url:'https://commons.wikimedia.org/wiki/File:Main_building_of_Kafr_El-Sheikh_Governorate.JPG'},
  {level:'بحيرة البرلس', title:'Burullus Lake sunset.jpg', author:'Mohamed Mostafa Abdelraheem', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Burullus_Lake_sunset.jpg'},
  {level:'طنطا', title:'Street scene in Tanta with the Ahmad al-Badawi Mosque in the background.jpg', author:'Faris knight', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Street_scene_in_Tanta_with_the_Ahmad_al-Badawi_Mosque_in_the_background.jpg'},
  {level:'سمنود', title:'نافورة في سمنود.jpg', author:'ديفيد عادل وهبة خليل 2', license:'CC0 1.0', url:'https://commons.wikimedia.org/wiki/File:نافورة_في_سمنود.jpg'},
  {level:'كفر الزيات', title:'غروب الشمس من محطة قطار كفر الزيات محافظة الغربية.jpg', author:'Mohammed Mahdy', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:غروب_الشمس_من_محطة_قطار_كفر_الزيات_محافظة_الغربية.jpg'},
  {level:'المحلة الكبرى', title:'El-Mahalla El-Kubra-art.JPG', author:'Faris El-Gwely', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:El-Mahalla_El-Kubra-art.JPG'},
  {level:'نيل الغربية', title:'مشهد ليلي لنيل مصر كفرالزيات محافظة الغربية2.jpg', author:'Mohammed Mahdy', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:مشهد_ليلي_لنيل_مصر_كفرالزيات_محافظة_الغربية2.jpg'},
  {level:'المنصورة', title:'Mansoura-Egypt-2013-(4).JPG', author:'Faris knight', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Mansoura-Egypt-2013-(4).JPG'},
  {level:'طلخا', title:'Talkha.JPG', author:'Faris El-Gwely', license:'CC BY-SA 3.0', url:'https://commons.wikimedia.org/wiki/File:Talkha.JPG'},
  {level:'ميت غمر', title:'Mit ghamr.JPG', author:'Yahia Mattar', license:'CC0 1.0', url:'https://commons.wikimedia.org/wiki/File:Mit_ghamr.JPG'},
  {level:'بلقاس', title:'براري بلقاس - Barrary-Belqas.jpg', author:'كومي مان', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:براري_بلقاس_-_Barrary-Belqas.jpg'},
  {level:'نيل المنصورة', title:'Mansoura nile at night.jpg', author:'Salahelshirbinii', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Mansoura_nile_at_night.jpg'},
  {level:'دمياط', title:'River Nile Damietta Section.jpg', author:'Mohamed Eissa', license:'CC BY-SA 3.0', url:'https://commons.wikimedia.org/wiki/File:River_Nile_Damietta_Section.jpg'},
  {level:'رأس البر', title:'شاطئ رأس البر 2.jpg', author:'Altorky22', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:شاطئ_رأس_البر_2.jpg'},
  {level:'فارسكور', title:'Egypt painted and described (1902) (14576556349).jpg', author:'Internet Archive Book Images', license:'No restrictions', url:'https://commons.wikimedia.org/wiki/File:Egypt_painted_and_described_(1902)_(14576556349).jpg'},
  {level:'كفر سعد', title:'Damietta El-Gadeeda City, Kafr Saad, Damietta Governorate, Egypt - panoramio.jpg', author:'hesham zaki', license:'CC BY 3.0', url:'https://commons.wikimedia.org/wiki/File:Damietta_El-Gadeeda_City,_Kafr_Saad,_Damietta_Governorate,_Egypt_-_panoramio.jpg'},
  {level:'نيل دمياط', title:'دمياط مساءا وجامع البحر.jpg', author:'Tarek Heikal', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:دمياط_مساءا_وجامع_البحر.jpg'},
  {level:'الزقازيق', title:'Zagazig, El-Hariry, Qesm Awal AZ Zagazig, Ash Sharqia Governorate, Egypt - panoramio (1).jpg', author:'Ameer Attia', license:'CC BY 3.0', url:'https://commons.wikimedia.org/wiki/File:Zagazig,_El-Hariry,_Qesm_Awal_AZ_Zagazig,_Ash_Sharqia_Governorate,_Egypt_-_panoramio_(1).jpg'},
  {level:'بلبيس', title:'Bilbeis 2023 bridge.jpg', author:'Dulquin', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Bilbeis_2023_bridge.jpg'},
  {level:'العاشر من رمضان', title:'مدخل مدينة العاشر من رمضان.jpg', author:'كريم رائد', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:مدخل_مدينة_العاشر_من_رمضان.jpg'},
  {level:'صان الحجر', title:'صان الحجر.jpg', author:'Sherin elsayed', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:صان_الحجر.jpg'},
  {level:'طريق الشرقية', title:'محافظة الشرقية - الزقازيق - أول طريق المنصورة.jpg', author:'Dr.walid reda ashour', license:'CC BY-SA 3.0', url:'https://commons.wikimedia.org/wiki/File:محافظة_الشرقية_-_الزقازيق_-_أول_طريق_المنصورة.jpg'},
  {level:'بنها', title:'Banha-st.jpg', author:'Faris knight', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Banha-st.jpg'},
  {level:'شبرا الخيمة', title:'شارع عبد الرؤوف من شرفة 01.jpg', author:'ديفيد عادل وهبة خليل 2', license:'CC0', url:'https://commons.wikimedia.org/wiki/File:شارع_عبد_الرؤوف_من_شرفة_01.jpg'},
  {level:'الخانكة', title:'Al khanka,Egypt.jpg', author:'Osamaelmasryosama', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Al_khanka,Egypt.jpg'},
  {level:'القناطر الخيرية', title:'El Qanater El Khayreya , photo by Hatem Moushir 16.jpg', author:'Hatem Moushir', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:El_Qanater_El_Khayreya_,_photo_by_Hatem_Moushir_16.jpg'},
  {level:'نيل القليوبية', title:'Nile river, Banha.jpg', author:'Farah Moustafa Sami', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Nile_river,_Banha.jpg'},
  {level:'شبين الكوم', title:'Menoufia University-2.jpg', author:'Faris knight', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Menoufia_University-2.jpg'},
  {level:'السادات', title:'SadatCity13.jpg', author:'Faris knight', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:SadatCity13.jpg'},
  {level:'قرية المنوفية', title:'Egyptian countryside 1.jpg', author:'مروه صقر', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Egyptian_countryside_1.jpg'},
  {level:'بحر شبين', title:'Shebin El-Kom Markaz.jpg', author:'Faris knight', license:'CC BY-SA 4.0', url:'https://commons.wikimedia.org/wiki/File:Shebin_El-Kom_Markaz.jpg'},
  {level:'نيل المنوفية', title:'نيل شبين الكوم.jpg', author:'Smile4death', license:'CC BY-SA 3.0', url:'https://commons.wikimedia.org/wiki/File:نيل_شبين_الكوم.jpg'},
  {level:"دمنهور", title:"Damanhour03.jpg", author:"Faris El-Gwely", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Damanhour03.jpg"},
  {level:"كفر الدوار", title:"Kafr El-Dawar.JPG", author:"Faris knight", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Kafr_El-Dawar.JPG"},
  {level:"رشيد", title:"ROSETTA SUNRISE.jpg", author:"Hesham Farouk Ragab", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:ROSETTA_SUNRISE.jpg"},
  {level:"وادي النطرون", title:"Coptic monastery in Wadi El Natrun, Egypt.jpg", author:"The Eloquent Peasant", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Coptic_monastery_in_Wadi_El_Natrun,_Egypt.jpg"},
  {level:"بحيرة إدكو", title:"Lake idku.jpg", author:"Mhmd yassen", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Lake_idku.jpg"},
  {level:"محطة الرمل", title:"Ramleh Station, Alexandria.jpg", author:"Abdelrhman 1990", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Ramleh_Station,_Alexandria.jpg"},
  {level:"قلعة قايتباي", title:"Citadel of Qaitbay 014.JPG", author:"لا روسا", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Citadel_of_Qaitbay_014.JPG"},
  {level:"مكتبة الإسكندرية", title:"Bibliotheca Alexandrina GLAM EGY 05.jpg", author:"Hassan Hamdy wahidy", license:"Public domain", url:"https://commons.wikimedia.org/wiki/File:Bibliotheca_Alexandrina_GLAM_EGY_05.jpg"},
  {level:"المنتزه", title:"Alexandria-MontazahPalace.jpg", author:"ASaber91", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Alexandria-MontazahPalace.jpg"},
  {level:"كورنيش الإسكندرية", title:"Egypt, Alexandria, The Corniche of Alexandria, Mediterranean Sea.jpg", author:"Vyacheslav Argenberg", license:"CC BY 4.0", url:"https://commons.wikimedia.org/wiki/File:Egypt,_Alexandria,_The_Corniche_of_Alexandria,_Mediterranean_Sea.jpg"},
  {level:"مرسى مطروح", title:"One of Marsa Matrouh's beaches.jpg", author:"NADERVISUALS", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:One_of_Marsa_Matrouh's_beaches.jpg"},
  {level:"شاطئ عجيبة", title:"Agaiba Beach, Marsa Matrouh00 (66).jpg", author:"لا روسا", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Agaiba_Beach,_Marsa_Matrouh00_(66).jpg"},
  {level:"سيدي عبد الرحمن", title:"Beach in Sidi Abdel Rahman.jpg", author:"Safe My Edit", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Beach_in_Sidi_Abdel_Rahman.jpg"},
  {level:"سيوة", title:"Palm trees in Siwa oasis.jpg", author:"Ghada M. Elshazly", license:"CC BY-SA 4.0", url:"https://commons.wikimedia.org/wiki/File:Palm_trees_in_Siwa_oasis.jpg"},
  {level:"صحراء مطروح", title:"Qism Moursy Matrouh, Matrouh Governorate, Egypt - panoramio.jpg", author:"Mujaddara", license:"CC BY-SA 3.0", url:"https://commons.wikimedia.org/wiki/File:Qism_Moursy_Matrouh,_Matrouh_Governorate,_Egypt_-_panoramio.jpg"},
];
const PHOTOS = { fuwwah:'bg_fuwwah.jpg', baltim:'bg_baltim.jpg', city:'bg_city.jpg', desouk:'bg_desouk.jpg', burullus:'bg_burullus.jpg',
  tanta:'bg_tanta.jpg', samannoud:'bg_samannoud.jpg', kafrzayat:'bg_kafrzayat.jpg', mahalla:'bg_mahalla.jpg', nile:'bg_nile.jpg',
  mansoura:'bg_mansoura.jpg', talkha:'bg_talkha.jpg', mitghamr:'bg_mitghamr.jpg', belqas:'bg_belqas.jpg', nilemansoura:'bg_nilemansoura.jpg',
  damietta:'bg_damietta.jpg', raselbar:'bg_raselbar.jpg', faraskour:'bg_faraskour.jpg', kafrsaad:'bg_kafrsaad.jpg', niledamietta:'bg_niledamietta.jpg',
  zagazig:'bg_zagazig.jpg', bilbeis:'bg_bilbeis.jpg', ramadan10:'bg_ramadan10.jpg', sanelagar:'bg_sanelagar.jpg', sharqiaroad:'bg_sharqiaroad.jpg',
  banha:'bg_banha.jpg', shubra:'bg_shubra.jpg', khanka:'bg_khanka.jpg', qanater:'bg_qanater.jpg', nileqalyubia:'bg_nileqalyubia.jpg',
  shebin:'bg_shebin.jpg', sadat:'bg_sadat.jpg', village:'bg_village.jpg', canal:'bg_canal.jpg', nilemenoufia:'bg_nilemenoufia.jpg',
  damanhour:'bg_damanhour.jpg', dawar:'bg_dawar.jpg', rashid:'bg_rashid.jpg', natrun:'bg_natrun.jpg', idku:'bg_idku.jpg',
  alex_raml:'bg_alex_raml.jpg', alex_qaitbay:'bg_alex_qaitbay.jpg', alex_library:'bg_alex_library.jpg', alex_montazah:'bg_alex_montazah.jpg', alex_corniche:'bg_alex_corniche.jpg',
  matrouh_city:'bg_matrouh_city.jpg', matrouh_agiba:'bg_matrouh_agiba.jpg', matrouh_sidi:'bg_matrouh_sidi.jpg', matrouh_siwa:'bg_matrouh_siwa.jpg', matrouh_desert:'bg_matrouh_desert.jpg' };

const SOUND_CREDITS = [
  {name:'زقزقة عصافير', title:'Birds chirping in a garden.ogg', author:'Akum20', license:'CC0'},
  {name:'مياه جارية (النيل/البحيرة)', title:'433589 jackthemurray stream-river-water-up-close.wav', author:'jackthemurray', license:'CC0'},
  {name:'ضوضاء شارع', title:'Sunday in the city street noise1.ogg', author:'cori', license:'Public domain'},
  {name:'زحمة ناس', title:'Shopping mall less crowded.ogg', author:'natalie', license:'Public domain'}
];
// which ambience plays in which scene (volume 0..1)
const SCENE_SOUNDS = { fuwwah:{birds:.35,traffic:.25,crowd:.15}, desouk:{birds:.3,traffic:.3,crowd:.25}, baltim:{birds:.2,water:.45}, city:{traffic:.4,crowd:.25,birds:.15}, burullus:{water:.5,birds:.15},
  tanta:{traffic:.4,crowd:.3,birds:.12}, samannoud:{traffic:.35,crowd:.28,birds:.15}, kafrzayat:{birds:.25,traffic:.3,water:.18}, mahalla:{traffic:.4,crowd:.3,birds:.1}, nile:{water:.5,birds:.12},
  mansoura:{traffic:.4,crowd:.3,birds:.15}, talkha:{traffic:.35,crowd:.3,birds:.15}, mitghamr:{traffic:.3,crowd:.25,birds:.2}, belqas:{birds:.35,water:.2,traffic:.12}, nilemansoura:{water:.5,birds:.12},
  damietta:{traffic:.35,crowd:.3,birds:.15}, raselbar:{water:.45,birds:.3,crowd:.2}, faraskour:{birds:.3,water:.25,traffic:.18}, kafrsaad:{traffic:.3,birds:.25,crowd:.2}, niledamietta:{water:.5,birds:.12}, zagazig:{traffic:.4,crowd:.3,birds:.12}, bilbeis:{water:.25,traffic:.3,birds:.2}, ramadan10:{traffic:.45,crowd:.25,birds:.1}, sanelagar:{birds:.35,traffic:.15}, sharqiaroad:{traffic:.35,birds:.3,water:.2}, banha:{traffic:.45,crowd:.3,birds:.15}, shubra:{traffic:.5,crowd:.35,birds:.08}, khanka:{traffic:.3,birds:.25}, qanater:{water:.45,birds:.3,crowd:.2}, nileqalyubia:{water:.55,birds:.15},
  shebin:{traffic:.35,crowd:.25,birds:.15}, sadat:{traffic:.3,birds:.25,crowd:.15}, village:{birds:.4,traffic:.15}, canal:{water:.5,birds:.25}, nilemenoufia:{water:.55,birds:.15},
  damanhour:{traffic:.4,crowd:.3,birds:.12}, dawar:{traffic:.35,crowd:.25,birds:.15}, rashid:{water:.45,birds:.25,crowd:.15}, natrun:{birds:.25,water:.12}, idku:{water:.55,birds:.2} };
// Journey order of all 27 governorates. A governorate becomes playable when a chapter with the same Arabic name exists in CHAPTERS (levels.js).
const ALL_GOVERNORATES = ['كفر الشيخ','الغربية','الدقهلية','دمياط','الشرقية','المنوفية','القليوبية','البحيرة','الإسكندرية','مطروح','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','القاهرة','الجيزة','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد'];
