import { ilanlariGetir } from "./veri.js";

const ADRES = "./ilanlar.json";
const DEPOLAMA_ANAHTARI = "basvuracaklarim";

const durumEl = document.querySelector("#durum");
const ilanListesi = document.querySelector("#ilanlar");
const aramaKutusu = document.querySelector("#arama");
const alanSecimi = document.querySelector("#alan");
const listeSayisiEl = document.querySelector("#liste-sayisi");

let ilanlar = [];
let basvuracaklarim = listeyiOku();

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

function listeyiOku() {
  try {
    const kayit = localStorage.getItem(DEPOLAMA_ANAHTARI);
    if (!kayit) return [];
    const dizi = JSON.parse(kayit);
    return Array.isArray(dizi) ? dizi.map(Number) : [];
  } catch (hata) {
    console.warn("Bozuk localStorage verisi sıfırlandı:", hata);
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(DEPOLAMA_ANAHTARI, JSON.stringify(basvuracaklarim));
}

function sayaciGuncelle() {
  listeSayisiEl.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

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

    const listedeMi = basvuracaklarim.includes(ilan.id);
    const dugme = document.createElement("button");
    dugme.type = "button";
    dugme.className = "basvur";
    dugme.textContent = listedeMi ? "Listemden çıkar" : "Listeme ekle";
    dugme.setAttribute("aria-pressed", String(listedeMi));

    li.append(baslik, firma, detay, aciklama, tarih, dugme);
    ilanListesi.appendChild(li);
  });
}

const norm = (s) => s.toLocaleLowerCase("tr-TR").replaceAll("ı", "i");

function suz() {
  const aranan = norm(aramaKutusu.value.trim());
  const secilenAlan = alanSecimi.value;

  const filtrelenmis = ilanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = norm(`${ilan.pozisyon} ${ilan.firma}`);
    const aramaUygun = aranan === "" || metin.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ciz(filtrelenmis);
}

ilanListesi.addEventListener("click", (olay) => {
  const dugme = olay.target.closest("button.basvur");
  if (!dugme) return;

  const kart = dugme.closest("li.kart");
  const ilanId = Number(kart.dataset.id);
  const listedeMi = basvuracaklarim.includes(ilanId);

  if (listedeMi) {
    basvuracaklarim = basvuracaklarim.filter((id) => id !== ilanId);
  } else {
    basvuracaklarim.push(ilanId);
  }

  const yeniDurum = !listedeMi;
  dugme.textContent = yeniDurum ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(yeniDurum));

  listeyiKaydet();
  sayaciGuncelle();
});

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor...");

  try {
    ilanlar = await ilanlariGetir(ADRES);
    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

aramaKutusu.addEventListener("input", suz);
alanSecimi.addEventListener("change", suz);

baslat();