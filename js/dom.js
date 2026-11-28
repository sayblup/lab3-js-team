const liczbaFormularzy = document.forms.length;
const liczbaObrazkow = document.images.length;
const liczbaLinkow = document.links.length;
const liczbaAkapitow = document.querySelectorAll('#projekt1 p').length;

console.log('Formularze:', liczbaFormularzy);
console.log('Obrazki:', liczbaObrazkow);
console.log('Odnośniki:', liczbaLinkow);
console.log('Akapity w #projekt1:', liczbaAkapitow);

//Etap  3

JavaScriptconst lista = document.getElementById('lista');
const wartosci = [
    Formularze: ${liczbaFormularzy},
    Obrazki: ${liczbaObrazkow},
    Odnośniki: ${liczbaLinkow}
];

for (const tekst of wartosci) {
    const li = document.createElement('li');
    li.textContent = tekst;
    lista.append(li);
}