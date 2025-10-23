// Ten kod wykonuje się za każdym razem w przeglądarce
// i wyświetla console.log() w konsoli przeglądarki.
// Dzieje się tak, ponieważ połączyłem ten kod (skrypt)
// z plikiem index.html, który otwieram w przeglądarce.

// Tutaj DEFINIUJEMY różne funkcje
// Funkcja to jak taki guzik - ale najpierw musimy 
// napisać co ten "guzik" ma robić.

function createCharacter(imie, klasa) {
    // zwracamy obiekt, który ma właściwości name, role, level
    return {
        name: imie,
        role: klasa,
        level: 1,
        skills: [],
        equipment: {
            weapon: "",
            armor: "Fajne wyglądające galoty",
            items: ["buty"]
        }
    }
}

// Dodaj postaci przedmiot
function addItem(character, item) {
    character.equipment.items.push(item)
    // character.equipment.items = [item]
}

// Naucz postać nowej umiejętności
function learnSkill(character, newSkill) {
    character.skills.push(newSkill)
}

// Dodaj poziom postaci
function levelUp(character) {
    const obecnyPoziom = character.level
    character.level = obecnyPoziom + 1
}

function characterDescription(character) {
    console.log(`
=== KARTA POSTACI ===
Imię: ${character.name}
Klasa: ${character.role}
Poziom: ${character.level}

Umiejętności:
${character.skills.map((skill) => "- " + skill).join("\n")}

Ekwipunek:
Broń: ${character.equipment.weapon}
Zbroja: ${character.equipment.armor}
Przedmioty:
${character.equipment.items.map((item) => "- " + item).join("\n")}
`)
}



// Od tego miejsca zaczyna się UŻYWANIE funkcji
// Wcześniej zdefiniowaliśmy "guzik" (czyli funkcję),
// teraz możemy ten guzik "naciskać" (w konktekście
// funkcji - używać).

// Tworzymy postać za pomocą funkcji (tworzymy obiekt
// i przypisujemy go do zmiennej myCharacter)
// Ta linia kodu musi znajdować się zanim zaczniemy
// używać innych funkcji, wymagających naszej postaci
const myCharacter = createCharacter("Juri", "Bard")

// Dodajemy przedmiot do ekwipunku postaci
// Postać musi być zdefiniowana wyżej w kodzie, inaczej
// kod nie zadziała, bo nie znajdzie "myCharacter"
addItem(myCharacter, "Stone pot")

// Uczymy postać nowej umiejętności
learnSkill(myCharacter, "Walka mieczem jednoręcznym")

// Levelujemy postać!
levelUp(myCharacter)

// Znowu levelujemy postać! Tym razem 4 razy.
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)

// Wyświetlamy naszą postać (nasz obiekt, reprezentujący postać)
console.log(myCharacter)

// Uczymy postać nowej umiejętności
learnSkill(myCharacter, "Bicie chłopów cepem")

// Postać w tym miejscu powinna być wylevelowana aż 5 razy,
// co w moim wypadku daje 6 level.

characterDescription(myCharacter)