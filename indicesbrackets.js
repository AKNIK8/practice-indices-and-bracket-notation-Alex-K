let librarySystem = [
    ["The Great Gatsby", "The Bible", "Fight Club"],
    ["Star Wars", "Titanic", "Lion King"],
    ["Moby Dick", "It", "Dune"]
];
console.log(librarySystem[0][0], librarySystem[0][1], librarySystem[0][2], librarySystem[1][0], librarySystem[1][1], librarySystem[1][2], librarySystem[2][0], librarySystem[2][1], librarySystem[2][2]);

let rowOne = 0
let rowTwo = 1
let rowThree = 2
let itemOne = 0
let itemTwo = 1
let itemThree = 2

console.log(librarySystem[rowOne][itemOne], librarySystem[rowOne][itemTwo], librarySystem[rowOne][itemThree], librarySystem[rowTwo][itemOne], librarySystem[rowTwo][itemTwo], librarySystem[rowTwo][itemThree], librarySystem[rowThree][itemOne], librarySystem[rowThree][itemTwo], librarySystem[rowThree][itemThree]);

for (let i =0;i < librarySystem.length;i++);{
    for (let j = 0;j < librarySystem.length;j++){
    console.log(librarySystem[j]);
    }
}
