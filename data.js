/*
  Menü bilgilerini buraya ekle.
  Alanlar:
  Şarap: name, type (Kırmızı/Beyaz/Rose/Köpüklü), producer, region, grapes (dizi), description.
  Yemek: name, category, ingredients, description.
  Bilinmeyen üzüm veya içerik bilgilerini tahmin etme; boş dizi veya boş metin bırak.
*/
window.MENU_DATA = {
  wines: [
    // Üzüm çeşitleri, şarap menüsünde yıldızlı olarak verilen bilgilerden aktarılmıştır.
    { name: "Montelvini Prosecco", type: "Köpüklü", producer: "Montelvini", region: "", grapes: [], serving: "Kadehte ve şişede" },
    { name: "Ruffino Prosecco", type: "Köpüklü", producer: "Ruffino", region: "", grapes: [] },
    { name: "Moët & Chandon Impérial Brut", type: "Şampanya", producer: "Moët & Chandon", region: "", grapes: [] },
    { name: "Moët & Chandon Imperial Ice Rosé", type: "Şampanya", producer: "Moët & Chandon", region: "", grapes: [] },
    { name: "Dom Pérignon Vintage 2013", type: "Şampanya", producer: "Dom Pérignon", region: "", grapes: [] },
    { name: "Dom Pérignon Rosé 2008", type: "Şampanya", producer: "Dom Pérignon", region: "", grapes: [] },

    { name: "Barbare Sauvignon Blanc", type: "Beyaz", producer: "Barbare", region: "Tekirdağ", grapes: ["Sauvignon Blanc"], serving: "Kadehte" },
    { name: "Kınalı Yapıncak", type: "Beyaz", producer: "Suvla", region: "Çanakkale", grapes: ["Kınalı Yapıncak"] },
    { name: "Suvla Kilitbahir", type: "Beyaz", producer: "Suvla", region: "Çanakkale", grapes: ["Narince", "Emir", "Kınalı Yapıncak"], serving: "Kadehte" },
    { name: "Suvla Reserve", type: "Beyaz", producer: "Suvla", region: "Çanakkale", grapes: ["Roussanne", "Marsanne"] },
    { name: "Corvus Blend Bianco", type: "Beyaz", producer: "Corvus", region: "Bozcaada", grapes: ["Çavuş", "Chardonnay"] },
    { name: "Chamlija Albariño", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Albariño"] },
    { name: "Chamlija Riesling", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Riesling"] },
    { name: "Chamlija Quartz Fumé", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Sauvignon Blanc"] },
    { name: "Chamlija Felix Culpa", type: "Beyaz", producer: "Chamlija", region: "Kırklareli", grapes: ["Chardonnay"] },

    { name: "Suvla Kilitbahir", type: "Roze", producer: "Suvla", region: "Çanakkale", grapes: ["Merlot", "Karasakız"], serving: "Kadehte" },
    { name: "Suvla Karasakız Blush", type: "Roze", producer: "Suvla", region: "Trakya", grapes: ["Karasakız"], serving: "Kadehte" },
    { name: "Chamlija Rose de Strandja", type: "Roze", producer: "Chamlija", region: "Kırklareli", grapes: ["Papaskarası"] },
    { name: "Corvus Rose de Grenache", type: "Roze", producer: "Corvus", region: "Bozcaada", grapes: ["Grenache"] },

    { name: "Suvla Cabernet Sauvignon Merlot", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Cabernet Sauvignon", "Merlot"], serving: "Kadehte" },
    { name: "Suvla Boğazkere Öküzgözü", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Boğazkere", "Öküzgözü"], serving: "Kadehte" },
    { name: "Suvla Kilitbahir", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Merlot", "Öküzgözü", "Syrah"], serving: "Kadehte" },
    { name: "Suvla SIR", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Syrah", "Karasakız", "Pinot Noir"] },
    { name: "Suvla SUR", type: "Kırmızı", producer: "Suvla", region: "Çanakkale", grapes: ["Merlot", "Cabernet Sauvignon", "Cabernet Franc", "Malbec", "Petit Verdot"] },
    { name: "Suvla Reserve Syrah", type: "Kırmızı", producer: "Suvla", region: "Denizli", grapes: ["Syrah"] },
    { name: "Porta Caeli Ament", type: "Kırmızı", producer: "Porta Caeli", region: "Çanakkale", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] },
    { name: "Chamlija Kara Sevda", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Papaskarası"] },
    { name: "Chamlija Pinot Noir", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Pinot Noir"] },
    { name: "Chamlija Istranca Gelini", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot", "Cabernet Sauvignon", "Cabernet Franc"] },
    { name: "Chamlija PaPiKa", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Papaskarası", "Pinot Noir", "Kalecik Karası"] },
    { name: "Chamlija Merlot 2021", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot"] },
    { name: "Chamlija Nev'i Şahsına Münhasır", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot", "Cabernet Sauvignon", "Cabernet Franc", "Petit Verdot"] },
    { name: "Chamlija Thracian", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot", "Cabernet Franc", "Cabernet Sauvignon", "Petit Verdot"] },
    { name: "Chamlija Asticus Mons", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Merlot"] },
    { name: "Chamlija Turandot", type: "Kırmızı", producer: "Chamlija", region: "Kırklareli", grapes: ["Cabernet Franc"] },
    { name: "Doluca Kızılcaterzi", type: "Kırmızı", producer: "Doluca", region: "Kızılcaterzi", grapes: ["Merlot", "Cabernet Sauvignon"] },
    { name: "Chateau Kalpak", type: "Kırmızı", producer: "Chateau Kalpak", region: "Tekirdağ", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] },
    { name: "Urla Tempus", type: "Kırmızı", producer: "Urla", region: "Urla", grapes: ["Merlot", "Syrah", "Cabernet Sauvignon", "Cabernet Franc", "Petit Verdot"] },
    { name: "Urla Vourla", type: "Kırmızı", producer: "Urla", region: "İzmir", grapes: ["Merlot", "Syrah", "Cabernet Sauvignon"] },
    { name: "7 Bilgeler Pythagoras", type: "Kırmızı", producer: "7 Bilgeler", region: "İzmir", grapes: ["Cabernet Sauvignon", "Merlot", "Cabernet Franc", "Petit Verdot"] },
    { name: "7 Bilgeler Polemos", type: "Kırmızı", producer: "7 Bilgeler", region: "İzmir", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] },
    { name: "Corvus Corpus", type: "Kırmızı", producer: "Corvus", region: "Bozcaada", grapes: ["Cabernet Sauvignon", "Cabernet Franc", "Merlot", "Petit Verdot"] }
  ],food: [
  { name: "Güngörmez Köyü Mantarlarından Tarhana Çorbası", category: "Başlangıç", ingredients: "Hardaliye redüksiyon, füme yoğurt, ev yapımı alıç sirkesi" },
  { name: "Ispanak Borani", category: "Başlangıç", ingredients: "Havuç, karamelize soğan, kavrulmuş ceviz, susam" },
  { name: "Kuzu Kulaklı Avokado", category: "Başlangıç", ingredients: "Kestaneli ve kinoa kısır, nane yağı kristali, sumak sosu" },
  { name: "Tuz Kabuğunda Pancar", category: "Başlangıç", ingredients: "Trakya kara keçi peyniri espuma, fırınlanmış fındık, portakal gastrique" },
  { name: "Dry-aged Deniz Levreği", category: "Başlangıç", ingredients: "Balık garum mayo, Trakya bağlarından koruk sulu ekşi krema, limon parfümü" },
  { name: "Şefin Füme Yaprak Eti", category: "Başlangıç", ingredients: "Biberiyeli hardal köpüğü, bademli ezme, Ganos Dağları aronyasıyla vinaigrette" },
  { name: "Meze Tabağı", category: "Başlangıç", ingredients: "Kuzu kulaklı avokado, dry-aged levrek, tuz kabuğunda pancar, ıspanak borani, humus, atom" },
  { name: "Atom", category: "Başlangıç", ingredients: "Atom" },
  { name: "Haydari", category: "Başlangıç", ingredients: "Haydari" },
  { name: "Beyaz Peynir, Kavun ve Yoğurt", category: "Başlangıç", ingredients: "Beyaz peynir, kavun, yoğurt" },
  { name: "Peynir Tabağı", category: "Başlangıç", ingredients: "Malkara eski kaşar, Trakya kara keçi peyniri, isli Çerkez peyniri, Divle obruk, Niğde mavisi" },

  { name: "Avokado Uramaki Tempura", category: "Atıştırmalık", ingredients: "Wasabi, zencefil turşusu" },
  { name: "Karides Sushi Roll", category: "Atıştırmalık", ingredients: "Wasabi, zencefil turşusu" },
  { name: "Çıtır Tavuk", category: "Atıştırmalık", ingredients: "Tarama sos, sriracha" },
  { name: "Dinamit Karides", category: "Atıştırmalık", ingredients: "Frenk soğanı, acı sos" },
  { name: "Parmesanlı Patates Kızartması", category: "Atıştırmalık", ingredients: "Parmesan, trüflü mayonez" },

  { name: "Roka Salatası", category: "Salata", ingredients: "Armut, Malkara eski kaşar, nar, turp, havuç, nar ekşisi sos" },
  { name: "Şefin Salatası", category: "Salata", ingredients: "Göbek marul, endivyen, kırmızı lahana, havuç, yeşil elma, turp, beyaz peynir, yağ ve limon sos" },
  { name: "Sezar Salata", category: "Salata", ingredients: "Marul, parmesan, fırınlanmış domates, füme yağlı Sezar sos", description: "İsteğe bağlı ek malzemeler: tavuk göğsü, karides veya dana bonfile." },

  { name: "Sıcak Humus", category: "Ara sıcak", ingredients: "Kuru domates, köz kapya biber, maydanoz, sumak, zeytinyağı", description: "Pastırma eklenebilir." },
  { name: "Çıtır Karnabahar Tava", category: "Ara sıcak", ingredients: "Karaağaç biber ezmesi, küflü peynir sos" },
  { name: "Ev Yapımı Peynir Kızartması", category: "Ara sıcak", ingredients: "Trakya sütünden ev yapımı peynir, Vize ıhlamur balı, susam, kızarmış ekmek" },
  { name: "Şefin Damat Paçası Böreği", category: "Ara sıcak", ingredients: "Zırh kıyma, pastırma, peynir, paça sosu" },
  { name: "Yaprak Dana Ciğer", category: "Ara sıcak", ingredients: "Tahinli soğan tarator, lavaş" },
  { name: "Şefin Özel Sarımı Kuzu Kokoreç", category: "Ara sıcak", ingredients: "Karamelize soğan, tereyağlı pide" },
  { name: "Karides Güveç", category: "Ara sıcak", ingredients: "Köz soğan, konfi sarımsak, Hindistan cevizi sütü" },

  { name: "Penne", category: "Ana yemek", ingredients: "Kuru domates, siyah zeytin, taze peynirli parmesan mousse, domates sos", description: "İsteğe bağlı ek malzemeler: tavuk göğsü, karides veya dana bonfile." },
  { name: "Fettuccine", category: "Ana yemek", ingredients: "Mantar ragù, fesleğen kremi, parmesan, cappuccino sos", description: "İsteğe bağlı ek malzemeler: tavuk göğsü veya dana bonfile." },
  { name: "63° Sous Vide Tavuk Parmigiana", category: "Ana yemek", ingredients: "Mozzarella, limon ve sarımsaklı capellini" },
  { name: "Fish & Chips", category: "Ana yemek", ingredients: "Patates kızartması, tartar sos, ıspanak püresi, salatalık turşusu" },
  { name: "Tavada Deniz Levreği", category: "Ana yemek", ingredients: "Trakya kuskusu, taze ot salatası, kapari ve limon sos" },
  { name: "24 Saat Sous Vide Kuzu Lokum", category: "Ana yemek", ingredients: "Firik pilavı, kırmızı lahana kavurması, kekik sosu" },
  { name: "Ağır Ateşte Dana Kaburga", category: "Ana yemek", ingredients: "Patates krem, havuç pane, biberiye sos" },
  { name: "Şefin Çökertme Kebabı", category: "Ana yemek", ingredients: "Dana bonfile, kibrit patates, yoğurt, domates sos" },
  { name: "Süt Kebabı", category: "Ana yemek", ingredients: "Peynirli patates püresi, soğan pane, kuru erik jeli, süt sosu" },
  { name: "Dana Bonfile", category: "Ana yemek", ingredients: "Patates katları, közde pişmiş kereviz, demi glace" },
  { name: "Vegan ve Glütensiz Spagetti", category: "Ana yemek", ingredients: "Mantar ragù, fesleğen, domates sos" },

  { name: "Tavuk But Şiş", category: "Mangal", ingredients: "Soğan piyazı, taze baharat salatası ve lavaş ile servis edilir." },
  { name: "Kuzu Pirzola Şiş", category: "Mangal", ingredients: "Soğan piyazı, taze baharat salatası ve lavaş ile servis edilir." },
  { name: "Şefin Şaşlık Kebabı", category: "Mangal", ingredients: "Soğan piyazı, taze baharat salatası ve lavaş ile servis edilir." },
  { name: "Dana Bonfile Lokum", category: "Mangal", ingredients: "Soğan piyazı, taze baharat salatası ve lavaş ile servis edilir." },

  { name: "Patates Kızartması", category: "Yan lezzet", ingredients: "Patates" },
  { name: "Trakya Kuskus Pilavı", category: "Yan lezzet", ingredients: "Trakya kuskusu" },
  { name: "Patates Püresi", category: "Yan lezzet", ingredients: "Patates" },
  { name: "Firik Pilavı", category: "Yan lezzet", ingredients: "Firik" },

  { name: "Demi Glace", category: "Sos", ingredients: "Demi glace sos" },
  { name: "Domates Sos", category: "Sos", ingredients: "Domates" },
  { name: "Kapari Limon Sos", category: "Sos", ingredients: "Kapari, limon" },

  { name: "Vanilyalı Sütlaç", category: "Tatlı", ingredients: "Karamelize balkabağı peltesi, yanık süt dondurması, portakallı bisküvi" },
  { name: "Şefin Peynir Kremalı Baklavası", category: "Tatlı", ingredients: "Mürver şerbeti, çikolata dondurması" },
  { name: "Çikolatalı Nameleka", category: "Tatlı", ingredients: "Çikolata keki, karamel kremi, kakao crumble, zeytinyağı dondurması" },
  { name: "Mevsim Meyveleri", category: "Tatlı", ingredients: "Mevsim meyveleri" },

  { name: "Yanık Süt Dondurması", category: "Ev yapımı dondurma", ingredients: "3 top servis edilir." },
  { name: "Çikolata Dondurması", category: "Ev yapımı dondurma", ingredients: "3 top servis edilir." },
  { name: "Zeytinyağı Dondurması", category: "Ev yapımı dondurma", ingredients: "3 top servis edilir." }
]
};