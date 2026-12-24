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
["SQL injection dan himoya?","Prepared statement","Uzun jadval nomi","LIMIT 1","Maʼlumot buyruqdan alohida yuboriladi."]]]
];
const SEED=[
"CREATE TABLE talabalar (id INT AUTO_INCREMENT PRIMARY KEY, ism VARCHAR(50), yosh INT, shahar VARCHAR(30), ball INT)",
"INSERT INTO talabalar (ism,yosh,shahar,ball) VALUES ('Aziz',20,'Toshkent',78),('Lola',22,'Samarqand',91),('Bekzod',19,'Toshkent',65),('Madina',21,'Buxoro',88),('Anvar',23,'Samarqand',72)"];
// [topshiriq, namunaviy yechim, tartib muhimmi]
const T=[
["Barcha talabalarni chiqaring.","SELECT * FROM talabalar"],
["Toshkentlik talabalarning ismini chiqaring.","SELECT ism FROM talabalar WHERE shahar='Toshkent'"],
["Bali 80 dan yuqorilarning ismi va balini chiqaring.","SELECT ism, ball FROM talabalar WHERE ball>80"],
["Eng yuqori balli 3 talabaning ismini kamayish tartibida chiqaring.","SELECT ism FROM talabalar ORDER BY ball DESC LIMIT 3",1],
["Ismi A bilan boshlanadiganlarning barcha maʼlumotini chiqaring.","SELECT * FROM talabalar WHERE ism LIKE 'A%'"],
["Har bir shahar va undagi talabalar sonini chiqaring.","SELECT shahar, COUNT(*) AS soni FROM talabalar GROUP BY shahar"],
["Bali oʻrtachadan yuqori talabalarning ismini chiqaring.","SELECT ism FROM talabalar WHERE ball > (SELECT AVG(ball) FROM talabalar)"]];
