window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const button = object('5w1VxWN30bu');
var player = GetPlayer();
var name = player.GetVar("UserName");

fetch("https://script.google.com/macros/s/AKfycbyiI2VQR3B-FOtTfjNsgxbxfUeaqproEjgh92q5YA9ke5_rLKCDfe0jkijJVJ2UzMrY/exec", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: name })
});
}

window.Script2 = function()
{
  const restart1 = object('6cMC1vufi8x');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "QUÉ_INFORMACIÓN_ADICIONAL_NECESITA_PARA_ACTUAR", fieldNumber: "qué_información_adicional_necesita_para_actuar", answer: player.GetVar("QUÉ_INFORMACIÓN_ADICIONAL_NECESITA_PARA_ACTUAR_qué_información_adicional_necesita_para_actuar") }
];

fetch("https://script.google.com/macros/s/AKfycbyiI2VQR3B-FOtTfjNsgxbxfUeaqproEjgh92q5YA9ke5_rLKCDfe0jkijJVJ2UzMrY/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

window.Script3 = function()
{
  const restart1 = object('5g9gLz1SFyV');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "CUÁLES_SON_SUS_PRÓXIMOS_PASOS", fieldNumber: "What_do_you_need_to_do", answer: player.GetVar("CUÁLES_SON_SUS_PRÓXIMOS_PASOS_Qué_necesita_hacer") },
  { name: userName, slide: "CUÁLES_SON_SUS_PRÓXIMOS_PASOS", fieldNumber: "Who_will_do_it", answer: player.GetVar("CUÁLES_SON_SUS_PRÓXIMOS_PASOS_Quién_lo_hará") },
  { name: userName, slide: "CUÁLES_SON_SUS_PRÓXIMOS_PASOS", fieldNumber: "What_resources_are_needed", answer: player.GetVar("CUÁLES_SON_SUS_PRÓXIMOS_PASOS_Qué_recursos_se_necesitan") }
];

fetch("https://script.google.com/macros/s/AKfycbyiI2VQR3B-FOtTfjNsgxbxfUeaqproEjgh92q5YA9ke5_rLKCDfe0jkijJVJ2UzMrY/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

window.Script4 = function()
{
  const restart1 = object('5zARIXDha6l');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "CUÁLES_SON_SUS_PRÓXIMOS_PASOS", fieldNumber: "Qué_necesita_hacer_", answer: player.GetVar("CUÁLES_SON_SUS_PRÓXIMOS_PASOS_Qué_necesita_hacer_") },
  { name: userName, slide: "CUÁLES_SON_SUS_PRÓXIMOS_PASOS", fieldNumber: "Quién_lo_hará_", answer: player.GetVar("CUÁLES_SON_SUS_PRÓXIMOS_PASOS_Quién_lo_hará_") },
  { name: userName, slide: "CUÁLES_SON_SUS_PRÓXIMOS_PASOS", fieldNumber: "Qué_recursos_se_necesitan_", answer: player.GetVar("CUÁLES_SON_SUS_PRÓXIMOS_PASOS_Qué_recursos_se_necesitan_") }
];

fetch("https://script.google.com/macros/s/AKfycbyiI2VQR3B-FOtTfjNsgxbxfUeaqproEjgh92q5YA9ke5_rLKCDfe0jkijJVJ2UzMrY/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

window.Script5 = function()
{
  const restart1 = object('5nXg8JDi0bs');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "QUÉ_SE_DESTACA_EN_LA_SITUACIÓN", fieldNumber: "Detalle_1", answer: player.GetVar("QUÉ_SE_DESTACA_EN_LA_SITUACIÓN_ACTUAL_Detalle_1") },
  { name: userName, slide: "QUÉ_SE_DESTACA_EN_LA_SITUACIÓN", fieldNumber: "Detalle_2", answer: player.GetVar("QUÉ_SE_DESTACA_EN_LA_SITUACIÓN_ACTUAL_Detalle_2") }
];

fetch("https://script.google.com/macros/s/AKfycbyiI2VQR3B-FOtTfjNsgxbxfUeaqproEjgh92q5YA9ke5_rLKCDfe0jkijJVJ2UzMrY/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

};
