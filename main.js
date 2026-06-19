const sertif = document.getElementById('sertif');
const bgMusic = document.getElementById('bgMusic');

function sertifOn(){
  sertif.style.display = "flex";
}
function sertifOff(){
  sertif.style.display = "none";
}

function music(){
  if (bgMusic.paused) {
    bgMusic.currentTime = 0;
    bgMusic.play();
  } else {
    bgMusic.pause();
  }
}