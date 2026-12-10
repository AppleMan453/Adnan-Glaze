document.getElementById("hell").onclick = () => {
    hell();
};

function hell() {
      var fire = document.createElement("IMG");
      fire.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGw6XYrZeSpkEw20VRO0Qvlnw5VlLgK-afWNwGlFJqUA&s=10");


    document.body.appendChild(fire);

};

document.getElementById("heaven").onclick = () => {
    heaven();
};

function heaven() {
      var halo = document.createElement("IMG");
      halo.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUuRVE7cUnvHh2bcpyCW5CfW4-MQHjuq9N3Y6dgm8gkCYY0Oy68zRG31Y&s=10");


    document.body.appendChild(halo);

};