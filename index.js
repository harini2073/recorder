let video = document.querySelector('video');
let recordBtnCont = document.querySelector('.record-btn-cont');
let recordBtn = document.querySelector('.record-btn');
let captureBtnCont = document.querySelector('.capture-btn-cont');
let captureBtn = document.querySelector('.capture-btn');
let transaprentColor = "transparent";

let recordflag = false;


let recorder ;
let chunks=[];
let constraints = { audio: true, video: true };
navigator.mediaDevices.getUserMedia(constraints)
.then((stream)=>{
    video.srcObject = stream;
    video.play();
    recorder = new MediaRecorder(stream);
    recorder.addEventListener("start", (e) => {
        chunks=[];
    });
    recorder.addEventListener("dataavailable", (e) => {
        chunks.push(e.data);
    });
    recorder.addEventListener("stop", (e) => {
        let blob = new Blob(chunks, { type: "video/mp4" });
        let videoURL = URL.createObjectURL(blob);
        let a = document.createElement("a");
        a.href=videoURL; 
        a.download="stream.mp4";
        a.click();

    });
recordBtnCont.addEventListener("click", () => {
    if (!recordflag) {
        recorder.start();
        recordBtn.classList.add("scale-record");
        recordflag = true;
        startTimer();
    } else {
        recorder.stop();
        recordBtn.classList.remove("scale-record");
        recordflag = false;
        stopTimer();
    }
});

});
let timerId;
let counter = 0; 
let timer = document.querySelector(".timer");

function startTimer(){
    timer.style.display = "block";

    function displayTimer(){
        let totalSeconds = counter;
        let hours = Number.parseInt(totalSeconds / 3600);
        totalSeconds = totalSeconds % 3600;
        let minutes = Number.parseInt(totalSeconds / 60);
        totalSeconds = totalSeconds % 60;
        let seconds = totalSeconds;   

        hours = (hours < 10) ? `0${hours}` : hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;

        timer.innerText = `${hours}:${minutes}:${seconds}`;
        counter++;
    }

    timerId = setInterval(displayTimer, 1000);
}
function stopTimer(){
    clearInterval(timerId);
    counter = 0;
    timer.innerText = "00:00:00";
    timer.style.display = "none";
}

captureBtnCont.addEventListener("click", (e) => {
    captureBtn.classList.add("scale-capture");
    let canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    let imageUrl = canvas.toDataURL();
    


    let tool = canvas.getContext("2d");
    tool.drawImage(video, 0, 0, canvas.width, canvas.height);
    tool.fillStyle = transaprentColor;
    tool.fillRect(0, 0, canvas.width, canvas.height);

    let a = document.createElement('a');
    a.href = imageUrl;
    a.download = "Image.jpg";
    a.click();

    setTimeout(() => {
        captureBtn.classList.remove("scale-capture");
    },500);
});

let filter=document.querySelector(".filter-layer");
let allFilters=document.querySelectorAll(".filter");

allFilters.forEach((filterElem) => {
    filterElem.addEventListener("click", (e) => {

        transaprentColor=getComputedStyle(filterElem).getPropertyValue("background-color");
        filter.style.backgroundColor=transaprentColor;
    })
})