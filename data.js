// [sarlavha, matn, kod, [savol, toʻgʻri javob, notoʻgʻri, notoʻgʻri, izoh] x3]
const L=[
["MySQL nima?","MySQL — maʼlumotlar bazasini boshqarish tizimi (MBBT). Maʼlumot jadvallarda saqlanadi: ustun — xususiyat (ism, yosh), qator — bitta yozuv. Unga SQL tilida buyruq beriladi.",`SELECT VERSION();  -- server versiyasi`,[
["MySQL qanday tizim?","Relyatsion maʼlumotlar bazasi tizimi","Matn muharriri","Operatsion tizim","Maʼlumotlar oʻzaro bogʻlanadigan jadvallarda turadi."],
["Jadvaldagi bitta yozuv nima?","Qator (row)","Ustun (column)","Baza","Har bir qator bitta obyektni bildiradi."],
["SQL nima?","Maʼlumotlar bazasi bilan ishlash tili","Brauzer nomi","Fayl formati","SQL — Structured Query Language."]]],
["Oʻrnatish va ulanish","dev.mysql.com saytidan MySQL Community Server ni (bepul) oʻrnating. Grafik ishlash uchun MySQL Workbench bor. Terminaldan ulanishda parol alohida soʻraladi. Har bir buyruq oxiriga nuqtali vergul (;) qoʻyiladi.",`mysql -u root -p
-- parolni kiriting
EXIT;`,[
["Terminaldan ulanish buyrugʻi qaysi?","mysql -u root -p","open mysql","connect root","-u foydalanuvchi, -p parol soʻrash."],
["SQL buyrugʻi odatda nima bilan tugaydi?",";",".",":","Nuqtali vergul buyruq tugaganini bildiradi."],
["Grafik boshqaruv vositasi qaysi?","MySQL Workbench","MySQL Paint","Notepad","Workbench — rasmiy grafik dastur."]]],
["Baza yaratish","Bitta serverda bir nechta baza boʻlishi mumkin. Baza yaratiladi, tanlanadi va kerak boʻlmasa oʻchiriladi. DROP maʼlumotni qaytarib boʻlmaydigan qilib oʻchiradi!",`CREATE DATABASE maktab CHARACTER SET utf8mb4;
SHOW DATABASES;
USE maktab;
DROP DATABASE maktab;`,[
["Bazani tanlash buyrugʻi?","USE","SELECT DATABASE","OPEN","USE baza_nomi;"],
["Barcha bazalarni koʻrish?","SHOW DATABASES;","LIST ALL;","SELECT *;","SHOW DATABASES roʻyxat chiqaradi."],
["DROP DATABASE nima qiladi?","Bazani butunlay oʻchiradi","Bazani yashiradi","Nusxa oladi","Uni bajarishdan oldin zaxira oling."]]],
["Maʼlumot turlari","INT — butun son. DECIMAL(10,2) — pul kabi aniq kasr. VARCHAR(n) — n belgigacha matn. TEXT — uzun matn. DATE — sana (YYYY-MM-DD). DATETIME — sana va vaqt. BOOLEAN — MySQL da TINYINT(1).",`narx DECIMAL(10,2),
ism VARCHAR(50),
tugilgan DATE`,[
["Pul miqdori uchun eng mos tur?","DECIMAL","FLOAT","VARCHAR","DECIMAL yaxlitlash xatosisiz saqlaydi."],
["VARCHAR(50) nimani bildiradi?","50 belgigacha matn","Aynan 50 ta son","50 ta qator","Uzunlik oʻzgaruvchan, maksimum 50."],
["Sana qaysi koʻrinishda yoziladi?","2026-12-24","24/12/2026","12-24-2026","MySQL formati: YYYY-MM-DD."]]],
["Jadval va kalitlar","CREATE TABLE jadval yaratadi. PRIMARY KEY qatorni yagona aniqlaydi, AUTO_INCREMENT raqamni oʻzi beradi, NOT NULL boʻsh qoldirishni taqiqlaydi, UNIQUE takrorlanishni taqiqlaydi. ALTER TABLE jadvalni oʻzgartiradi.",`CREATE TABLE talabalar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ism VARCHAR(50) NOT NULL,
  yosh INT
);
ALTER TABLE talabalar ADD email VARCHAR(100) UNIQUE;
DESCRIBE talabalar;`,[
["PRIMARY KEY vazifasi?","Har bir qatorni yagona aniqlash","Jadvalni shifrlash","Matnni saralash","Takrorlanmaydi va NULL boʻlmaydi."],
["Raqamni avtomatik oshiruvchi?","AUTO_INCREMENT","AUTO_ADD","NEXT","Har yangi qatorga keyingi raqam beriladi."],
["Jadvalga ustun qoʻshish?","ALTER TABLE","UPDATE TABLE","INSERT COLUMN","ALTER tuzilmani oʻzgartiradi."]]],
["INSERT — qoʻshish","INSERT INTO bilan yangi qator qoʻshiladi. Matn va sana qoʻshtirnoq ichida yoziladi. Bir buyruqda bir nechta qator qoʻshish mumkin.",`INSERT INTO talabalar (ism, yosh)
VALUES ('Aziz', 20), ('Lola', 22);`,[
["Yangi qator qoʻshish buyrugʻi?","INSERT INTO","ADD ROW","CREATE ROW","INSERT INTO jadval (...) VALUES (...)."],
["Matn qiymati qanday yoziladi?","'Aziz'","Aziz","[Aziz]","Matn tirnoq ichiga olinadi."],
["VALUES dan oldingi qavsda nima bor?","Ustun nomlari","Baza nomi","Shart","Qiymatlar shu tartibda beriladi."]]],
["SELECT va WHERE","SELECT maʼlumot oʻqiydi, * barcha ustunni bildiradi. WHERE shart qoʻyadi: =, <>, >, <, AND, OR, IN, BETWEEN, LIKE (% — istalgan belgilar). NULL ni IS NULL bilan tekshiring.",`SELECT ism, yosh FROM talabalar
WHERE yosh >= 20 AND ism LIKE 'A%';`,[
["A bilan boshlanadigan ismlar?","LIKE 'A%'","LIKE '%A'","= 'A*'","% harfdan keyin istalgan matn boʻlishini bildiradi."],
["NULL qanday tekshiriladi?","IS NULL","= NULL","== NULL","= NULL hech qachon rost boʻlmaydi."],
["SELECT * dagi * nima?","Barcha ustunlar","Barcha jadvallar","Koʻpaytirish","Hamma ustun chiqadi."]]],
["Saralash va cheklash","ORDER BY saralaydi (ASC — oʻsish, DESC — kamayish), LIMIT natija sonini cheklaydi, DISTINCT takrorlarni olib tashlaydi.",`SELECT * FROM talabalar ORDER BY yosh DESC LIMIT 3;
SELECT DISTINCT shahar FROM talabalar;`,[
["Kamayish tartibi?","DESC","ASC","DOWN","DESC — descending."],
["Faqat 5 ta qator olish?","LIMIT 5","TOP ONLY 5","MAX 5","MySQL da LIMIT ishlatiladi."],
["Takrorlarsiz chiqarish?","DISTINCT","UNIQUE ONLY","SINGLE","SELECT DISTINCT ustun."]]],
["UPDATE va DELETE","UPDATE qiymatni oʻzgartiradi, DELETE qatorni oʻchiradi. WHERE yozilmasa HAMMA qator oʻzgaradi yoki oʻchadi! Avval xuddi shu shart bilan SELECT qilib tekshiring.",`UPDATE talabalar SET yosh = 21 WHERE id = 1;
DELETE FROM talabalar WHERE id = 2;`,[
["WHERE siz DELETE nima qiladi?","Barcha qatorlarni oʻchiradi","Xato beradi (har doim)","1 ta qator oʻchiradi","Shuning uchun WHERE ni unutmang."],
["Qiymat oʻzgartirish?","UPDATE ... SET","CHANGE ... TO","MODIFY ROW","UPDATE jadval SET ustun=qiymat."],
["Xavfsiz yoʻl qaysi?","Avval SELECT bilan shartni tekshirish","Darhol bajarish","DROP ishlatish","Qaysi qatorlar taʼsirlanishini koʻrasiz."]]],
["Agregatlar va GROUP BY","COUNT, SUM, AVG, MIN, MAX hisoblaydi. GROUP BY guruhlaydi. Guruhlarga shart HAVING bilan qoʻyiladi.",`SELECT shahar, COUNT(*) AS soni, AVG(ball) AS ortacha
FROM talabalar
GROUP BY shahar
HAVING COUNT(*) > 1;`,[
["Qatorlarni sanash?","COUNT(*)","SUM(*)","NUMBER(*)","COUNT qator sonini qaytaradi."],
["Guruhlarga shart qoʻyish?","HAVING","WHERE","ON","WHERE guruhlashdan oldin, HAVING keyin ishlaydi."],
["Oʻrtacha qiymat?","AVG","MID","MEAN","AVG — average."]]],
["JOIN — bogʻlash","FOREIGN KEY boshqa jadval kalitiga ishora qiladi. INNER JOIN ikkala tomonda mos qatorlarni beradi. LEFT JOIN chap jadvalning hammasini beradi, mosi yoʻq boʻlsa NULL.",`CREATE TABLE baholar (
  id INT PRIMARY KEY,
  talaba_id INT,
  fan VARCHAR(30),
  FOREIGN KEY (talaba_id) REFERENCES talabalar(id)
);
SELECT t.ism, b.fan FROM talabalar t
LEFT JOIN baholar b ON b.talaba_id = t.id;`,[
["LEFT JOIN nimani saqlaydi?","Chap jadvalning barcha qatorlarini","Faqat mos qatorlarni","Oʻng jadvalning barchasini","Mos kelmasa oʻng ustunlar NULL."],
["FOREIGN KEY nima?","Boshqa jadval kalitiga havola","Parol","Ikkinchi nom","Jadvallar yaxlitligini saqlaydi."],
["JOIN sharti qaysi soʻz bilan?","ON","IF","BY","... JOIN b ON b.id = a.id"]]],
["Ichki soʻrov va VIEW","Soʻrov ichida soʻrov yozish mumkin. VIEW — saqlangan SELECT, unga jadval kabi murojaat qilinadi.",`SELECT ism FROM talabalar
WHERE ball > (SELECT AVG(ball) FROM talabalar);

CREATE VIEW alochilar AS
SELECT * FROM talabalar WHERE ball >= 86;`,[
["VIEW nima?","Saqlangan SELECT soʻrovi","Zaxira fayl","Foydalanuvchi","Virtual jadval sifatida ishlaydi."],
["Ichki soʻrov qayerda yoziladi?","Qavs ichida","Izoh ichida","Alohida faylda","(SELECT ...)"],
["Oddiy VIEW maʼlumotni nusxalab saqlaydimi?","Yoʻq","Ha","Faqat 1 kun","Har chaqirilganda asosiy jadvaldan oʻqiydi."]]],
["Indeks va tranzaksiya","Indeks qidiruvni tezlashtiradi, lekin yozishni biroz sekinlashtiradi. Tranzaksiya bir nechta amalni yaxlit bajaradi: COMMIT tasdiqlaydi, ROLLBACK bekor qiladi (InnoDB).",`CREATE INDEX idx_ism ON talabalar(ism);
EXPLAIN SELECT * FROM talabalar WHERE ism='Aziz';

START TRANSACTION;
UPDATE hisob SET pul = pul - 100 WHERE id = 1;
UPDATE hisob SET pul = pul + 100 WHERE id = 2;
COMMIT;`,[
["Indeks nima uchun?","Qidiruvni tezlashtirish","Parol qoʻyish","Rang berish","Kitob mundarijasiga oʻxshaydi."],
["Oʻzgarishlarni bekor qilish?","ROLLBACK","COMMIT","UNDO ALL","COMMIT dan oldin ishlaydi."],
["Soʻrov indeksdan foydalanishini koʻrish?","EXPLAIN","DEBUG","TRACE ROW","EXPLAIN bajarish rejasini koʻrsatadi."]]],
["Foydalanuvchi va zaxira","Ilovalarni root bilan ulamang: alohida foydalanuvchiga faqat kerakli huquqni bering. mysqldump zaxira oladi. Foydalanuvchi kiritgan matnni SQL ga qoʻshib yozmang — tayyorlangan soʻrov (prepared statement) SQL injection dan saqlaydi.",`CREATE USER 'ali'@'localhost' IDENTIFIED BY 'Kuchli_parol_123';
GRANT SELECT, INSERT ON maktab.* TO 'ali'@'localhost';

-- terminalda:
mysqldump -u root -p maktab > zaxira.sql
mysql -u root -p maktab < zaxira.sql`,[
["Huquq berish buyrugʻi?","GRANT","GIVE","ALLOW","GRANT huquq beradi, REVOKE oladi."],
["Zaxira olish vositasi?","mysqldump","mysqlcopy","backup.exe","Bazani SQL faylga yozadi."],
["SQL injection dan himoya?","Prepared statement","Uzun jadval nomi","LIMIT 1","Maʼlumot buyruqdan alohida yuboriladi."]]],
["CASE va IF shart operatorlari","CASE qiymatga qarab turli natija qaytaradi. IF sharti rost yoki yolgʻonligiga qarab ikki qiymatdan birini tanlaydi. CASE bir nechta shart uchun qulay.",`SELECT ism, ball, CASE WHEN ball >= 86 THEN 'Aʼlo' WHEN ball >= 71 THEN 'Yaxshi' WHEN ball >= 56 THEN 'Qoniqarli' ELSE 'Qayta tayyorlanish' END AS baho FROM talabalar;\nSELECT IF(ball >= 70, 'Oʻtdi', 'Oʻtmadi') AS holat FROM talabalar;`,[
["CASE nima uchun ishlatiladi?","Shartga qarab qiymat qaytarish","Jadval yaratish","Qatorlarni oʻchirish","CASE WHEN ... THEN ... ELSE ... END shaklida yoziladi."],["IF sharti rost boʻlsa nima qaytaradi?","Ikkinchi argumentni","Uchinchi argumentni","Har doim NULL","IF(shart, rost_natija, yolgʻon_natija)."],["ELSE qachon ishlaydi?","Hech bir WHEN mos kelmaganda","Birinchi WHEN dan oldin","Har doim","ELSE qolgan holatni belgilaydi."]]],
["Matn funksiyalari","UPPER katta harfga, LOWER kichik harfga oʻtkazadi. CONCAT matnlarni birlashtiradi, LENGTH bayt uzunligini, CHAR_LENGTH belgilar sonini qaytaradi. TRIM chetdagi boʻsh joylarni oladi, SUBSTRING qismni ajratadi, REPLACE matnni almashtiradi.",`SELECT UPPER(ism), LOWER(shahar), CONCAT(ism, ' — ', shahar), CHAR_LENGTH(ism) FROM talabalar;\nSELECT TRIM('  MySQL  '), SUBSTRING('Database', 1, 4), REPLACE('SQL darsi', 'darsi', 'kurs');`,[
["Matnni katta harfga oʻtkazish?","UPPER()","LOWER()","TRIM()","UPPER satrdagi harflarni katta qiladi."],["Ikki matnni birlashtirish?","CONCAT()","COUNT()","JOIN()","CONCAT('Salom',' dunyo')."],["Matnning bir qismini olish?","SUBSTRING()","SUM()","ROUND()","SUBSTRING matnning bir qismini qaytaradi."]]],
["Sana va vaqt funksiyalari","DATE sana, DATETIME sana-vaqt saqlaydi. CURRENT_DATE() bugungi sanani, NOW() joriy sana-vaqtni beradi. YEAR(), MONTH(), DAY() sananing qismlarini ajratadi. DATEDIFF() ikki sana orasidagi kunlarni hisoblaydi. DATE_ADD() va DATE_SUB() sana ustida vaqt oraligʻini qoʻshadi yoki ayiradi.",`SELECT CURRENT_DATE(), NOW();\nSELECT YEAR('2026-12-24') AS yil, MONTH('2026-12-24') AS oy, DAY('2026-12-24') AS kun, DATEDIFF('2026-12-24', '2026-12-01') AS kun_farqi;\nSELECT DATE_ADD('2026-12-24', INTERVAL 7 DAY);`,[
["Hozirgi sana va vaqt?","NOW()","YEAR()","DATEDIFF()","NOW joriy sana va vaqtni qaytaradi."],["Sanadan yilni ajratish?","YEAR()","MONTH()","DAY()","YEAR(sana) yil qismini beradi."],["Ikki sana orasidagi kunlar farqi?","DATEDIFF()","DATE_ADD()","CURRENT_DATE()","DATEDIFF ikki sana orasidagi kunlarni hisoblaydi."]]],
["Normalizatsiya va bogʻlanishlar","Normalizatsiya maʼlumot takrorlanishini kamaytirib, yangilashdagi xatolarni oldini oladi. 1NF: har katakda bitta qiymat. 2NF: kalit boʻlmagan ustunlar birlamchi kalitning butun qismiga bogʻliq. 3NF: kalit boʻlmagan ustun boshqa kalit boʻlmagan ustunga bogʻliq emas. Many-to-many munosabatda oraliq jadval ishlatiladi.",`CREATE TABLE student_phones (id INT PRIMARY KEY AUTO_INCREMENT, student_id INT NOT NULL, phone VARCHAR(20) NOT NULL, FOREIGN KEY (student_id) REFERENCES talabalar(id));\nCREATE TABLE courses (id INT PRIMARY KEY AUTO_INCREMENT, course_name VARCHAR(100) NOT NULL);\nCREATE TABLE student_courses (student_id INT, course_id INT, PRIMARY KEY (student_id, course_id), FOREIGN KEY (student_id) REFERENCES talabalar(id), FOREIGN KEY (course_id) REFERENCES courses(id));`,[
["1NF talabi qaysi?","Har katakda bitta qiymat boʻlishi","Barcha ustunlar matn boʻlishi","Jadvalda faqat bitta qator","Har bir katakda atomar qiymat saqlanadi."],["Many-to-many uchun nima kerak?","Oraliq bogʻlovchi jadval","Faqat bitta ustun","VIEW","Oraliq jadval ikki jadval kalitlarini bogʻlaydi."],["Normalizatsiyaning asosiy maqsadi?","Takrorlanish va yangilash anomaliyalarini kamaytirish","Soʻrovni ranglash","Barcha jadvallarni birlashtirish","Maʼlumotlar yaxlitligini yaxshilaydi."]]]

];

// Qo‘shimcha taqdimotlar asosida kiritilgan darslar
L.push(...[
  [
    "Relyatsion algebra va relyatsion hisoblash",
    "Relyatsion algebra jadvallar ustida bajariladigan amallarni ko‘rsatadi: σ — qatorlarni tanlash, π — ustunlarni ajratish, ⋈ — jadvallarni ulash, ∪ — birlashtirish, ∩ — kesishma, − — ayirma, × — Dekart ko‘paytma. Relyatsion hisoblash esa kerakli natijani mantiqiy shart bilan ifodalaydi: {t | P(t)}. Algebra protsedurali, hisoblash deklarativ yondashuvdir.",
    "-- 101-guruh talabalarini tanlash (σ)\nSELECT * FROM talabalar WHERE id IN (1, 3);\n\n-- Faqat ism va guruh atributlarini proyeksiya qilish (π)\nSELECT DISTINCT ism, shahar FROM talabalar;\n\n-- Talabalar va baholarni birlashtirish (⋈)\nSELECT t.ism, b.fan, b.ball\nFROM talabalar t JOIN baholar b ON b.talaba_id = t.id;\n\n-- \"Ball 80 dan yuqori\" sharti — hisoblashdagi predikatga misol\nSELECT ism FROM talabalar WHERE ball > 80;",
    [
      [
        "σ (tanlash) amali nimani ajratadi?",
        "Shartga mos qatorlarni",
        "Faqat ustunlarni",
        "Jadval nomini",
        "Tanlash amali gorizontal filtrga o‘xshaydi."
      ],
      [
        "π (proyeksiya) nimani ajratadi?",
        "Kerakli ustunlarni",
        "Faqat qatorlarni",
        "Bazalarni",
        "SQL dagi SELECT ustunlar ro‘yxati proyeksiyaga mos keladi."
      ],
      [
        "Relyatsion hisoblash qanday yondashuv?",
        "Deklarativ — nima kerakligini bildiradi",
        "Protsedurali — qadamlarni buyuradi",
        "Faqat fizik saqlash",
        "Natija sharti mantiqiy formula bilan ifodalanadi."
      ]
    ]
  ],
  [
    "Ma’lumotlar bazasi modellari va ER-model",
    "Ma’lumotlar modeli ma’lumotlarning tuzilishi, ular ustidagi amallar va yaxlitlik qoidalarini belgilaydi. Asosiy modellar: iyerarxik (daraxt), tarmoq (graf), relyatsion (jadvallar), obyektli. ER-model predmet sohasini mohiyat (entity), atribut (attribute) va aloqa (relationship) orqali tasvirlaydi. Aloqalar 1:1, 1:N yoki M:N bo‘lishi mumkin. M:N aloqa alohida bog‘lovchi jadval bilan amalga oshiriladi.",
    "-- 1:N: guruh_id tashqi kalit sifatida TALABA jadvalida turadi\nCREATE TABLE guruhlar (\n  id INT PRIMARY KEY,\n  nomi VARCHAR(50) NOT NULL\n);\n\nCREATE TABLE talabalar_er (\n  id INT PRIMARY KEY,\n  ism VARCHAR(80) NOT NULL,\n  guruh_id INT,\n  FOREIGN KEY (guruh_id) REFERENCES guruhlar(id)\n);\n\n-- M:N: bog‘lovchi jadval\nCREATE TABLE talaba_kurs (\n  talaba_id INT,\n  kurs_id INT,\n  PRIMARY KEY (talaba_id, kurs_id)\n);",
    [
      [
        "ER-modelning uch asosiy elementi qaysilar?",
        "Mohiyat, atribut, aloqa",
        "Qator, fayl, indeks",
        "Server, mijoz, tarmoq",
        "ER — predmet sohasining konseptual modeli."
      ],
      [
        "1:N aloqada tashqi kalit odatda qayerda bo‘ladi?",
        "N tomon jadvalida",
        "1 tomon jadvalida",
        "Har doim alohida serverda",
        "Ko‘p tomon bir tomondagi yozuvga murojaat qiladi."
      ],
      [
        "M:N aloqani jadvallarda qanday ifodalaymiz?",
        "Bog‘lovchi jadval orqali",
        "Bitta matn ustunida",
        "Faqat VIEW orqali",
        "Bog‘lovchi jadval ikkala tomondagi kalitlarni saqlaydi."
      ]
    ]
  ],
  [
    "Ma’lumotlar bazasi arxitekturasi",
    "ANSI/SPARC uch bosqichli arxitektura uch darajadan iborat: tashqi (foydalanuvchi ko‘rinishlari), konseptual (butun bazaning mantiqiy tuzilishi) va ichki (fizik saqlash). Tashqi darajada CREATE VIEW orqali kerakli ustunlar ko‘rsatiladi. Mantiqiy mustaqillik konseptual tuzilma o‘zgarsa ham tashqi ko‘rinishlarni saqlashga, fizik mustaqillik esa indeks yoki disk tuzilmasi o‘zgarsa ham mantiqiy sxemani saqlashga yordam beradi.",
    "-- Tashqi daraja: foydalanuvchi uchun ko‘rinish\nCREATE VIEW talabalar_korinish AS\nSELECT id, ism, shahar FROM talabalar;\n\n-- Konseptual daraja: jadvallar va cheklovlar\nCREATE TABLE misol (\n  id INT PRIMARY KEY,\n  nomi VARCHAR(100) NOT NULL\n);\n\n-- Ichki daraja: qidiruvni tezlashtiruvchi indeks\nCREATE INDEX idx_talabalar_ism ON talabalar(ism);",
    [
      [
        "ANSI/SPARC arxitekturasidagi darajalar qaysilar?",
        "Tashqi, konseptual, ichki",
        "Mijoz, server, internet",
        "Kirish, chiqish, saqlash",
        "Ular ma’lumotni turli abstraksiya darajasida tasvirlaydi."
      ],
      [
        "CREATE VIEW qaysi darajaga mos?",
        "Tashqi daraja",
        "Ichki daraja",
        "Fizik disk",
        "VIEW foydalanuvchiga kerakli ko‘rinishni beradi."
      ],
      [
        "Indeks qo‘shish odatda qaysi mustaqillik bilan bog‘liq?",
        "Fizik ma’lumotlar mustaqilligi",
        "Mantiqiy ma’lumotlar mustaqilligi",
        "Atribut mustaqilligi",
        "Indeks saqlash va qidiruv usuliga tegishli."
      ]
    ]
  ],
  [
    "MBni rejalashtirish, loyihalash va administratorlash",
    "Ma’lumotlar bazasining hayotiy sikli rejalashtirish, talablarni yig‘ish, loyihalash, amalga oshirish, testlash va foydalanish bosqichlarini qamrab oladi. Loyihalashda ER-model, jadvallar, PK/FK, normalizatsiya va indekslar belgilanadi. Administrator (DBA) foydalanuvchi huquqlari, zaxira nusxa, tiklash, monitoring va xavfsizlik uchun javob beradi. ACID: atomarlik, muvofiqlik, izolyatsiya va mustahkamlik.",
    "-- Minimal huquq tamoyili: foydalanuvchiga faqat zarur ruxsatlar\nCREATE USER 'oqituvchi'@'localhost' IDENTIFIED BY 'Kuchli_parol_123';\nGRANT SELECT ON maktab.* TO 'oqituvchi'@'localhost';\nREVOKE SELECT ON maktab.* FROM 'oqituvchi'@'localhost';\n\n-- Tranzaksiya namunasi (InnoDB)\nSTART TRANSACTION;\nUPDATE hisoblar SET summa = summa - 100 WHERE id = 1;\nUPDATE hisoblar SET summa = summa + 100 WHERE id = 2;\nCOMMIT;\n\n-- Terminalda zaxira nusxa olish:\n-- mysqldump -u root -p maktab > maktab_backup.sql",
    [
      [
        "MB administratorining asosiy vazifasi qaysi?",
        "Xavfsizlik, huquqlar, zaxira va monitoring",
        "Faqat sayt dizayni",
        "Faqat ma’lumot kiritish",
        "DBA bazaning ishonchli va xavfsiz ishlashini ta’minlaydi."
      ],
      [
        "SQL da huquq berish buyrug‘i?",
        "GRANT",
        "REVOKE",
        "ROLLBACK",
        "GRANT foydalanuvchiga imtiyoz beradi."
      ],
      [
        "ACID dagi A nimani anglatadi?",
        "Atomarlik",
        "Avtomatlashtirish",
        "Atribut",
        "Tranzaksiya to‘liq bajariladi yoki umuman bajarilmaydi."
      ]
    ]
  ]
]);

const SEED=[
"CREATE TABLE talabalar (id INT AUTO_INCREMENT PRIMARY KEY, ism VARCHAR(50), yosh INT, shahar VARCHAR(30), ball INT)",
"INSERT INTO talabalar (ism,yosh,shahar,ball) VALUES ('Aziz',20,'Toshkent',78),('Lola',22,'Samarqand',91),('Bekzod',19,'Toshkent',65),('Madina',21,'Buxoro',88),('Anvar',23,'Samarqand',72)",
"CREATE TABLE baholar (id INT PRIMARY KEY, talaba_id INT, fan VARCHAR(30), ball INT)",
"INSERT INTO baholar VALUES (1,1,'Matematika',85),(2,1,'Informatika',92),(3,2,'Matematika',95),(4,3,'Informatika',68),(5,4,'Matematika',89),(6,5,'Informatika',77)"];
// [topshiriq, namunaviy yechim, tartib muhimmi]
const T=[
["Barcha talabalarni chiqaring.","SELECT * FROM talabalar"],
["Toshkentlik talabalarning ismini chiqaring.","SELECT ism FROM talabalar WHERE shahar='Toshkent'"],
["Bali 80 dan yuqorilarning ismi va balini chiqaring.","SELECT ism, ball FROM talabalar WHERE ball>80"],
["Eng yuqori balli 3 talabaning ismini kamayish tartibida chiqaring.","SELECT ism FROM talabalar ORDER BY ball DESC LIMIT 3",1],
["Ismi A bilan boshlanadiganlarning barcha maʼlumotini chiqaring.","SELECT * FROM talabalar WHERE ism LIKE 'A%'"],
["Har bir shahar va undagi talabalar sonini chiqaring.","SELECT shahar, COUNT(*) AS soni FROM talabalar GROUP BY shahar"],
["Bali oʻrtachadan yuqori talabalarning ismini chiqaring.","SELECT ism FROM talabalar WHERE ball > (SELECT AVG(ball) FROM talabalar)"],
["Talabalar va baholarni INNER JOIN bilan bogʻlab, ism, fan va ballni chiqaring.","SELECT t.ism, b.fan, b.ball FROM talabalar t INNER JOIN baholar b ON t.id=b.talaba_id"],
["Barcha talabalarni va mavjud baholarini LEFT JOIN bilan chiqaring.","SELECT t.ism, b.fan, b.ball FROM talabalar t LEFT JOIN baholar b ON t.id=b.talaba_id"],
["Har bir talabaning baholari oʻrtachasini ism bilan chiqaring.","SELECT t.ism, AVG(b.ball) AS ortacha FROM talabalar t INNER JOIN baholar b ON t.id=b.talaba_id GROUP BY t.id, t.ism"],
["Matematika fanidan 80 dan yuqori baho olgan talabalarni toping.","SELECT t.ism, b.ball FROM talabalar t JOIN baholar b ON t.id=b.talaba_id WHERE b.fan='Matematika' AND b.ball>80"],
["CASE yordamida balliga qarab oʻtgan yoki oʻtmagan holatini chiqaring.","SELECT ism, CASE WHEN ball>=70 THEN 'Oʻtdi' ELSE 'Oʻtmadi' END AS holat FROM talabalar"],
["Talabalar ismini UPPER funksiyasi bilan katta harfda chiqaring.","SELECT UPPER(ism) AS ism FROM talabalar"],
["Ism va shaharni CONCAT yordamida bitta ustunda birlashtiring.","SELECT CONCAT(ism, ' - ', shahar) AS malumot FROM talabalar"],
["Har bir shahar boʻyicha talabalar sonini hisoblang.","SELECT shahar, COUNT(*) AS soni FROM talabalar GROUP BY shahar"]];

// Qo‘shimcha mavzular bo‘yicha amaliy SELECT mashqlari
T.push(...[
  [
    "Relyatsion algebra: faqat Toshkentdagi talabalar ismini chiqaring.",
    "SELECT ism FROM talabalar WHERE shahar='Toshkent'"
  ],
  [
    "Relyatsion algebra: talabalar va baholarni ulab, ism, fan va ballni chiqaring.",
    "SELECT t.ism, b.fan, b.ball FROM talabalar t JOIN baholar b ON b.talaba_id=t.id"
  ],
  [
    "ER-model: 80 dan yuqori ball olgan talabalar va fanlarini chiqaring.",
    "SELECT t.ism, b.fan, b.ball FROM talabalar t JOIN baholar b ON b.talaba_id=t.id WHERE b.ball>80"
  ],
  [
    "Loyihalash: har bir shahar bo‘yicha talabalar sonini hisoblang.",
    "SELECT shahar, COUNT(*) AS soni FROM talabalar GROUP BY shahar"
  ],
  [
    "Administratorlik: 70 yoki undan yuqori ball olgan talabalarni VIEW uchun tanlov so‘rovi bilan chiqaring.",
    "SELECT id, ism, ball FROM talabalar WHERE ball>=70"
  ],
  [
    "ER-model: har bir talabaning baholari sonini ko‘rsating.",
    "SELECT t.ism, COUNT(b.id) AS baholar_soni FROM talabalar t LEFT JOIN baholar b ON b.talaba_id=t.id GROUP BY t.id, t.ism"
  ],
  [
    "Arxitektura: tashqi ko‘rinishda faqat ism va shaharni chiqaradigan SELECT yozing.",
    "SELECT ism, shahar FROM talabalar"
  ],
  [
    "Normalizatsiya: takrorlanmas shaharlar ro‘yxatini chiqaring.",
    "SELECT DISTINCT shahar FROM talabalar"
  ]
]);

