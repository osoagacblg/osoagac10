const agaclar = [
    {
        ad: 'Paşa Kılıcı (<span class="bilimsel">Dracaena trifasciata</span>)',
        bilgi: "3-5 yaş aralığındadır.Sert, etli ve kılıç benzeri dik yapraklara sahiptir. Yaprak kenarları genellikle sarı veya açık yeşil bir şeritle çevrilidir, iç kısımlarda ise koyu yeşil yatay desenler bulunur.Geceleri oksijen üretmeye devam edebilen nadir bitkilerden biridir ve iç mekan hava kalitesini artırmasıyla bilinir.Bakımı en kolay iç mekan bitkilerinden biridir. Susuzluğa, düşük ışığa ve ihmale karşı oldukça dayanıklıdır.",
        resim: "images/agac10.jpg"
    },
];

function getId() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get("id")) || 1;
}

function agaciGoster(id) {
    const agac = agaclar[id - 1];
    document.getElementById("agacAdi").innerHTML = agac.ad;
    document.getElementById("agacBilgi").innerText = agac.bilgi;
    document.getElementById("agacResim").src = agac.resim;
}

function sonrakiAgac() {
    let id = getId();
    id++;
    if (id > agaclar.length) id = 1;
    window.location.search = "?id=" + id;
}

agaciGoster(getId());