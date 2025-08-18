const game = {
  name: "Hollow Knight",
  description:
    "Um desafiador jogo de ação e aventura em 2D ambientado em um vasto mundo subterrâneo cheio de insetos e mistérios.",
  //   tags: ["Metroidvania"],
  platform: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
  steam_link: "https://store.steampowered.com/app/367520/Hollow_Knight/",
  price: "R$ 27.99",
  tags: ["Metroidvania"],
};

let dbData = {
  name: "Grand Theft Auto V",
  description:
    "GTA V é um jogo de ação e aventura em mundo aberto que se passa no estado fictício de San Andreas, inspirado na Califórnia. Os jogadores podem explorar livremente a cidade de Los Santos e o interior rural, alternando entre três protagonistas com histórias interligadas.",
  tags: ["Ação", "Aventura", "Mundo Aberto"],
  platform: ["PC", "PlayStation", "Xbox"],
  steam_link: "https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/",
  price: "R$ 59.99",
};

/** This function will be responsible for manipulating the data
 * sent in the body request, do that i can learn how can i
 * manipulate the data on the patch route
 */
function path(body) {
  const reqFields = Object.keys(body).sort();
  const dbFields = [
    "name",
    "description",
    "tags",
    "platform",
    "steam_link",
    "price",
  ].sort();

  const isValidField = reqFields.every((item, i) => item === dbFields[i]);

  if (!isValidField) return;

  const novo = dbFields.reduce((acc, item) => {
    acc = {...acc, [`${item}`]: (dbData[item] = game[item]) }
    return acc
  }, {});

  console.log(novo);
}

path(game);
