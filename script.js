const faktaBtn = document.getElementById('faktaBtn');
const faktaText = document.getElementById('faktaText');

const fakta = [
    "Devon Rex älskar värme och ligger gärna nära element eller under täcken.",
    "De fäller mycket lite och passar ofta för allergiker.",
    "Devon Rex är kända för att hoppa högt och klättra överallt.",
    "De gillar att följa efter sina ägare överallt i hemmet.",
    "De kan lära sig trick precis som hundar – till exempel apportera!"
];

faktaBtn.addEventListener('click', () => {
    const slump = Math.floor(Math.random() * fakta.length);
    faktaText.textContent = fakta[slump];
});

const kontaktForm = document.getElementById('kontaktForm');
const formSvar = document.getElementById('formSvar');

kontaktForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const namn = document.getElementById('namn').value;
    formSvar.textContent = `Tack, ${namn}! Vi återkommer till dig snart.`;
    kontaktForm.reset();
});
