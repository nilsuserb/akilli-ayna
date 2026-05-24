Akıllı Ayna (Smart Mirror)Bu proje, açık kaynaklı MagicMirror² platformu kullanılarak Raspberry Pi 3B üzerinde geliştirilmiş kişiselleştirilmiş bir akıllı ayna sistemidir. Günlük bilgileri tek ekranda sunarken, donanım entegrasyonu sayesinde enerji tasarrufu sağlar.  Proje Özeti
Sistem, kullanıcının güne başlarken ihtiyaç duyabileceği hava durumu, takvim etkinlikleri ve güncel haberler gibi temel bilgileri interaktif bir ayna arayüzünde gösterir. Sistem sürekli açık kalmak yerine, Python ile yazılmış özel bir sensör kontrolcüsü sayesinde sadece ayna karşısında biri olduğunda ekranı uyandırır.  Kullanılan Teknolojiler ve Donanımlar
Yazılım: JavaScript, Node.js, Python 3, MagicMirror² Framework
Donanım: Raspberry Pi 3B, Çift Yönlü Ayna (Two-way glass), Monitör
Sensörler: PIR Hareket Sensörü (HC-SR501), Mesafe ve Işık Sensörleri
API'ler: OpenWeatherMap API, RSS Feeds, iCal Entegrasyonu  Temel Özellikler
Hareket Duyarlılığı: PIR sensörü sayesinde ekran sadece hareket algılandığında aktif hale gelir. Bir dakika boyunca hareket olmazsa ekran uyku moduna geçer.
Kişiselleştirilmiş Arayüz: Günün farklı saatlerine (sabah, öğle, akşam) göre değişen özel karşılama mesajları.
Canlı Veri Akışı: İzmir lokasyonlu anlık hava durumu ve tahminleri, güncel haber başlıkları ve kişisel takvim entegrasyonu.  Proje Yapısı
config.js: Modül yerleşimleri, API anahtarları, dil ayarları ve kişiselleştirilmiş mesajları içeren ana yapılandırma dosyası.
sensor_control.py: Raspberry Pi GPIO pinleri üzerinden PIR sensörünü dinleyen ve ekranın güç durumunu kontrol eden Python betiği.