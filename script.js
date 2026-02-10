document.addEventListener("DOMContentLoaded", function () {
    let minutes = 25;
    let seconds = 0;
    let timer;
    let isRunning = false;
    let isBreak = false;
    let studyTime = 25;
    let breakTime = 5;
 
 
    const timeDisplay = document.getElementById("time");
    const startBtn = document.getElementById("start");
    const resetBtn = document.getElementById("reset");
    const skipBtn = document.getElementById("skip");
    const sessionLabel = document.getElementById("session-label");
    const endSound = document.getElementById("end-sound");
    const testSoundButton = document.getElementById("test-sound");
 
 
    const studyTimeInput = document.getElementById("study-time");
    const breakTimeInput = document.getElementById("break-time");
    const updateTimerBtn = document.getElementById("update-timer");
 

    const youtubeInput = document.getElementById("youtube-url");
    const setMusicButton = document.getElementById("set-music");
    const youtubePlayer = document.getElementById("youtube-player");
 

    function updateTimeDisplay() {
        timeDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
 

    function startTimer() {
        timer = setInterval(function () {
            if (seconds === 0) {
                if (minutes === 0) {
                    clearInterval(timer);
                    endSound.play();
                    switchSession();
                } else {
                    minutes--;
                    seconds = 59;
                }
            } else {
                seconds--;
            }
 
 
            updateTimeDisplay();
        }, 1000);
    }
 
    function switchSession() {
        if (isBreak) {
            minutes = studyTime;
            sessionLabel.textContent = "Study Time";
            isBreak = false;
        } else {
            minutes = breakTime;
            sessionLabel.textContent = "Break Time";
            isBreak = true;
        }
        seconds = 0;
        updateTimeDisplay();
    }
 

    startBtn.addEventListener("click", function () {
        if (!isRunning) {
            startTimer();
            isRunning = true;
            startBtn.textContent = "Pause";
        } else {
            clearInterval(timer);
            isRunning = false;
            startBtn.textContent = "Start";
        }
    });
 

    resetBtn.addEventListener("click", function () {
        clearInterval(timer);
        isRunning = false;
        minutes = studyTime;
        seconds = 0;
        sessionLabel.textContent = "Study Time";
        updateTimeDisplay();
        startBtn.textContent = "Start";
    });
 
    skipBtn.addEventListener("click", function () {
        clearInterval(timer);
        isRunning = false;
        switchSession();
        startTimer();
        isRunning = true;
        startBtn.textContent = "Pause";
    });
 
 
 

    updateTimerBtn.addEventListener("click", function () {
        studyTime = parseInt(studyTimeInput.value);
        breakTime = parseInt(breakTimeInput.value);
 

        if (isRunning) {
            clearInterval(timer);
            isRunning = false;
            startBtn.textContent = "Start";
        }
 

        if (isBreak) {
            minutes = breakTime;
            sessionLabel.textContent = "Break Time";
        } else {
            minutes = studyTime;
            sessionLabel.textContent = "Study Time";
        }
 
 
        seconds = 0;
        updateTimeDisplay();
    });
 
 
    testSoundButton.addEventListener("click", () => {
        endSound.play();
    });
 
 
    setMusicButton.addEventListener("click", function () {
        const youtubeUrl = youtubeInput.value.trim();
 
 
        if (youtubeUrl) {

            const videoId = getYouTubeVideoId(youtubeUrl);
 
 
            if (videoId) {

                youtubePlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
            } else {
                alert("Invalid YouTube URL");
            }
        }
    });
 
 
    function getYouTubeVideoId(url) {
        const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
        const match = url.match(regex);
        return match ? match[1] : null;
    }
 
 
    let videoWidth = 560; 
    let videoHeight = 315; 
 
 

    function resizeVideo() {
        const youtubePlayer = document.getElementById('youtube-player');
        youtubePlayer.width = videoWidth;
        youtubePlayer.height = videoHeight;
    }
 

    document.getElementById('youtube-url').addEventListener('input', function(event) {
        const url = event.target.value;
        const iframe = document.getElementById('youtube-player');
        if (url) {
            const videoId = getYouTubeID(url);
            iframe.src = `https://www.youtube.com/embed/${videoId}`;
            resizeVideo(); 
        } else {
            iframe.src = ''; 
        }
    });
 
 
    function getYouTubeID(url) {
        const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
        const match = url.match(regex);
        return match ? match[1] : null;
    }
 
 
    document.getElementById('zoom-in').addEventListener('click', function() {
        videoWidth += 10;  
        videoHeight += 6;  
        resizeVideo();
    });
 
 
    document.getElementById('zoom-out').addEventListener('click', function() {
        if (videoWidth > 100) {
            videoWidth -= 10;  
            videoHeight -= 6;  
            resizeVideo();
        }
    });
 
 
    updateTimeDisplay(); 
 });
 
 
 let currentPage = 1;
 let totalPages = 0;
 let pdfDoc = null;
 
 
 document.getElementById('pdf-upload').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
        const reader = new FileReader();
        reader.onload = function() {
            const loadingTask = pdfjsLib.getDocument(reader.result);
            loadingTask.promise.then(function(pdf) {
                pdfDoc = pdf;
                totalPages = pdf.numPages;
                renderPage(currentPage);
            });
        };
        reader.readAsArrayBuffer(file);
    } else {
        alert("Please upload a valid PDF file.");
    }
 });
 
 
 let zoomLevel = 1.5;
 
 function renderPage(pageNum) {
    if (pdfDoc === null || pageNum < 1 || pageNum > totalPages) return;
 
 
    pdfDoc.getPage(pageNum).then(function(page) {
        const canvas = document.getElementById('pdf-canvas');
        const context = canvas.getContext('2d');
        const viewport = page.getViewport({ scale: zoomLevel });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
 
 
        page.render({ canvasContext: context, viewport: viewport });
        document.getElementById('page-input').value = pageNum;
    });
 }
 
 document.getElementById('zoom-in-pdf').addEventListener('click', function() {
    zoomLevel += 0.1;
    renderPage(currentPage);
 });
 
 
 document.getElementById('zoom-out-pdf').addEventListener('click', function() {
    if (zoomLevel > 0.5) {
        zoomLevel -= 0.1;
        renderPage(currentPage);
    }
 });
 
 document.getElementById('next-page').addEventListener('click', function() {
    if (currentPage < totalPages) {
        currentPage++;
        renderPage(currentPage);
    }
 });
 
 document.getElementById('prev-page').addEventListener('click', function() {
    if (currentPage > 1) {
        currentPage--;
        renderPage(currentPage);
    }
 });
 
 
 document.getElementById('page-input').addEventListener('change', function(event) {
    const pageNum = parseInt(event.target.value, 10);
    if (pageNum >= 1 && pageNum <= totalPages) {
        currentPage = pageNum;
        renderPage(currentPage);
    }
 });
 
 
 document.getElementById('add-task').addEventListener('click', function() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();
 
 
    if (taskText) {
        const taskList = document.getElementById('task-list');
 
 
        const li = document.createElement('li');
        li.textContent = taskText;
 
 
        const markCompleteButton = document.createElement('button');
        markCompleteButton.textContent = '✔';
        markCompleteButton.addEventListener('click', function() {
            li.style.textDecoration = 'line-through';
        });
 
 
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '❌';
        deleteButton.addEventListener('click', function() {
            taskList.removeChild(li);
        });
 
 
        li.appendChild(markCompleteButton);
        li.appendChild(deleteButton);
 
 
        taskList.appendChild(li);
        taskInput.value = '';
    }
 });
 
 
 const quotes = [
    "Believe in yourself and all that you are.",
    "Success is the sum of small efforts, repeated day in and day out.",
    "You are capable of more than you know.",
    "Don’t stop when you’re tired. Stop when you’re done.",
    "Hardships often prepare ordinary people for an extraordinary destiny."
 ];
 
 
 function updateMotivationalQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('motivational-quote').textContent = randomQuote;
 }
 
 setInterval(updateMotivationalQuote, 10000);
 updateMotivationalQuote();
 
 
 document.getElementById('background-upload').addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function() {
            document.body.style.backgroundImage = `url(${reader.result})`;
            document.body.style.backgroundSize = 'cover';
            document.body.style.backgroundPosition = 'center';
        };
        reader.readAsDataURL(file);
    }
 });
 