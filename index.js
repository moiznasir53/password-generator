let pswdOne = document.getElementById("pswd-1")
let pswdTwo = document.getElementById("pswd-2")

const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s",
    "t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generateRandom() {
    let passwordOne = ""
    let passwordTwo = ""
    
    for(let i=0; i<15;i++) {
        let randomPasswordOne = Math.floor(Math.random()*characters.length)
        let randomPasswordTwo = Math.floor(Math.random()*characters.length)
        passwordOne += characters[randomPasswordOne]
        passwordTwo += characters[randomPasswordTwo]
    }
    pswdOne.textContent = passwordOne
    pswdTwo.textContent = passwordTwo
}

pswdOne.addEventListener("click", function() {
    navigator.clipboard.writeText(pswdOne.textContent)
    pswdOne.textContent = "Copied!"
})

pswdTwo.addEventListener("click", function() {
    navigator.clipboard.writeText(pswdTwo.textContent)
    pswdTwo.textContent = "Copied!"
})
