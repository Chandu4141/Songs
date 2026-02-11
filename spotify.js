let play=document.getElementById("play")
let audio=document.getElementById("audio")
let next=document.getElementById("next")
let prev=document.getElementById("prev")
let volume_up=document.getElementById("volup")
let volume_down=document.getElementById("voldown")
let currentTime=document.getElementById("currenttime")
let duration=document.getElementById("duration")
let progress=document.getElementById("progress")
let img=document.getElementById("img")
let name1=document.getElementById("name");
let playicon=play.querySelector("i");

let curind=0;
let Audiotracks=[
    
    "OMG Daddy - SenSongsMp3.Co (1).mp3",
    "Samajavaragamana - SenSongsMp3.Co (1).mp3",
    "Buttabomma - SenSongsMp3.Co.mp3",
    "Ramuloo Ramula - SenSongsMp3.Co.mp3",
    "Sittharala Sirapadu - SenSongsMp3.Co.mp3",
    "Samajavaragamana (Female) - SenSongsMp3.Co.mp3"

];
let images=[
    "https://pbs.twimg.com/media/EghpCLkVgAE1xgG.jpg",
    "https://www.bollywoodhungama.com/wp-content/uploads/2019/12/allu.jpg",
    "https://w0.peakpx.com/wallpaper/342/603/HD-wallpaper-ala-vaikunthapurramu-allu-arjun-butta-bomma-pooja-hegde.jpg",
    "https://www.naasongs.to/wp-content/uploads/2019/11/Ala-Vaikuntapuramlo-2019-Ramuloo-Ramulaa.jpg",
    "https://w0.peakpx.com/wallpaper/881/528/HD-wallpaper-allu-arjun-ala-vaikunthapurramulo-telugu-movie.jpg",
    "https://w0.peakpx.com/wallpaper/1004/807/HD-wallpaper-ala-vaikunthapurramu-allu-arjun-pooja-hegde-samajavaragamana.jpg"
];
let names=[
    " ...OMG Daddy... ",
    " ...Samajavaragamana... ",
    " ...Buttabomma... ",
    " ...Ramuloo Ramula... ",
    " ...Sittharala Sirapadu... ",
    " ...Samajavaragamana (Female)... "

];
audio.src=Audiotracks[curind];
img.src=images[curind];
name1.textContent=names[curind];
audio.addEventListener("loadedmetadata",function(){
    duration.textContent=formatTime(audio.duration);
    progress.max=audio.duration;
});

audio.addEventListener("timeupdate",function(){
    currentTime.textContent=formatTime(audio.currentTime);
    progress.value=audio.currentTime;

});

progress.addEventListener("input",function(){
    audio.currentTime=progress.value;
});
audio.addEventListener("ended", function () {
    next.click(); 
    img.classList.remove("rotate");

});

function formatTime(seconds){
    let min=Math.floor(seconds/60);
    let sec=Math.floor(seconds%60);
    sec=(sec<10?'0'+sec:sec);
    return `${min}:${sec}`; 

}

next.addEventListener("click",function(event){
    curind++;
    if(curind>Audiotracks.length-1){
        curind=0;
    }
    audio.src=Audiotracks[curind];
    img.src=images[curind];
    name1.textContent=names[curind];
    audio.play();
    playicon.classList.remove("bi", "bi-play-circle-fill");
    playicon.classList.add("bi", "bi-pause-circle-fill");
    img.classList.add("rotate");
});
prev.addEventListener("click",function(event){
    curind--;
    if(curind<0){
        curind=Audiotracks.length-1;
    }
    audio.src=Audiotracks[curind];
    img.src=images[curind];
    name1.textContent=names[curind];
    audio.play();
    playicon.classList.remove("bi", "bi-play-circle-fill");
    playicon.classList.add("bi", "bi-pause-circle-fill");
    img.classList.add("rotate");

});

play.addEventListener("click",function(event){
   if( audio.paused){
        audio.play();
        playicon.classList.remove("bi", "bi-play-circle-fill");
        playicon.classList.add("bi", "bi-pause-circle-fill");
        img.classList.add("rotate");
   }
   else{
    audio.pause();  
    playicon.classList.remove("bi", "bi-pause-circle-fill");
    playicon.classList.add("bi", "bi-play-circle-fill");
    img.classList.remove("rotate");
   }
});
volume_up.addEventListener("click",function(){
    if(audio.volume<1){
        audio.volume+=0.5;
    }
    if(audio.volume>=1){
        audio.volume=1;
    }
});
volume_down.addEventListener("click",function(){
    if(audio.volume>0){
        audio.volume-=0.5;
    }
    if(audio.volume<=0){
        audio.volume=0;
    }
});