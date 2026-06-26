const songs=[

{
title:"Song One",
artist:"Unknown Artist",
src:"music/song1.mp3",
cover:"images/cover1.jpg"
},

{
title:"Song Two",
artist:"Unknown Artist",
src:"music/song2.mp3",
cover:"images/cover2.jpg"
},

{
title:"Song Three",
artist:"Unknown Artist",
src:"music/song3.mp3",
cover:"images/cover3.jpg"
}

];

const audio=document.getElementById("audio");

const title=document.getElementById("title");

const artist=document.getElementById("artist");

const cover=document.getElementById("cover");

const playBtn=document.getElementById("play");

const prevBtn=document.getElementById("prev");

const nextBtn=document.getElementById("next");

const progress=document.getElementById("progress");

const volume=document.getElementById("volume");

const current=document.getElementById("current");

const duration=document.getElementById("duration");

let songIndex=0;

let playing=false;

function loadSong(song){

title.innerText=song.title;

artist.innerText=song.artist;

cover.src=song.cover;

audio.src=song.src;

}

loadSong(songs[songIndex]);

function playSong(){

playing=true;

audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}

function pauseSong(){

playing=false;

audio.pause();

playBtn.innerHTML='<i class="fa-solid fa-play"></i>';

}

playBtn.addEventListener("click",()=>{

playing?pauseSong():playSong();

});

nextBtn.addEventListener("click",()=>{

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songs[songIndex]);

playSong();

});

prevBtn.addEventListener("click",()=>{

songIndex--;

if(songIndex<0){

songIndex=songs.length-1;

}

loadSong(songs[songIndex]);

playSong();

});

audio.addEventListener("timeupdate",()=>{

progress.max=audio.duration;

progress.value=audio.currentTime;

current.innerText=format(audio.currentTime);

duration.innerText=format(audio.duration);

});

progress.addEventListener("input",()=>{

audio.currentTime=progress.value;

});

volume.addEventListener("input",()=>{

audio.volume=volume.value;

});

audio.addEventListener("ended",()=>{

nextBtn.click();

});

function format(time){

if(isNaN(time)) return "0:00";

let min=Math.floor(time/60);

let sec=Math.floor(time%60);

if(sec<10) sec="0"+sec;

return min+":"+sec;

}