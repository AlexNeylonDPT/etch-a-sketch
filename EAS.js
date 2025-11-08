let container = document.querySelector('#container'); //link to html container element
createNewGrid(16);  //initiates to 16


const eraseButton = document.querySelector('#erase');
eraseButton.addEventListener('click', function() {
    let userInput = prompt("How many squares would you like your new grid?");
    while (userInput < 1 || userInput > 100) {
        userInput = prompt("How many squares would you like your new grid? (min 1, max 100)");
    }
    container.remove();
    const newContainer = document.createElement("div");
    newContainer.id ="container";
    document.body.appendChild(newContainer);
    container = newContainer;
    createNewGrid(userInput);
    });

 function createNewGrid(numSquare){
    for (let i = 0; i < numSquare; i++){   
        const newRow = document.createElement('div');
        newRow.id = 'gridRow';
        container.appendChild(newRow);
        for (let j = 0; j < numSquare; j++){
            const gridDiv = document.createElement("div");
            gridDiv.classList.add('gridSquare');
            newRow.appendChild(gridDiv);
        }
    }
     const hoverableElement = document.querySelectorAll('.gridSquare');
     hoverableElement.forEach(element => {
        element.addEventListener('mouseover', function() {
            this.style.backgroundColor = "pink";
        });
    });
 }   
    
    

   

    
