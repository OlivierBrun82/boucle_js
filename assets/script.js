
let element = document.getElementById("1");
for (let i = 0; i <= 9; i++) {
    element.innerHTML += i;
}

let element2 = document.getElementById("2");
for (let i = 9; i>= 0 ; i--) {
    element2.innerHTML += i;
}

let element3 = document.getElementById("3");
for (let i = 1; i <= 9; i++) {
    element3.innerHTML += i;
}

let element4 = document.getElementById("4");
for (let i = 0; i <= 10; i++ , i++) {
    element4.innerHTML += i;
}

let element5 = document.getElementById("5");
for (let i = 10; i >= 0; i-- , i--) {
    element5.innerHTML += i;
}

let element6 = document.getElementById("6");
for (let i = 1; i <= 9; i++) {
    element6.innerHTML += i;
}

let element7 = document.getElementById("7");
const array = [5, 5, 5, 5, 5];
let sum = 0;

for (let i = 0; i < array.length; i++)  {
    // a chaque tour de boucle , j'ajoute la valeur i de l'element 
    //array[i]
    //sum = sum + la valeur du tour de boucle 
    element7.innerHTML = sum += array[i];   
}

let element8 = document.getElementById("8");
let exists = [10, 20];
let value = 20;
let found = false;

for (let i = 0; i < exists.length; i++) {
  if (exists[i] === value) {
    found = true;
    break;
  }
}
element8.innerHTML = found;


let element9 = document.getElementById("9");
function reverseString(str) {
    let reversed = ""; // créer une string vite pour stocker le mot en reverse
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i]; // ajoute chaque charater à la string inversé
    }
    return reversed;
}
let originalString = "rohT ciV";
let result = reverseString(originalString);
    element9.innerHTML = result;


// let element10 = document.getElementById("10");
// let word = "pistache";
//     function countVowels(str) {
//         const vowelsCount = 0;
//         const string = str.toString();
//         for (let i = 0; i <= string.length - 1; i++){
//             if ()
//         }

        
//     }
// element10.innerHTML = result;

// sur nav :
//1 : 0->9
//2 : 9->0
//3 : 1->9
//4 : 0 2 4 6 8 10
//5 : 10 8 6 4 2 0
//6 : 12345678987654321
// 8    sumArray(arr)    Additionne tous les nombres du tableau et retourne la somme.
// 9    exists(arr, value)    Retourne true si value existe dans le tableau, sinon false.
// 10    reverseString(str)    Retourne une nouvelle chaîne avec les lettres du mot à l’envers.
// 11    countVowels(str)    Compte et retourne le nombre de voyelles dans la chaîne.
// 12    minArray(arr)    Retourne le plus petit nombre contenu dans le tableau.
// 13    multiplesOf3(n)    Retourne un tableau contenant tous les multiples de 3 jusqu’à n.
// 14    isPalindrome(str)    Retourne true si le mot se lit dans les deux sens, sinon false.
// 15    findIndex(arr, value)    Retourne l’index de value dans le tableau (ou -1 si absent), sans .indexOf().
// 16    countLetters(str)    Retourne un objet indiquant combien de fois apparaît chaque lettre du mot