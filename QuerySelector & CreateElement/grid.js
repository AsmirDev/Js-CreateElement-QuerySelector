let cars = [
    {
        name: "Porsche 911",
        price: 55911,
        image: "https://prod.pictures.autoscout24.net/listing-images/7d10f734-26f4-46d8-bf57-db2bc6c6bb9c_559630ad-a0b8-4aca-b546-eaa18b6bd9df.jpg/720x540.webp"
    },
    {
        name: "Ford Mustang",
        price: 69990,
        image: "https://prod.pictures.autoscout24.net/listing-images/1eae53fb-55ef-4f90-9574-6e399a1865e1_817f53b4-1845-4891-983f-8b5a3a76612a.jpg/720x540.webp"
    },
    {
        name: "Renault Megane",
        price: 7990,
        image: "https://prod.pictures.autoscout24.net/listing-images/a0d4b8bd-806b-4fac-b643-20b2be0a3a1a_bd5a2282-d3fb-4bcd-8e72-decaf5165ccc.jpg/720x540.webp"
    },
    {
        name: "Jaguar XJ 4.0 Sport reg",
        price: 10500,
        image: "https://www.njuskalo.hr/image-w920x690/auti/jaguar-xj-4.0-sport-slika-208882389.jpg"
    },
    {
        name: "Jaguar XF R-Sport 2,0 D",
        price: 12490,
        image: "https://www.njuskalo.hr/image-w920x690/auti/jaguar-xf-r-sport-2.0-d-automatik-hr-auto-koza-navi-r-kamera-slika-273460834.jpg"
    },
    {
        name: "Fiat 500 1.2 SPORT",
        price: 9790,
        image: "https://www.njuskalo.hr/image-w920x690/auti/fiat-500-1.2-sport-autom-klima-apple-carplay-android-pdc-2016-slika-219338897.jpg"
    },
    {
        name: "Jaguar XE 2.0D 180PS R-Sport AUT PANO AKT TEMPO GRET SED",
        price: 11990,
        image: "https://www.njuskalo.hr/image-w920x690/auti/jaguar-xe-2.0d-180ps-r-sport-aut-pano-akt-tempo-gret-sed-slika-273369675.jpg"
    },
    {
        name: "Renault Megane dCi",
        price: 15700,
        image: "https://www.njuskalo.hr/image-w920x690/auti/renault-megane-dci-automatik-slika-237381628.jpg"
    }
];

for (let car of cars) {
    let name = document.createElement("p");
    name.textContent = car.name;

    document.body.appendChild(name);


    console.log(car.name);

}

