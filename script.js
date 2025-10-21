let bgIndex = 1;

function doiBackground() {
  bgIndex++;
  if (bgIndex > 3) bgIndex = 1;
  document.body.style.backgroundImage = `url('/background/b${bgIndex}.jpg')`;
}

function music() {
  const nhac = document.getElementById("bgmusic");
  if (nhac.paused) {
    nhac.play();
  } else {
    nhac.pause();
  }
}