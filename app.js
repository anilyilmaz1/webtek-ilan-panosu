const durum = document.querySelector("#durum");
const ilanListesi = document.querySelector("#ilanlar");

function ilanlariCiz(ilanlar) {
  ilanListesi.innerHTML = "";

  if (ilanlar.length === 0) {
    durum.textContent = "Şu anda açık ilan bulunmuyor.";
    return;
  }

  durum.textContent = `${ilanlar.length} açık ilan listeleniyor.`;

  ilanlar.forEach((ilan) => {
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

    li.append(baslik, sirket, detay, tarih);
    ilanListesi.appendChild(li);
  });
}

async function ilanlariYukle() {
  durum.textContent = "İlanlar yükleniyor...";
  durum.removeAttribute("data-durum");

  try {
    const yanit = await fetch("./ilanlar.json");
    if (!yanit.ok) {
      throw new Error(`Sunucu hatası: ${yanit.status}`);
    }
    const ilanlar = await yanit.json();
    ilanlariCiz(ilanlar);
  } catch (hata) {
    durum.textContent = "İlanlar yüklenirken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.";
    durum.dataset.durum = "hata";
    console.error("İlan yükleme hatası:", hata);
  }
}

ilanlariYukle();