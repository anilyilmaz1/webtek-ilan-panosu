const durum = document.querySelector("#durum");
const ilanListesi = document.querySelector("#ilanlar");
const aramaKutusu = document.querySelector("#arama");
const alanSecimi = document.querySelector("#alan-filtre");
const formAlanSecimi = document.querySelector("#ilgi-alani");

let tumIlanlar = [];

const alanDegerEslesmesi = {
  "Ön yüz": "on-yuz",
  "Arka uç": "arka-uc",
  "Veri": "veri",
  "Sistem": "sistem"
};

function ilanlariCiz(liste) {
  ilanListesi.innerHTML = "";

  if (tumIlanlar.length === 0) {
    durum.textContent = "Şu anda açık ilan bulunmuyor.";
    return;
  }

  if (liste.length === 0) {
    durum.textContent = "Arama kriterlerinize uygun ilan bulunamadı.";
    return;
  }

  durum.textContent = `${tumIlanlar.length} ilandan ${liste.length} tanesi gösteriliyor.`;

  liste.forEach((ilan) => {
    const li = document.createElement("li");
    li.className = "kart";

    const baslik = document.createElement("h3");
    baslik.textContent = ilan.baslik;

    const sirket = document.createElement("p");
    sirket.textContent = `Kurum: ${ilan.sirket} · ${ilan.sehir}`;

    const detay = document.createElement("p");
    detay.textContent = `Alan: ${ilan.alan} · Tür: ${ilan.tur}`;

    const tarih = document.createElement("p");
    tarih.textContent = `Son Başvuru: ${ilan.sonTarih}`;

    const basvurDugmesi = document.createElement("button");
    basvurDugmesi.type = "button";
    basvurDugmesi.className = "kart-basvur";
    basvurDugmesi.textContent = "Bu İlan İçin Başvur";
    basvurDugmesi.addEventListener("click", () => {
      if (formAlanSecimi && alanDegerEslesmesi[ilan.alan]) {
        formAlanSecimi.value = alanDegerEslesmesi[ilan.alan];
      }
      document.querySelector("#basvuru-bolumu").scrollIntoView({ behavior: "smooth" });
    });

    li.append(baslik, sirket, detay, tarih, basvurDugmesi);
    ilanListesi.appendChild(li);
  });
}

function filtrele() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr-TR");
  const secilenAlan = alanSecimi.value;

  const filtrelenmis = tumIlanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = `${ilan.baslik} ${ilan.sirket} ${ilan.sehir}`.toLocaleLowerCase("tr-TR");
    const aramaUygun = aranan === "" || metin.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ilanlariCiz(filtrelenmis);
}

async function ilanlariYukle() {
  durum.textContent = "İlanlar yükleniyor...";
  durum.removeAttribute("data-durum");

  try {
    const yanit = await fetch("./ilanlar.json");
    if (!yanit.ok) {
      throw new Error(`Sunucu hatası: ${yanit.status}`);
    }
    tumIlanlar = await yanit.json();
    ilanlariCiz(tumIlanlar);
  } catch (hata) {
    durum.textContent = "İlanlar yüklenirken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.";
    durum.dataset.durum = "hata";
    console.error("İlan yükleme hatası:", hata);
  }
}

aramaKutusu.addEventListener("input", filtrele);
alanSecimi.addEventListener("change", filtrele);

ilanlariYukle();