var tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
document.body.appendChild(tag);

var klu;  
var klu1;  

function onYouTubeIframeAPIReady() {

  klu = new YT.Player("player", {
    height: "360",
    width: "640",
    videoId: "iTsDycQN-zQ" 
  });


  document.getElementById("play").onclick = () => klu.playVideo();
  document.getElementById("pause").onclick = () => klu.pauseVideo();
  document.getElementById("stop").onclick = () => {
    klu.stopVideo();
    klu.seekTo(0);
  };
  document.getElementById("mute").onclick = () => klu.mute();
  document.getElementById("fullvideo").onclick = () => klu.unMute();

  
  document.getElementById("next1").onclick = () => {
    klu.loadVideoById("auLxVNgqPe8");
  };

  
  klu1 = new YT.Player("player1", {
    height: "360",
    width: "640",
    videoId: "auLxVNgqPe8" 
  });


  document.getElementById("play1").onclick = () => klu1.playVideo();
  document.getElementById("pause1").onclick = () => klu1.pauseVideo();
  document.getElementById("stop1").onclick = () => {
    klu1.stopVideo();
    klu1.seekTo(0);
  };
  document.getElementById("mute1").onclick = () => klu1.mute();
  document.getElementById("fullvideo1").onclick = () => klu1.unMute();

  document.getElementById("next2").onclick = () => {
    klu1.loadVideoById("iTsDycQN-zQ"); 
  };
}
