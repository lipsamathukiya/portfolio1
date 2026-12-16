let index = 1;
function showImage() {
    document.getElementById("img1").style.display = "none";
    document.getElementById("img2").style.display = "none";
    document.getElementById("img3").style.display = "none";
    document.getElementById("img4").style.display = "none";
    document.getElementById("img5").style.display = "none";
    document.getElementById("img6").style.display = "none";
    if (index == 1) {
        document.getElementById("img1").style.display = "block";
        document.getElementById("imageName").innerHTML = "Beautiful Butterfly";
    }
    else if (index == 2) {
        document.getElementById("img2").style.display = "block";
        document.getElementById("imageName").innerHTML = "Beautiful flower";
    }
    else if (index == 3) {
        document.getElementById("img3").style.display = "block";
        document.getElementById("imageName").innerHTML = "Beautiful rose";
    }
    else if (index == 4) {
        document.getElementById("img4").style.display = "block";
        document.getElementById("imageName").innerHTML = "Animal";
    }
    else if (index == 5) {
        document.getElementById("img5").style.display = "block";
        document.getElementById("imageName").innerHTML = "Beautiful Nature";
    }
    else if (index == 6) {
        document.getElementById("img6").style.display = "block";
        document.getElementById("imageName").innerHTML = "Beautiful Mountain";
    }
}
function previousimage() {
    index--;
    if (index < 1){
        index = 6;
    }
    showImage();
}
function nextimage() {
    index++;
    if (index > 6){
        index = 1;
    }
    showImage();
}


showImage();
