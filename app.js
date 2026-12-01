const ADRES = "./ilanlar.json";

const durumEl = document.querySelector("#durum");
const ilanListesi = document.querySelector("#ilanlar");
const aramaKutusu = document.querySelector("#arama");
const alanSecimi = document.querySelector("#alan");

let ilanlar = [];

const alanEtiketleri = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  "veri": "Veri",
  "sistem": "Sistem"
};

const turEtiketleri = {
  "staj": "Staj",
  "is": "İş"
};

function durum(durumKodu, metin) {
  durumEl.dataset.durum = durumKodu;
  durumEl.textContent = metin;
}

function ciz(liste) {
  ilanListesi.innerHTML = "";

  if (liste.length === 0) {
    durum("bos", "Arama kriterlerinize uygun ilan bulunamadı.");
    return;
  }

  durum("veri", `${ilanlar.length} ilandan ${liste.length} tanesi gösteriliyor.`);

  liste.forEach((ilan) => {
    const li = document.createElement("li");
    li.className = "kart";
    li.dataset.id = ilan.id;

    const baslik = document.createElement("h3");
    baslik.textContent = ilan.pozisyon;

    const firma = document.createElement("p");
    firma.textContent = `Kurum: ${ilan.firma} · ${ilan.sehir}`;

    const detay = document.createElement("p");
    const alanAdi = alanEtiketleri[ilan.alan] || ilan.alan;
    const turAdi = turEtiketleri[ilan.tur] || ilan.tur;
    detay.textContent = `Alan: ${alanAdi} · Tür: ${turAdi}`;

    const aciklama = document.createElement("p");
    aciklama.textContent = ilan.aciklama;

    const tarih = document.createElement("p");
    tarih.textContent = `Son Başvuru: ${ilan.sonBasvuru}`;

    li.append(baslik, firma, detay, aciklama, tarih);
    ilanListesi.appendChild(li);
  });
}

function suz() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr-TR");
  const secilenAlan = alanSecimi.value;

  const filtrelenmis = ilanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr-TR");
    const aramaUygun = aranan === "" || metin.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ciz(filtrelenmis);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor...");

  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }
    ilanlar = await yanit.json();
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

aramaKutusu.addEventListener("input", suz);
alanSecimi.addEventListener("change", suz);

baslat();