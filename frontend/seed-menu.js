const TOKEN = process.argv[2];
if (!TOKEN) {
  console.error('Usage: node seed-menu.js <keycloak_access_token>');
  process.exit(1);
}

const BASE = 'http://localhost:8093/api/plats';

const menu = [
  { nom: 'Couscous au mouton',       description: "Le plat national tunisien, semoule fine avec agneau mijot\u00e9, l\u00e9gumes de saison et bouillon \u00e9pic\u00e9.", prix: 18.500 },
  { nom: "Brik \u00e0 l'\u0153uf",   description: "Feuille de brick croustillante farcie d'un \u0153uf, thon, pomme de terre et c\u00e2pres. Frite \u00e0 la demande.", prix: 4.500 },
  { nom: 'Ojja merguez',             description: "\u0152ufs brouill\u00e9s \u00e9pic\u00e9s avec merguez grill\u00e9es dans une sauce tomate relev\u00e9e \u00e0 l'harissa.", prix: 12.000 },
  { nom: 'Mloukhiya',                description: "Rago\u00fbt traditionnel \u00e0 base de cor\u00e8te potagère (jute), mijot\u00e9 avec agneau ou caille. Servi avec pain baguette.", prix: 16.000 },
  { nom: 'Chakchouka',               description: "Ratatouille tunisienne aux poivrons, tomates et \u0153ufs poch\u00e9s, parfum\u00e9e au cumin et coriandre.", prix: 10.000 },
  { nom: 'Tajine tunisien au b\u0153uf', description: "Gratin au four \u00e0 base d'\u0153ufs, viande hach\u00e9e, pommes de terre et fromage.", prix: 14.000 },
  { nom: 'Rfissa au poulet',         description: "Poulet mijot\u00e9 aux \u00e9pices (fenugrec, smen, cannelle) servi sur des feuilles de msemen effiloch\u00e9es.", prix: 15.000 },
  { nom: 'Lablabi',                  description: "Soupe de pois chiches relev\u00e9e \u00e0 l'ail, cumin, harissa et citron, servie sur des morceaux de pain rassis.", prix: 7.000 },
  { nom: 'Chorba frik',              description: "Soupe traditionnelle au bl\u00e9 vert concass\u00e9 (frik), viande d'agneau, tomate et coriandre fra\u00eeche.", prix: 6.000 },
  { nom: 'Kammounia',                description: "Rago\u00fbt de foie de veau au cumin et sauce tomate, un classique de la cuisine tunisoise.", prix: 11.000 },
  { nom: 'Friass\u00e9 tunisien',    description: "Petit sandwich frit garni de thon, haricots blancs, harissa, c\u00e2pres, olives et \u0153uf dur.", prix: 3.500 },
  { nom: 'Marka rouge au poulet',    description: "Rago\u00fbt de poulet en sauce tomate \u00e9pic\u00e9e avec pommes de terre, poivrons et olives vertes.", prix: 13.000 },
  { nom: 'Makroudh',                 description: "G\u00e2teau de semoule fourr\u00e9 aux dattes ou amandes, frit puis napp\u00e9 de miel dor\u00e9.", prix: 3.500 },
  { nom: 'Baklawa tunisienne',       description: "Feuillet\u00e9 aux noix, pistaches et amandes, parfum\u00e9 \u00e0 l'eau de fleur d'oranger et sirop de miel.", prix: 4.000 },
  { nom: 'Assida zgougou',           description: "Dessert cr\u00e9meux aux graines de pin d'Alep, garni de cr\u00e8me fra\u00eeche, noisettes et noix.", prix: 5.000 },
  { nom: 'Bambalouni',               description: "Beignet tunisien souffl\u00e9, frit et tremp\u00e9 dans le miel ou le sucre vanil\u00e9. Sp\u00e9cialit\u00e9 de rue.", prix: 2.500 },
  { nom: 'Kaak Warka',               description: "Biscuit feuillet\u00e9 en forme de couronne, parfum\u00e9 \u00e0 l'eau de fleur d'oranger et aux graines de s\u00e9same.", prix: 2.000 },
];

async function seed() {
  let ok = 0;
  for (const plat of menu) {
    try {
      const res = await fetch(BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify(plat),
      });
      if (res.ok) {
        const data = await res.json();
        console.log(`OK [${data.id}] ${data.nom}`);
        ok++;
      } else {
        const txt = await res.text().catch(() => '');
        console.error(`FAIL ${plat.nom} -> HTTP ${res.status} ${txt}`);
      }
    } catch (err) {
      console.error(`FAIL ${plat.nom} -> ${err.message}`);
    }
  }
  console.log(`\nSeeded ${ok}/${menu.length} plats.`);
}

seed();
