const zespol = [
    { nazwisko: 'Z', imie: 'Kamil', grupa: '5', email: 'kamil@poczta.pl', indeks: '21557' },
    { nazwisko: 'L', imie: 'Gosia', grupa: '5', email: 'gosia@pocza.pl', indeks: '17904' }
];

const pola = ['nazwisko', 'imie', 'grupa', 'email', 'indeks'];
for (const pole of pola) {
    document.getElementById(pole).textContent = `${zespol[0][pole]}, ${zespol[1][pole]}`;
}

function pokazDane() {
    const tekst = pola.map(pole => `${pole}: ${document.getElementById(pole).textContent}`).join('\n');
    alert(tekst);
}

document.getElementById('pokazDane').addEventListener('click', pokazDane);