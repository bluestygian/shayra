<p align="center"><img src="resim/sarki-tr-1120.webp" width="840" alt="Shayra’da açık bir şarkı: tek beyaz akıştan çıkan altı renkli kanal"></p>

# Shayra

[English](README.md) · [العربية](README.ar.md) · [Tanıtım sayfası](https://bluestygian.github.io/shayra/tr/)

Shayra, müziği altı kanala ayıran bir Mac uygulaması: vokal, davul, bas, gitar, piyano ve diğer. Bunu Apple Music, Spotify ya da tarayıcıda o an çalan sesle canlı yapar, şarkı dosyalarıyla da çalışır. Her şey kendi Mac’inde olur.

## İndir

**[Shayra.dmg](https://github.com/bluestygian/shayra/releases/latest/download/Shayra.dmg)** (55 MB). Apple çipli bir Mac (M1 ve sonrası) ile macOS 15 ya da üstü gerekir.

1. Dosyayı aç, Shayra’yı **Applications** klasörüne sürükle.
2. Shayra’yı aç. Mac, uygulamayı doğrulayamadığını söyler; **Bitti**’ye bas. Sonra Sistem Ayarları’nda **Gizlilik ve Güvenlik** bölümünü aç, aşağı in ve **Yine de Aç**’a bas. Bu bir kez gerekir. Uyarının nedeni, Shayra’nın Apple’ın ücretli geliştirici programında olmaması.
3. Shayra ilk açılışta ayırma modellerini indirir (278 MB). Canlı ayırmayı ilk başlattığında Mac, ses kaydı için izin ister; izin ver.

## Neler yapar

- **Canlı.** Kaynağı seç, başlat. Seçtiğin uygulamanın kendi sesi susar, yerine ayrılmış kanallar çalar. MacBook Air M5’te altı kanalla gecikme 0,9 saniye; M1 gibi eski çiplerde birkaç saniyeyi bulabilir.
- **Şarkılar.** Bir MP3, M4A, WAV, AIFF ya da FLAC dosyasını pencereye bırak. Vuruşa oturan döngü kur, hızını değiştir, kendi karışımını kaydet ya da altı WAV dosyasını başka yerde kullan.
- **Üç dil.** Türkçe, İngilizce ve sağdan sola düzeniyle Arapça.

| Tuş | İş |
|---|---|
| Boşluk | Canlı ayırmayı başlat ya da durdur, şarkıyı çal ya da duraklat |
| 1 – 6 | Kanalı sustur |
| ← → | Şarkıda 5 saniye geri ya da ileri |
| ⌘1, ⌘2 | Canlı, Şarkılar |
| ⌘O, ⌘S | Şarkı ekle, karışımı kaydet |

## Gizlilik

Canlı dinlediğin ses kaydedilmez ve Mac’inden çıkmaz. Shayra internete yalnızca iki iş için bağlanır: ilk açılışta modelleri indirmek ve sen “Güncellemeleri Denetle” deyince GitHub’a yeni sürüm sormak. Hesap ve izleme yok.

## Modeller ve ne için kullanabileceğin

Shayra’nın içinde model yoktur. [demucs-mlx](https://huggingface.co/ssmall256/demucs-mlx) modellerini indirir; bunlar Alexandre Défossez’in (Meta AI) [Demucs](https://github.com/adefossez/demucs) modellerinin dönüştürülmüş halidir. Demucs’un kodu MIT lisanslı, ama geliştiricisi eğitilmiş modellerin lisansının net olmadığını ve altı kanallı modelin büyük ihtimalle ticari kullanıma kapalı olduğunu yazıyor. **Shayra’yı yalnızca kişisel, ticari olmayan işlerde kullan.** Bir şarkıyı ayırmak da sana o şarkı üzerinde hak vermez.

Vokal, davul ve bas genelde temiz çıkar. Gitar ve piyano daha zordur, bu kanallarda başka çalgıların izi kalabilir.

## Dosyalar nerede

- Ayrılan şarkılar: `~/Music/Shayra`
- Motor ve modeller: `~/Library/Application Support/Shayra`

Shayra’yı tamamen kaldırmak için uygulamayı ve bu iki klasörü sil.

## Koşullar

Shayra ücretsizdir ama açık kaynak değildir. © 2026 bluestygian, her hakkı saklıdır; ayrıntısı [kullanım koşullarında](LICENSE.md). Uygulamanın içindeki açık kaynak yazılımlar kendi lisanslarıyla kalır, listesi [THIRD-PARTY.md](THIRD-PARTY.md) dosyasındadır.

Apple Music ve Spotify, sahiplerinin markalarıdır. Shayra’nın bu şirketlerle bir bağı yoktur.
