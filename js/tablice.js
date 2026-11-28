function wypisz(tekst) {
    const akapit = document.createElement('p');
    akapit.textContent = tekst;
    document.getElementById('tablice').append(akapit);
}

const tablica = ['Pizza', 'Burger', 'Sushi', 'Makaron', 'Pierogi'];
console.log(tablica);
console.table(tablica);
wypisz(Wybrany element: ${tablica[2]});

tablica[tablica.length - 1] = 'Nowa wartość';
console.log(tablica[tablica.length - 1]);

tablica[5] = 'nowy6';
console.log(tablica.length);
tablica[tablica.length] = 'nowy7';
console.log(tablica.length);
tablica.push('nowy8', 'nowy9', 'nowy10', 'nowy11');
console.log(tablica.length);

//Etap 2

const nowaDlugosc = tablica.unshift('nowy12', 'nowy13');
console.log(nowaDlugosc);

wypisz(Tablica: ${tablica.join(', ')} (elementów: ${tablica.length}));

const szukany = 'Sushi';
wypisz(Czy zawiera "${szukany}": ${tablica.includes(szukany)}, pozycja: ${tablica.indexOf(szukany)});

const oceny = [
    { przedmiot: 'JavaScript', ocena: 5 },
    { przedmiot: 'Git', ocena: 4 },
    { przedmiot: 'HTML', ocena: 5 },
    { przedmiot: 'CSS', ocena: 3 }
];

wypisz(`${oceny[1].przedmiot}: ${oceny[1].ocena}`);
oceny.forEach(o => wypisz(`${o.przedmiot} – ocena: ${o.ocena}`));

const nazwy = oceny.map(o => o.przedmiot);
wypisz(`Przedmioty: ${nazwy.join(', ')}`);

const piatki = oceny.filter(o => o.ocena === 5);
wypisz(`Piątki (${piatki.length}): ${piatki.map(o => o.przedmiot).join(', ')}`);

let suma = 0;
oceny.forEach(o => { suma += o.ocena; });
wypisz(`Średnia ocen: ${(suma / oceny.length).toFixed(2)}`);