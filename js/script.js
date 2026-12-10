//variables
hellbutton = document.getElementById("hell")
heavenbutton = document.getElementById("heaven")
chestbutton = document.getElementById("chest")
donatebutton = document.getElementById("donate")
littleBox = document.getElementById("enemy");
lbStyle = window.getComputedStyle(littleBox);
topValue = lbStyle.getPropertyValue("top").replace("px", "");
littleBox.style.top = (Number(topValue) + 20) + "px";
numdefence = 0



//object list
const defence = []

//Button Onclick
hellbutton.onclick = () => {
    summonObj("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGw6XYrZeSpkEw20VRO0Qvlnw5VlLgK-afWNwGlFJqUA&s=10",1,"fire");
    numdefence+=1
};

heavenbutton.onclick = () => {
    summonObj("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUuRVE7cUnvHh2bcpyCW5CfW4-MQHjuq9N3Y6dgm8gkCYY0Oy68zRG31Y&s=10",1,"halo");
    numdefence+=1
};

chestbutton.onclick = () => {
    summonObj("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6a9LUv4eXxUgGeYF-iqiLz2A7FtwqAgN2gIq7e5T73Q&s=10",2,"chest");
    moveDown(document.getElementById("enemy"));
    numdefence+=1
};

donatebutton.onclick = () => {
    summonObj(0,3,"donate");
    numdefence+=1
};



//Summon Object function
function summonObj(source,randomtype,name) {
    defence.push(name.concat(numdefence))
    if (randomtype===1) {
        var obj = document.createElement("IMG");
        obj.setAttribute("src",source);
        
        document.body.appendChild(obj);
    } else if (randomtype===2) {
        if (Math.floor(Math.random() * 20)===2) {
        var obj = document.createElement("IMG");
        obj.setAttribute("src",source);
        document.body.appendChild(obj);
      };
    } else if (randomtype===3) {
        var obj = document.createElement("IMG");
        var random = Math.floor(Math.random() * 15)
        if (random>1&&random<6) {
            obj.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdqEaf7BHDL5qwtuSemXnfhrsNR9DpyKsNZsEqhYvo-Q&s=10");
            obj.setAttribute("height","25%");
            document.body.appendChild(obj);
        

        }else if (random>6&&random<12) {
            obj.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsawOUog4nqDSLNCuK5TxOmy5gWZKu1nYw9G4SBiFFGA&s");
            document.body.appendChild(obj);

        }else if (random>12&&random<15) {
            obj.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDTu9cAaQSk6zRigzpFLx8Y40T2fBUV9-W_WdN49m21g&s");
            obj.setAttribute("height","20%");
            document.body.appendChild(obj);
        }
    }
    

};


function moveDown(element) {
  var elStyle = window.getComputedStyle(element);
  var topValue = elStyle.getPropertyValue("top").replace("px", "");
  element.style.top = (Number(topValue) + 20) + "px";
}

function moveUp(element) {
  var elStyle = window.getComputedStyle(element);
  var topValue = elStyle.getPropertyValue("top").replace("px", "");
  element.style.top = (Number(topValue) - 20) + "px";
}
function moveRight(element) {
  var elStyle = window.getComputedStyle(element);
  var leftValue = elStyle.getPropertyValue("left").replace("px", "");
  element.style.left = (Number(leftValue) + 20) + "px";
}
function moveLeft(element) {
  var elStyle = window.getComputedStyle(element);
  var leftValue = elStyle.getPropertyValue("left").replace("px", "");
  element.style.left = (Number(leftValue) - 20) + "px";
}

function checkifdead() {
    if (littleBox.getBoundingClientRect().top === document.getElementById("him").getBoundingClientRect().top) {
        document.getElementById("him").style.display="none"

    }
}

function collision(obj1,obj2) {
    for (let x=0;x<5;x++) {
        var isColliding = !(
            obj1.top > obj2[i].bottom ||
            obj1.bottom < obj2[i].top ||
            obj1.left > obj2[i].right ||
            obj1.right < obj2[i].left
        );
    }

  if (isColliding) {
    him.style.display = "none";
  }
}
  

n = 100;
i = 0;
function run() {
  moveUp(littleBox);
  checkifdead();
  //collision(littleBox,defence.getBoundingClientRect);
  setTimeout(function() {
    i++;
    if (i < n) {        
      run();
    }
  }, 1000);
};
run();

