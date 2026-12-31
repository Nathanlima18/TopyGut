const fs = require("fs");
const fotos = ["1789231916884-514712807.png", "1789231472975-458008167.png", "1789231176993-58283751.png", "1789229050652-3209944.png", "1789229920096-639702620.png", "1789230545534-506327270.png", "1789233240505-968483639.png", "1789232347660-790206103.png", "1789232738941-642692319.png", "1789229247201-99606559.png", "1789229424668-245998759.png", "1789228544921-548417420.jpg", "1789233447255-769164990.jpg", "1789228947209-473058114.png"];
(async () => {
  fs.mkdirSync("img/produtos", { recursive: true });
  let ok = 0;
  for (const f of fotos) {
    const r = await fetch("https://topygut-production.up.railway.app/uploads/produtos/" + f);
    if (!r.ok) { console.log("FALHOU: " + f); continue; }
    fs.writeFileSync("img/produtos/" + f, Buffer.from(await r.arrayBuffer()));
    ok++;
  }
  console.log(ok + " de " + fotos.length + " fotos salvas");
})();
