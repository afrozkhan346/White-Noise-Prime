console.log("Welcome to Spotify");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('assets/audio/songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
// let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName: "Blackbird Chirping In The city", filePath: "assets/audio/songs/1.mp3", coverPath: "assets/covers/1.jpg"},
    {songName: "Calm Thunderstorm In The Jungle", filePath: "assets/audio/songs/2.mp3", coverPath: "assets/covers/2.jpg"},
    {songName: "Campfire Night Wind", filePath: "assets/audio/songs/3.mp3", coverPath: "assets/covers/3.jpg"},
    {songName: "Heavy Rainfall On Car Roof", filePath: "assets/audio/songs/4.mp3", coverPath: "assets/covers/4.jpg"},
    {songName: "Inside The Old Train", filePath: "assets/audio/songs/5.mp3", coverPath: "assets/covers/5.jpg"},
    {songName: "Night Forest With Insects", filePath: "assets/audio/songs/2.mp3", coverPath: "assets/covers/6.jpg"},
    {songName: "Rain And Thunder", filePath: "assets/audio/songs/2.mp3", coverPath: "assets/covers/7.jpg"},
    {songName: "Rainy Day In Town With Birds Singing", filePath: "assets/audio/songs/2.mp3", coverPath: "assets/covers/8.jpg"},
    {songName: "Small Waves Harbor Rocks", filePath: "assets/audio/songs/2.mp3", coverPath: "assets/covers/9.jpg"},
    {songName: "Surroundings In The Jungle", filePath: "assets/audio/songs/4.mp3", coverPath: "assets/covers/10.jpg"},
]

songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
})
 

// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        audioElement.loop = true;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
})
// Listen to Events
audioElement.addEventListener('timeupdate', ()=>{ 
    // Update Seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100); 
    myProgressBar.value = progress;
})

// myProgressBar.addEventListener('change', ()=>{
//     audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
// })

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `assets/audio/songs/${songIndex+1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        audioElement.loop = true;
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){
        songIndex = 0
    }
    else{
        songIndex += 1;
    }
    audioElement.src = `assets/audio/songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    audioElement.loop = true;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `assets/audio/songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    audioElement.loop = true;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})