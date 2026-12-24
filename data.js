/* כל טקסט הוא [עברית, English, ไทย]. אין כאן שום פרט אישי: פרטי הטיול מוצפנים ב-trip.enc.json */
const PHRASES={
basic:{t:['בסיס','Basics','พื้นฐาน'],i:'chat',p:[
 ['שלום','Hello','สวัสดีครับ'],['תודה רבה','Thank you very much','ขอบคุณมากครับ'],['סליחה','Excuse me, sorry','ขอโทษครับ'],
 ['כן','Yes','ใช่ครับ'],['לא','No','ไม่ครับ'],['לא, תודה','No, thank you','ไม่เป็นไรครับ ขอบคุณครับ'],
 ['אני לא מבין','I do not understand','ผมไม่เข้าใจครับ'],['אתה מדבר אנגלית?','Do you speak English?','คุณพูดภาษาอังกฤษได้ไหมครับ'],
 ['אפשר לדבר לאט?','Could you speak slowly?','พูดช้า ๆ หน่อยได้ไหมครับ'],['אפשר לכתוב את זה?','Could you write it down?','ช่วยเขียนให้หน่อยได้ไหมครับ'],
 ['איפה השירותים?','Where is the toilet?','ห้องน้ำอยู่ที่ไหนครับ'],['מה סיסמת ה-Wi-Fi?','What is the Wi-Fi password?','รหัสไวไฟคืออะไรครับ']]},
taxi:{t:['מונית','Taxi','แท็กซี่'],i:'car',p:[
 ['תפעיל מונה בבקשה','Please turn on the meter','กรุณาเปิดมิเตอร์ด้วยครับ'],['כמה זה עולה לשם?','How much is it to go there?','ไปที่นั่นราคาเท่าไหร่ครับ'],
 ['זה יקר מדי','That is too expensive','แพงเกินไปครับ'],['סע בכביש המהיר, אני משלם את האגרה','Take the expressway, I will pay the toll','ขึ้นทางด่วนได้เลยครับ ผมจ่ายค่าทางด่วนเอง'],
 ['כמה זמן הנסיעה?','How long will it take?','ใช้เวลานานเท่าไหร่ครับ'],['תעצור כאן בבקשה','Please stop here','กรุณาจอดตรงนี้ครับ'],
 ['תחכה לי כאן חמש דקות','Please wait here five minutes','กรุณารอผมตรงนี้ห้านาทีครับ'],['לשדה התעופה סוברנבומי','To Suvarnabhumi Airport','ไปสนามบินสุวรรณภูมิครับ'],
 ['יש לך עודף מאלף באט?','Do you have change for 1,000 baht?','มีเงินทอนแบงก์พันไหมครับ']]},
food:{t:['אוכל','Food','อาหาร'],i:'bowl',p:[
 ['אפשר תפריט באנגלית?','May I have an English menu?','ขอเมนูภาษาอังกฤษหน่อยครับ'],['לא חריף בכלל','Not spicy at all','ขอไม่เผ็ดเลยครับ'],
 ['קצת חריף','A little spicy','ขอเผ็ดน้อยครับ'],['בלי חזיר','No pork','ไม่ใส่หมูครับ'],['בלי פירות ים','No seafood','ไม่ใส่อาหารทะเลครับ'],
 ['יש בזה בוטנים?','Are there peanuts in this?','อันนี้มีถั่วลิสงไหมครับ'],['אני אלרגי לבוטנים','I am allergic to peanuts','ผมแพ้ถั่วลิสงครับ'],['מה אתה ממליץ?','What do you recommend?','แนะนำเมนูอะไรดีครับ'],
 ['אני רוצה את זה','I would like this one','เอาอันนี้ครับ'],['מים בבקשה','Water, please','ขอน้ำเปล่าครับ'],['בלי קרח','No ice','ไม่ใส่น้ำแข็งครับ'],
 ['לקחת, בבקשה','To take away, please','ใส่ห่อกลับบ้านครับ'],['חשבון בבקשה','The bill, please','เก็บเงินด้วยครับ']]},
hotel:{t:['מלון','Hotel','โรงแรม'],i:'bed',p:[
 ['יש לי הזמנה','I have a reservation','ผมจองห้องไว้ครับ'],['החדר כבר שולם','The room is already paid','ค่าห้องชำระแล้วครับ'],
 ['אפשר להיכנס מוקדם?','Can I check in early?','ขอเช็คอินก่อนเวลาได้ไหมครับ'],['אפשר לצאת מאוחר?','Can I check out late?','ขอเช็คเอาท์ช้าหน่อยได้ไหมครับ'],
 ['אפשר להשאיר כאן את התיק עד הערב?','Can I leave my bag here until evening?','ฝากกระเป๋าไว้ที่นี่ถึงเย็นได้ไหมครับ'],['המזגן לא עובד','The air conditioner is not working','แอร์ไม่ทำงานครับ'],
 ['אין מים חמים','There is no hot water','ในห้องน้ำไม่มีน้ำอุ่นครับ'],['אפשר מגבות נקיות?','May I have clean towels?','ขอผ้าเช็ดตัวใหม่หน่อยครับ'],
 ['אפשר את הפיקדון בחזרה?','May I have my deposit back?','ขอเงินมัดจำคืนด้วยครับ'],['יש חדר פנוי הלילה?','Do you have a room for tonight?','คืนนี้มีห้องว่างไหมครับ']]},
move:{t:['אוטובוס ומעבורת','Bus and ferry','รถบัสและเรือ'],i:'ship',p:[
 ['איפה עולים למעבורת?','Where do I board the ferry?','ขึ้นเรือที่ไหนครับ'],['זה האוטובוס לקוסמוי?','Is this the bus to Koh Samui?','คันนี้ไปเกาะสมุยใช่ไหมครับ'],
 ['מתי יוצאים?','When do we leave?','ออกกี่โมงครับ'],['איפה לשים את המזוודה?','Where do I put my luggage?','วางกระเป๋าไว้ที่ไหนครับ'],
 ['כמה זמן העצירה?','How long is this stop?','จอดพักนานเท่าไหร่ครับ'],['כרטיס אחד בבקשה','One ticket, please','ขอตั๋วหนึ่งใบครับ'],
 ['פספסתי את האוטובוס, מתי הבא?','I missed the bus. When is the next one?','ผมตกรถครับ คันต่อไปกี่โมงครับ'],['תגיד לי מתי לרדת','Please tell me when to get off','ช่วยบอกผมตอนถึงที่ลงด้วยครับ']]},
bike:{t:['קטנוע','Scooter','มอเตอร์ไซค์'],i:'bike',p:[
 ['כמה עולה ליום?','How much per day?','ค่าเช่าวันละเท่าไหร่ครับ'],['כמה עולה לשבוע?','How much per week?','ค่าเช่าหนึ่งสัปดาห์เท่าไหร่ครับ'],
 ['המחיר כולל ביטוח?','Is insurance included?','ราคานี้รวมประกันภัยไหมครับ'],['אפשר פיקדון במזומן במקום דרכון?','Can I leave a cash deposit instead of my passport?','ขอวางมัดจำเป็นเงินสดแทนพาสปอร์ตได้ไหมครับ'],
 ['אפשר קסדה?','May I have a helmet?','ขอหมวกกันน็อคด้วยครับ'],['השריטה הזאת כבר הייתה, אני מצלם','This scratch was already here, I am taking a photo','รอยนี้มีอยู่ก่อนแล้วครับ ผมขอถ่ายรูปไว้'],
 ['למלא מיכל בבקשה','Fill it up, please','เติมเต็มถังครับ'],['הקטנוע לא נדלק','The scooter does not start','รถสตาร์ทไม่ติดครับ']]},
shop:{t:['קניות','Shopping','ซื้อของ'],i:'bag',p:[
 ['כמה זה עולה?','How much is this?','อันนี้ราคาเท่าไหร่ครับ'],['אפשר הנחה?','Can you give a discount?','ลดราคาได้ไหมครับ'],
 ['אפשר לשלם בכרטיס?','Can I pay by card?','จ่ายด้วยบัตรได้ไหมครับ'],['יש מידה גדולה יותר?','Do you have a bigger size?','มีไซส์ใหญ่กว่านี้ไหมครับ'],
 ['אפשר למדוד?','Can I try it on?','ขอลองได้ไหมครับ'],['זה מקורי?','Is it genuine?','ของแท้ไหมครับ'],['יש אחריות?','Is there a warranty?','มีประกันไหมครับ'],
 ['אפשר קבלה?','Can I have a receipt?','ขอใบเสร็จด้วยครับ'],['אפשר טופס להחזר מס?','May I have the VAT refund form?','ขอแบบฟอร์มคืนภาษีนักท่องเที่ยวด้วยครับ'],['רק מסתכל, תודה','Just looking, thank you','ขอดูก่อนนะครับ ขอบคุณครับ']]},
med:{t:['רופא ובית מרקחת','Doctor and pharmacy','หมอและร้านยา'],i:'plus',p:[
 ['איפה בית מרקחת?','Where is a pharmacy?','ร้านขายยาอยู่ที่ไหนครับ'],['אני צריך רופא','I need a doctor','ผมต้องการพบหมอครับ'],
 ['כואב לי כאן','It hurts here','ผมเจ็บตรงนี้ครับ'],['כואבת לי הבטן','I have a stomach ache','ผมปวดท้องครับ'],['יש לי שלשול','I have diarrhoea','ผมท้องเสียครับ'],
 ['יש לי חום','I have a fever','ผมมีไข้ครับ'],['יש לי כאב ראש','I have a headache','ผมปวดหัวครับ'],['עקץ אותי חרק','An insect stung or bit me','ผมโดนแมลงกัดต่อยครับ'],['נצרבתי ממדוזה','I was stung by a jellyfish','ผมโดนแมงกะพรุนครับ'],['נשך אותי כלב או קוף','I was bitten by a dog or a monkey','ผมโดนหมาหรือลิงกัดครับ'],['הכיש אותי נחש','I was bitten by a snake','ผมโดนงูกัดครับ'],
 ['נפלתי מקטנוע','I fell off a scooter','ผมขี่มอเตอร์ไซค์ล้มครับ'],['כמה פעמים ביום לקחת?','How many times a day do I take it?','กินวันละกี่ครั้งครับ'],
 ['יש לי ביטוח נסיעות','I have travel insurance','ผมมีประกันการเดินทางครับ'],['אני צריך אישור לביטוח','I need a document for my insurance','ขอเอกสารสำหรับเบิกประกันด้วยครับ']]},
help:{t:['עזרה','Help','ช่วยเหลือ'],i:'alert',p:[
 ['אני צריך עזרה','I need help','ช่วยผมด้วยครับ'],['תזמין אמבולנס','Please call an ambulance','กรุณาเรียกรถพยาบาลครับ'],
 ['תתקשר למשטרת התיירות','Please call the tourist police','กรุณาโทรหาตำรวจท่องเที่ยวครับ'],['איבדתי את הדרכון','I lost my passport','ผมทำพาสปอร์ตหายครับ'],
 ['גנבו לי את התיק','My bag was stolen','กระเป๋าผมถูกขโมยครับ'],['איבדתי את הטלפון','I lost my phone','ผมทำโทรศัพท์หายครับ'],
 ['הלכתי לאיבוד','I am lost','ผมหลงทางครับ'],['אפשר להטעין כאן טלפון?','May I charge my phone here?','ขอชาร์จโทรศัพท์ที่นี่ได้ไหมครับ'],['איפה יש כספומט?','Where is an ATM?','ตู้เอทีเอ็มอยู่ที่ไหนครับ']]}};
/* תשובות בלחיצה לצד התאילנדי */
const REPLIES=[
 ['כן','Yes','ใช่'],['לא','No','ไม่ใช่'],['אפשר','Yes, you can','ได้'],['אי אפשר','No, you cannot','ไม่ได้'],
 ['יש','Yes, there is','มี'],['אין','No, there is none','ไม่มี'],['לחכות רגע','Wait a moment','รอสักครู่'],['לא יודע','I do not know','ไม่ทราบ'],
 ['לבוא איתי','Come with me','ตามมาทางนี้'],['סגור עכשיו','Closed now','ปิดแล้ว'],['לשלם כאן','Pay here','จ่ายเงินที่นี่'],['רק מזומן','Cash only','รับเงินสดเท่านั้น']];
const DIRS=[['ימינה','Turn right','เลี้ยวขวา','right'],['שמאלה','Turn left','เลี้ยวซ้าย','left'],['ישר','Go straight','ตรงไป','up'],['לחזור אחורה','Go back','ย้อนกลับไป','down'],
 ['קרוב, אפשר ברגל','Close, you can walk','ใกล้ เดินไปได้','walk'],['רחוק, צריך לנסוע','Far, you need a ride','ไกล ต้องนั่งรถ','car'],['קומה למעלה','One floor up','ขึ้นไปหนึ่งชั้น','up'],['קומה למטה','One floor down','ลงไปหนึ่งชั้น','down']];
const UNITS=[['באט','baht','บาท'],['דקות','minutes','นาที'],['שעות','hours','ชั่วโมง'],['ק״מ','km','กิโลเมตร'],['פעמים','times','ครั้ง'],['בשעה','at','เวลา (น.)']];
const SOS=[['1155',['משטרת התיירות, מדברים אנגלית','Tourist police, English spoken','ตำรวจท่องเที่ยว']],['1669',['אמבולנס','Ambulance','รถพยาบาล']],['191',['משטרה','Police','ตำรวจ']],['199',['מכבי אש','Fire','ดับเพลิง']],
 ['+6622049290',['שגרירות ישראל, חירום','Embassy of Israel, emergency','สถานทูตอิสราเอล ฉุกเฉิน'],'+66 2 204 9290'],['+6622049200',['שגרירות ישראל, מרכזייה','Embassy of Israel, main line','สถานทูตอิสราเอล'],'+66 2 204 9200']];
const TIPS=[
 ['כספומט: לבחור חיוב בבאט, בלי המרה (Without conversion). העמלה בערך 250 עד 350 באט למשיכה.','ATM: choose to be charged in baht, without conversion. The fee is about 250 to 350 baht each time.','ตู้เอทีเอ็ม: เลือกคิดเงินเป็นบาท ไม่ต้องแปลงสกุลเงิน ค่าธรรมเนียมประมาณ 250–350 บาทต่อครั้ง'],
 ['סיגריה אלקטרונית אסורה בתאילנד, גם להחזיק. להשאיר בבית.','E-cigarettes are illegal in Thailand, even to carry. Leave them at home.','บุหรี่ไฟฟ้าผิดกฎหมายในประเทศไทย ห้ามพกพา'],
 ['קטנוע: רק עם רישיון ישראלי לאופנוע יחד עם רישיון בינלאומי שכולל אופנוע, קסדה וביטוח שמכסה רכיבה.','Scooter: only with your Israeli motorcycle licence plus an international permit that covers motorcycles, a helmet, and insurance that covers riding.','มอเตอร์ไซค์: ต้องมีใบขับขี่มอเตอร์ไซค์ของอิสราเอลพร้อมใบขับขี่สากลที่ครอบคลุมมอเตอร์ไซค์ หมวกกันน็อค และประกันที่คุ้มครองการขี่มอเตอร์ไซค์'],
 ['לא להשאיר דרכון כפיקדון. להציע מזומן או צילום.','Do not leave your passport as a deposit. Offer cash or a photocopy.','อย่าวางพาสปอร์ตเป็นมัดจำ ให้ใช้เงินสดหรือสำเนาแทน'],
 ['במקדשים: כתפיים וברכיים מכוסות, נעליים בחוץ.','Temples: cover shoulders and knees, shoes off.','วัด: แต่งกายสุภาพ ปิดไหล่และเข่า ถอดรองเท้า'],
 ['אומרים לך שמקדש סגור היום ומציעים סיבוב בטוקטוק? זו הונאה מוכרת. להמשיך ללכת.','Told a temple is closed and offered a tuk-tuk tour? It is a known scam. Keep walking.','ถ้ามีคนบอกว่าวัดปิดแล้วชวนขึ้นตุ๊กตุ๊ก ให้ระวังการหลอกลวง'],
 ['לא לשתות מים מהברז. בקבוק בכל 7-Eleven.','Do not drink tap water. Bottled water is sold at every 7-Eleven.','อย่าดื่มน้ำก๊อก ซื้อน้ำขวดได้ที่ 7-Eleven'],
 ['לא להעליב את בית המלוכה, גם לא בצחוק. זו עבירה חמורה.','Never insult the royal family, even as a joke. It is a serious crime.','ห้ามดูหมิ่นสถาบันพระมหากษัตริย์ เป็นความผิดร้ายแรง']];
/* טקסטי הממשק */
const UI={
 link:['לאתר','Website','เว็บไซต์'], reserved:['הוזמן','Booked','จองแล้ว'],onway:['בדרך','On the way','กำลังเดินทาง'],lands:['הגעה','Arrives','ถึง'],here:['אתה כאן','You are here','คุณอยู่ที่นี่'],where:['איפה אתה עכשיו?','Where are you now?','ตอนนี้คุณอยู่ที่ไหน'],goto:['לאן נוסעים?','Where to?','ไปที่ไหน'],sayit:['להגיד לו','Say it','พูดประโยคนี้'],own:['לכתוב משהו אחר','Write something else','พิมพ์อย่างอื่น'],app:['תאילנד שלי','My Thailand','เมืองไทยของฉัน'],today:['היום','Today','วันนี้'],trip:['הטיול','Trip','ทริป'],talk:['לדבר','Talk','คุย'],show:['להראות','Show','แสดง'],docs:['מסמכים','Papers','เอกสาร'],
 sos:['חירום','Emergency','ฉุกเฉิน'],back:['חזרה','Back','กลับ'],close:['סגור','Close','ปิด'],save:['שמור','Save','บันทึก'],del:['מחק','Delete','ลบ'],sure:['ללחוץ שוב כדי למחוק','Tap again to delete','แตะอีกครั้งเพื่อลบ'],edit:['עריכה','Edit','แก้ไข'],add:['הוספה','Add','เพิ่ม'],
 play:['השמע','Play','ฟังเสียง'],map:['מפה','Map','แผนที่'],call:['חייג','Call','โทร'],driver:['הראה לנהג','Show the driver','ให้คนขับดู'],proof:['האישור','Proof','หลักฐาน'],
 booked:['סגור ומשולם','Booked, paid','จองและจ่ายแล้ว'],planned:['רק תוכנית','Plan only','ยังเป็นแค่แผน'],missing:['עוד לא הוזמן','Not booked yet','ยังไม่ได้จอง'],
 next:['הדבר הבא','Up next','ถัดไป'],nowdo:['מה עושים עכשיו','What to do now','สิ่งที่ต้องทำตอนนี้'],allsteps:['כל השלבים','All steps','ทุกขั้นตอน'],left:['נשאר לסדר','Still to do','สิ่งที่ต้องทำ'],alldone:['הכל מסודר','All done','เสร็จหมดแล้ว'],
 tools:['כלים מהירים','Quick tools','เครื่องมือด่วน'],officer:['פקיד הגבולות','Border officer','เจ้าหน้าที่ ตม.'],officersub:['תשובה גדולה לכל שאלה','A large answer to every question','คำตอบตัวใหญ่สำหรับทุกคำถาม'],
 taxi2:['כרטיסים לנהג','Driver cards','การ์ดให้คนขับดู'],money:['באט לשקל','Baht to shekel','บาทเป็นเชเกล'],tips:['טוב לדעת','Good to know','ควรรู้'],baht:['באט','Baht','บาท'],ils:['שקלים','Shekels','เชเกล'],
 rate:['לפי השער שלמטה, אפשר לעדכן אותו','Uses the rate below, which you can change','ใช้อัตราด้านล่าง แก้ไขได้'],rate1:['שקלים ל-100 באט','Shekels per 100 baht','เชเกลต่อ 100 บาท'],
 route:['המסלול','Route','เส้นทาง'],flights:['טיסות','Flights','เที่ยวบิน'],hotels:['מלונות','Hotels','โรงแรม'],moves:['הסעות','Transfers','การเดินทาง'],places:['מקומות','Places','สถานที่'],todo:['משימות','Tasks','งานที่ต้องทำ'],
 addhotel:['הוסף מלון','Add a hotel','เพิ่มโรงแรม'],nights:['לילות','nights','คืน'],ideas:['רעיונות בלבד, שום דבר לא הוזמן','Ideas only, nothing is booked','เป็นไอเดียเท่านั้น ยังไม่ได้จอง'],
 talkh:['מה להגיד לו?','What do you want to say?','คุณอยากพูดอะไร'],talkp:['כתוב בעברית, או לחץ על המיקרופון במקלדת','Type, or tap the mic on the keyboard','พิมพ์ หรือแตะไมค์บนแป้นพิมพ์'],talkgo:['הראה לו בתאית','Show it in Thai','แสดงเป็นภาษาไทย'],
 speak:['לדבר','Speak','พูด'],listening:['מקשיב…','Listening…','กำลังฟัง…'],translating:['מתרגם…','Translating…','กำลังแปล…'],
 ready:['משפטים מוכנים','Ready phrases','ประโยคสำเร็จรูป'],recent:['אמרת לאחרונה','Recent','ล่าสุด'],reply:['הוא ענה','They answered','คำตอบ'],more:['המשך שיחה','Continue','คุยต่อ'],end:['סיום','Finish','จบ'],
 again:['הראה לו שוב','Show again','แสดงอีกครั้ง'],listen:['בוא נשמע אותו','Let them talk','ให้เขาพูดก่อน'],
 noNet:['אין אינטרנט, או שהתרגום לא זמין. המשפטים המוכנים והתשובות בלחיצה עובדים תמיד.','No internet, or translation is unavailable. Ready phrases and tap answers always work.','ไม่มีอินเทอร์เน็ตหรือแปลไม่ได้ ประโยคสำเร็จรูปยังใช้ได้'],
 quota:['נגמרה מכסת התרגום החינמי להיום. אפשר להמשיך ב-Google Translate.','The free translation limit for today is used up. Continue in Google Translate.','โควตาแปลฟรีวันนี้หมดแล้ว ใช้ Google Translate ต่อได้'],
 gt:['פתח ב-Google Translate','Open in Google Translate','เปิดใน Google Translate'],photo:['לתרגם שלט או תפריט','Translate a sign or menu','แปลป้ายหรือเมนู'],
 photop:['הקישור פותח את Google Translate באינטרנט. כדי שזה יעבוד גם בלי קליטה, להתקין את האפליקציה שלו ולהוריד בה תאית, ואז לפתוח בה את המצלמה.','The link opens Google Translate online. To use it with no signal, install its app, download Thai in it, and open the camera there.','ลิงก์นี้เปิด Google Translate ออนไลน์ หากต้องการใช้ออฟไลน์ ให้ติดตั้งแอปและดาวน์โหลดภาษาไทย แล้วเปิดกล้องในแอป'],
 privacy:['הטקסט החופשי נשלח לשירות תרגום באינטרנט. לא לכתוב בו מספרי דרכון או כרטיס.','Free text is sent to an online translation service. Do not type passport or card numbers.','ข้อความจะถูกส่งไปยังบริการแปลออนไลน์ อย่าพิมพ์เลขพาสปอร์ตหรือบัตร'],
 showh:['להראות למישהו','Show someone','แสดงให้คนอื่นดู'],showp:['לחיצה פותחת מסך מלא, גדול וברור','Tap for a full, large, clear screen','แตะเพื่อเปิดหน้าจอขนาดใหญ่'],
 qh:['מה הפקיד שאל?','What did the officer ask?','เจ้าหน้าที่ถามอะไร'],qp:['פותחים את התשובה באנגלית ובתאית, עם האישור מתחת','Opens the answer in English and Thai, with proof below','เปิดคำตอบภาษาอังกฤษและไทย พร้อมหลักฐาน'],
 cash:['כמה מזומן באמת איתך?','How much cash do you really have?','มีเงินสดติดตัวเท่าไหร่'],cashp:['נכנס לתשובה על כסף. נשמר רק בטלפון.','Used in the money answer. Stays on this phone.','ใช้ในคำตอบเรื่องเงิน เก็บไว้ในโทรศัพท์เท่านั้น'],
 resv:['ההזמנה שלי, לדלפק','My booking, for the desk','การจองของฉัน'],medcard:['כרטיס רפואי','Medical card','บัตรข้อมูลทางการแพทย์'],medp:['למלא פעם אחת. נשמר רק בטלפון הזה.','Fill in once. Stays on this phone only.','กรอกครั้งเดียว เก็บไว้ในโทรศัพท์นี้เท่านั้น'],
 m_name:['שם מלא','Full name','ชื่อ-นามสกุล'],m_all:['אלרגיות','Allergies','แพ้ยา / แพ้อาหาร / อื่น ๆ'],m_med:['תרופות קבועות','Regular medication','ยาประจำ'],m_cond:['מחלות רקע','Medical conditions','โรคประจำตัว'],m_blood:['סוג דם','Blood type','กรุ๊ปเลือด'],m_ins:['ביטוח: חברה, פוליסה, טלפון','Insurance: company, policy, phone','ประกัน: บริษัท กรมธรรม์ โทรศัพท์'],m_kin:['איש קשר לחירום','Emergency contact','ผู้ติดต่อฉุกเฉิน'],
 empty:['לא מולא','Not filled in','ยังไม่ได้กรอก'],fill:['למלא פרטים','Fill in','กรอกข้อมูล'],
 docsp:['הצילומים נשמרים רק בטלפון הזה, לא באינטרנט, ונפתחים גם במצב טיסה.','Images stay on this phone only, never online, and open in airplane mode.','รูปเก็บไว้ในโทรศัพท์นี้เท่านั้น เปิดได้แม้ในโหมดเครื่องบิน'],
 addimg:['הוסף תמונה','Add image','เพิ่มรูป'],replace:['החלף','Replace','เปลี่ยน'],pack:['טען את חבילת המסמכים','Load the document pack','โหลดชุดเอกสาร'],packp:['קובץ אחד שממלא את כל האישורים בבת אחת','One file that fills in all confirmations at once','ไฟล์เดียวที่ใส่เอกสารทั้งหมด'],
 packok:['המסמכים נשמרו בטלפון','Documents saved on this phone','บันทึกเอกสารในโทรศัพท์แล้ว'],bad:['הקובץ לא נקרא. לנסות תמונה או צילום מסך.','Could not read the file. Try an image or a screenshot.','อ่านไฟล์ไม่ได้ ลองใช้รูปภาพ'],
 backup:['גיבוי לקובץ','Back up to a file','สำรองเป็นไฟล์'],check:['בדיקת הטלפון','Phone check','ตรวจสอบโทรศัพท์'],
 f_type:['סוג','Type','ประเภท'],f_name:['שם','Name','ชื่อ'],f_from:['מתאריך','From','ตั้งแต่'],f_to:['עד תאריך','Until','ถึง'],f_addr:['כתובת','Address','ที่อยู่'],f_tel:['טלפון','Phone','โทรศัพท์'],f_note:['הערות: שעות, מחיר, מספר הזמנה','Notes: times, price, booking number','หมายเหตุ: เวลา ราคา เลขที่จอง'],f_paid:['כבר הוזמן','Already booked','จองแล้ว'],needname:['צריך לכתוב שם','A name is needed','กรุณาใส่ชื่อ'],toThai:['תרגם את הכתובת לתאית','Translate the address to Thai','แปลที่อยู่เป็นภาษาไทย'],
 lockh:['תאילנד שלי','My Thailand','เมืองไทยของฉัน'],lockp:['האפליקציה פרטית. מקלידים את הקוד פעם אחת, והיא נשארת פתוחה בטלפון הזה.','This app is private. Enter the code once and it stays open on this phone.','แอปนี้เป็นส่วนตัว ใส่รหัสครั้งเดียว'],code:['קוד כניסה','Access code','รหัสเข้าใช้'],open:['כניסה','Open','เข้า'],badcode:['הקוד לא נכון','Wrong code','รหัสไม่ถูกต้อง'],opening:['פותח…','Opening…','กำลังเปิด…'],
 inst:['להוסיף למסך הבית: שיתוף ואז ״הוספה למסך הבית״. את הקוד מקלידים מתוך האייקון.','Add to Home Screen first: Share, then Add to Home Screen. Enter the code inside the icon app.','เพิ่มไปยังหน้าจอโฮมก่อน: แตะแชร์ แล้วเลือก “เพิ่มไปยังหน้าจอโฮม” จากนั้นเปิดแอปจากไอคอนแล้วใส่รหัส'],
 c_off:['שמור לשימוש בלי אינטרנט','Saved for offline use','พร้อมใช้ออฟไลน์'],c_home:['נפתח מאייקון במסך הבית','Opened from the home screen','เปิดจากหน้าจอโฮม'],c_th:['קול תאילנדי בטלפון','Thai voice on the phone','เสียงภาษาไทยในโทรศัพท์'],c_he:['קול עברי בטלפון','Hebrew voice on the phone','เสียงภาษาฮีบรูในโทรศัพท์'],c_store:['שמירה קבועה של מסמכים','Documents kept permanently','เก็บเอกสารถาวร'],c_tr:['תרגום טקסט חופשי','Free-text translation','แปลข้อความที่พิมพ์เอง'],c_sth:['זיהוי דיבור בתאית','Thai speech recognition','รู้จำเสียงภาษาไทย'],c_she:['זיהוי דיבור בעברית','Hebrew speech recognition','รู้จำเสียงภาษาฮีบรู'],
 test:['בדוק','Test','ทดสอบ'],ok:['עובד','Works','ใช้ได้'],no:['לא עובד','Does not work','ใช้ไม่ได้'],wait:['בודק…','Checking…','กำลังตรวจ…'],
 nomic:['המיקרופון לא זמין כאן. אפשר להכתיב עם המיקרופון שבמקלדת.','The mic is not available here. Use the mic on the keyboard.','ใช้ไมค์ตรงนี้ไม่ได้ ใช้ไมค์บนแป้นพิมพ์แทน'],
 days:['ימים','days','วัน'],hours:['שעות','h','ชม.'],mins:['דקות','min','นาที'],inn:['עוד','in','อีก'],over:['הטיול הסתיים. ברוך השב.','The trip is over. Welcome home.','จบทริปแล้ว ยินดีต้อนรับกลับบ้าน'],until:['עד','until','ถึง'],terms:['לאמת מול החברה','Confirm with the airline','ยืนยันกับสายการบิน'],search:['חיפוש משפט','Search phrases','ค้นหาประโยค']};
