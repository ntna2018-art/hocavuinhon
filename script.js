let bgIndex = 1;

function doiBackground() {
  bgIndex++;
  if (bgIndex > 3) bgIndex = 1;
  document.body.style.backgroundImage = `url('b${bgIndex}.jpg')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundRepeat = "no-repeat";
}

function music() {
  const nhac = document.getElementById("bgmusic");
  if (nhac.paused) {
    nhac.play();
  } else {
    nhac.pause();
  }
}
