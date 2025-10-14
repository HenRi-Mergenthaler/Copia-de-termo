const wordsMainContainer = document.getElementById("words-outter-container")
const keyIndicatorContainer = document.getElementById("key-indicators-container")

const alph = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
const idPrefix = "char-container-"
const tentativas = 6
const numDeLetras = 5
let wordAnswer = "prego".toUpperCase()
let canPlay = true

let currentTileYAxis = 0;
let selectedTileXAxis = -1;

document.addEventListener("keydown", (event) => {
    if(!canPlay) return
    switch (event.key) {
        case "ArrowRight":
            selectTile(currentTileYAxis, increaseX())
            break
        case "ArrowLeft":
            selectTile(currentTileYAxis, decreaseX())
            break
        case "Backspace":
            document.getElementById(`${idPrefix}${currentTileYAxis}${selectedTileXAxis}`).innerHTML = ""
            selectTile(currentTileYAxis, decreaseX())
            break
        case "Enter":
            enterWord()
            break
        default:
            if(event.key >= 'a' && event.key <= "z") {
                document.getElementById(`${idPrefix}${currentTileYAxis}${selectedTileXAxis}`).textContent = event.key
                selectTile(currentTileYAxis, increaseX())
            }
            break
    }
})

createGrid(tentativas, numDeLetras)
createUsedKeys()
selectCurrentTilesY()

function createGrid( tentativas, numDeLetras ){
    for (let i = 0; i < tentativas; i++ ) {
        wordsMainContainer.innerHTML += `<div class="chars-group-container" id="main-container-${i}"></div>`
        const wordContainer = document.getElementById(`main-container-${i}`)
        for ( let x = 0; x < numDeLetras; x++ ) {
            wordContainer.innerHTML += `<div class="char-container" id="char-container-${i}${x}" onclick="selectTile(${i},${x})"></div>`
        }
    }
}

function createUsedKeys(){
    for (let index = 0; index < 24; index++) {
        keyIndicatorContainer.innerHTML += `
        <div class="key-indicator" id="key-indicator-${index}"><h3>${alph[index].toUpperCase()}</h3></div>`
    }
}

function selectCurrentTilesY(){
    document.getElementById(`main-container-${currentTileYAxis}`).classList.add("current-container")
    
    currentTileYAxis > 0 && document.getElementById(`main-container-${currentTileYAxis-1}`).classList.remove("current-container")
    console.log("select")
}

function decreaseX(){
    if (selectedTileXAxis > 0) {
        return selectedTileXAxis - 1
    } else {
        return selectedTileXAxis
    }
}

function increaseX(){
    if (selectedTileXAxis < numDeLetras -1) {
        return selectedTileXAxis + 1
    }
    return selectedTileXAxis
}

function selectTile(i, x) {
    if ( i === currentTileYAxis) {
        if ( selectedTileXAxis != -1) {
            document.getElementById(idPrefix+currentTileYAxis+selectedTileXAxis).classList.remove("active")
        }
        selectedTileXAxis = x
        document.getElementById(idPrefix+i+x).classList.add("active")
    }

}

function enterWord() {
    let finalStr = "";
    for (let i = 0; i < numDeLetras; i++) {
        finalStr += document.getElementById(`${idPrefix}${currentTileYAxis}${i}`).textContent;
    }

    if (finalStr.length === numDeLetras) {
        verifyIfWordExists(finalStr).then((exists) => {
            if (exists) {
                verifyAnswer(finalStr, currentTileYAxis);
                document.getElementById(idPrefix + currentTileYAxis + selectedTileXAxis).classList.remove("active");
                currentTileYAxis++;
                selectTile(currentTileYAxis, 0);
                selectCurrentTilesY()
            } else {
                console.log("Palavra não existe!");
            }
        });
    }
}

function verifyIfWordExists(word) {
    return fetch('final.txt')
        .then((res) => res.text())
        .then((text) => {
            const wordsArr = text.split("\n");
            return wordsArr.includes(word.toLowerCase());
        })
        .catch((err) => {
            console.error(err);
            return false;
        });
}

function verifyAnswer(str, currentY) {
    const wordAnswerArr = wordAnswer.toLowerCase().split('')
    str.toLowerCase().split('').forEach((char, index) => {
        if(char === wordAnswerArr[index]) {
            document.getElementById(idPrefix + currentY + index).classList.add("word-correct")
            document.getElementById(`key-indicator-${alph.indexOf(char)}`).classList.add("word-correct")
        } else if (wordAnswerArr.includes(char)) {
            document.getElementById(idPrefix + currentY + index).classList.add("word-exists")
            document.getElementById(`key-indicator-${alph.indexOf(char)}`).classList.add("word-exists")
        } else {
            document.getElementById(`key-indicator-${alph.indexOf(char)}`).classList.add("word-tryed")
        }
    })
    wordAnswer.toLowerCase() === str.toLowerCase() && (canPlay = false)
}
