// Đợi DOM load xong
document.addEventListener('DOMContentLoaded', () => {

    /* ===================================================================
        1. Thư viện ảnh đơn giản
    =================================================================== */
    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Lấy đường dẫn ảnh lớn từ data-full-src
            const fullSrc = this.getAttribute('data-full-src');
            
            // Cập nhật ảnh lớn
            mainImage.src = fullSrc;
            mainImage.alt = this.alt;

            // Có thể thêm hiệu ứng highlight thumbnail đang chọn nếu cần
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Mặc định, highlight ảnh đầu tiên (tùy chọn)
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }


    /* ===================================================================
        2. Scroll Effect (Thêm class .scrolled vào header)
    =================================================================== */
    const header = document.getElementById('main-header');

    window.addEventListener('scroll', () => {
        // Kiểm tra vị trí cuộn: nếu cuộn hơn 50px thì thêm class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* ===================================================================
        3. Tư duy sáng tạo: Animation khi cuộn tới (Intersection Observer)
    =================================================================== */
    const featureItems = document.querySelectorAll('.feature-item');

    // Tùy chọn cho Observer (khi nào thì gọi callback)
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // Khi 20% của phần tử nằm trong viewport
    };

    const featureObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Thêm class để kích hoạt animation (fade-in, slide-in)
                entry.target.classList.add('animate-in');
                
                // Dừng quan sát sau khi đã animation xong
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Bắt đầu quan sát từng feature item
    featureItems.forEach(item => {
        featureObserver.observe(item);
    });
    
    /* ===================================================================
        Responsive: Toggle Menu (Tablet/Mobile)
        Mặc dù yêu cầu chỉ là thay đổi giao diện, nhưng nên thêm JS để hoàn chỉnh
    =================================================================== */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

});




// Xử lý Trang About
const hobbiesList = document.getElementById('hobbies-list');
const aboutSection = document.getElementById('about-section');

if (hobbiesList && aboutSection) {
    hobbiesList.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            const description = e.target.getAttribute('data-description');
            
            // 1. Thay đổi background color của section (đổi ngẫu nhiên)
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            aboutSection.style.backgroundColor = randomColor;

            // 2. Hiển thị alert mô tả sở thích
            alert(`Sở thích: ${e.target.textContent}\nMô tả: ${description}`);
            
            // Đặt lại màu nền sau 3 giây
            setTimeout(() => {
                aboutSection.style.backgroundColor = 'transparent';
            }, 3000);
        }
    });
}


// Xử lý Trang Contact
const contactForm = document.getElementById('contact-form');
const validationMessage = document.getElementById('validation-message');

if (contactForm) {
    
    // Hàm kiểm tra email hợp lệ
    const isValidEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        validationMessage.textContent = '';

        // 1. JS Validation
        if (!isValidEmail(email)) {
            validationMessage.textContent = 'Lỗi: Địa chỉ Email không hợp lệ.';
            return;
        }
        if (message.length === 0) {
            validationMessage.textContent = 'Lỗi: Nội dung tin nhắn không được để trống.';
            return;
        }

        // 2. Lưu dữ liệu vào LocalStorage
        const submissionData = {
            name: name,
            email: email,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        // Lấy dữ liệu cũ, thêm dữ liệu mới
        const existingSubmissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        existingSubmissions.push(submissionData);
        localStorage.setItem('contactSubmissions', JSON.stringify(existingSubmissions));

        // 3. Hiển thị confirm
        if (confirm(`Xác nhận gửi thông tin:\nHọ Tên: ${name}\nEmail: ${email}\nNội dung: "${message.substring(0, 50)}..."`)) {
             alert('Cảm ơn bạn đã liên hệ! Dữ liệu đã được lưu trữ cục bộ.');
             contactForm.reset();
        }
    });
}




// Cập nhật năm hiện tại cho Footer
const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}


/* --- BÀI 03: MUSIC PLAYER LOGIC --- */

// 1. Dữ liệu Playlist (Placeholder URLs)
const musicPlaylist = [
    { title: "Bài ca số 1 - Mùa Xuân", artist: "Placeholder", url: "https://p.scdn.co/mp3-preview/a9634e9e519e486036814fa8b27c199859f5f02c?cid=2fe8b07897104b2890520261ca209440" },
    { title: "Bài ca số 2 - Tự do", artist: "Placeholder", url: "https://p.scdn.co/mp3-preview/dfa0293b4f6241a4a5893d50821ccf402c311545?cid=2fe8b07897104b2890520261ca209440" },
    { title: "Bài ca số 3 - Công nghệ", artist: "Placeholder", url: "https://p.scdn.co/mp3-preview/2b610c14c33010b91d2d3855e97262b66a5e120d?cid=2fe8b07897104b2890520261ca209440" },
];

let currentSongIndex = 0; // Con trỏ cho danh sách phát
let isPlaying = false;
let isShuffled = false;
let isRepeating = false;
let eqBars = []; // Mảng chứa các thanh cân bằng

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');
const songTitle = document.getElementById('song-title');
const songURL = document.getElementById('song-url');
const playlistEl = document.getElementById('playlist');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const equalizerEl = document.getElementById('equalizer');

// Hàm tải bài hát
function loadSong(index) {
    const song = musicPlaylist[index];
    audioPlayer.src = song.url;
    songTitle.textContent = `${song.title} - ${song.artist}`;
    songURL.textContent = `Nguồn: ${song.url.substring(0, 30)}...`;

    // Highlight bài hát hiện tại trong playlist
    document.querySelectorAll('#playlist li').forEach((li, i) => {
        li.classList.toggle('current-song', i === index);
    });
}

// Hàm phát nhạc
function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audioPlayer.play();
    requestAnimationFrame(updateEqualizer); // Bắt đầu bộ cân bằng
}

// Hàm tạm dừng
function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    audioPlayer.pause();
}

// Cập nhật thanh tiến trình (Dùng rAF để mượt)
function updateProgress() {
    if (isPlaying) {
        const { duration, currentTime } = audioPlayer;
        const progressPercent = (currentTime / duration) * 100;
        progress.style.width = `${progressPercent}%`;
        requestAnimationFrame(updateProgress);
    }
}

// Xử lý chuyển bài ngẫu nhiên
function shufflePlaylist() {
    let newIndex;
    if (musicPlaylist.length > 1) {
        do {
            newIndex = Math.floor(Math.random() * musicPlaylist.length);
        } while (newIndex === currentSongIndex); // Đảm bảo không chọn lại bài cũ
        return newIndex;
    }
    return currentSongIndex;
}

// Hàm chuyển bài tiếp theo
function nextSong() {
    currentSongIndex = isShuffled ? shufflePlaylist() : (currentSongIndex + 1) % musicPlaylist.length;
    loadSong(currentSongIndex);
    playSong();
}

// Hàm chuyển bài trước
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + musicPlaylist.length) % musicPlaylist.length;
    loadSong(currentSongIndex);
    playSong();
}

// Hàm xây dựng Playlist trong DOM
function renderPlaylist() {
    musicPlaylist.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${song.title}`;
        li.dataset.index = index;
        li.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

// Hàm khởi tạo bộ cân bằng (Equalizer)
function initEqualizer() {
    const barCount = 10;
    for (let i = 0; i < barCount; i++) {
        const bar = document.createElement('div');
        bar.classList.add('eq-bar');
        bar.style.height = '10px';
        equalizerEl.appendChild(bar);
        eqBars.push(bar);
    }
}

// Hàm cập nhật bộ cân bằng (Dùng RequestAnimationFrame)
function updateEqualizer() {
    // Logic giả lập: Tạo chiều cao ngẫu nhiên cho các thanh cân bằng
    // Dù không dùng Web Audio API, ta vẫn dùng rAF để cập nhật mượt mà
    if (isPlaying) {
        eqBars.forEach(bar => {
            // Chiều cao ngẫu nhiên từ 5px đến 50px
            bar.style.height = `${Math.floor(Math.random() * 45) + 5}px`; 
        });
        requestAnimationFrame(updateEqualizer);
    } else {
        // Đặt lại các thanh về chiều cao mặc định khi dừng
        eqBars.forEach(bar => bar.style.height = '5px');
    }
}

// Sự kiện
document.addEventListener('DOMContentLoaded', () => {
    if (audioPlayer) {
        // Khởi tạo
        renderPlaylist();
        initEqualizer();
        loadSong(currentSongIndex);

        // Nút Play/Pause
        playBtn.addEventListener('click', () => {
            isPlaying ? pauseSong() : playSong();
        });

        // Nút Next/Prev
        nextBtn.addEventListener('click', nextSong);
        prevBtn.addEventListener('click', prevSong);
        
        // Sự kiện khi bài hát kết thúc
        audioPlayer.addEventListener('ended', () => {
            if (isRepeating) {
                playSong(); // Lặp lại bài hiện tại
            } else {
                nextSong(); // Chuyển sang bài tiếp theo
            }
        });

        // Nút Xáo trộn (Shuffle)
        shuffleBtn.addEventListener('click', () => {
            isShuffled = !isShuffled;
            shuffleBtn.classList.toggle('active-control', isShuffled);
        });

        // Nút Lặp lại (Repeat)
        repeatBtn.addEventListener('click', () => {
            isRepeating = !isRepeating;
            repeatBtn.classList.toggle('active-control', isRepeating);
        });
        
        // Cập nhật tiến trình (Dùng rAF cho UI mượt mà)
        audioPlayer.addEventListener('play', () => {
            requestAnimationFrame(updateProgress);
        });
        
        // Tua bài hát (Tùy chọn: tìm kiếm)
        progressContainer.addEventListener('click', (e) => {
            const width = progressContainer.clientWidth;
            const clickX = e.offsetX;
            const duration = audioPlayer.duration;
            audioPlayer.currentTime = (clickX / width) * duration;
        });

    }
});




























// Game Đoán Số (Chạy code này chỉ khi ở trang bai02.html)
if (document.getElementById('guessInput')) {
    
    // Logic Tư duy: Generate Random
    // Công thức: Math.floor(Math.random() * (max - min + 1)) + min;
    const MIN_NUMBER = 50;
    const MAX_NUMBER = 150;
    const targetNumber = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
    
    let guessCount = 0;
    
    // Lấy các phần tử DOM
    const guessInput = document.getElementById('guessInput');
    const checkButton = document.getElementById('checkButton');
    const message = document.getElementById('message');
    const countDisplay = document.getElementById('count');
    const confettiContainer = document.getElementById('confetti-container');

    // Logic Tư duy: Xử lý Input
    const checkGuess = () => {
        // 1. Lấy giá trị và chuyển sang số nguyên
        const userGuess = parseInt(guessInput.value.trim());

        // 2. Xử lý lỗi (Input Validation)
        if (isNaN(userGuess) || userGuess < MIN_NUMBER || userGuess > MAX_NUMBER) {
            message.textContent = `Vui lòng nhập một số hợp lệ trong khoảng ${MIN_NUMBER} đến ${MAX_NUMBER}.`;
            return; // Dừng hàm nếu input không hợp lệ
        }

        // 3. Cập nhật số lần đoán
        guessCount++;
        countDisplay.textContent = guessCount;

        // 4. So sánh
        if (userGuess === targetNumber) {
            message.textContent = `🎉 CHÚC MỪNG! Bạn đã đoán đúng số ${targetNumber} sau ${guessCount} lần thử!`;
            checkButton.disabled = true; // Tắt nút sau khi thắng
            guessInput.disabled = true;
            triggerConfetti(); // Kích hoạt hiệu ứng Confetti
        } else if (userGuess < targetNumber) {
            message.textContent = 'Quá thấp! Hãy đoán một số lớn hơn.';
        } else {
            message.textContent = 'Quá cao! Hãy đoán một số nhỏ hơn.';
        }
        
        // 5. Xóa input để người dùng nhập lần đoán tiếp theo
        guessInput.value = '';
        guessInput.focus();
    };

    // Gắn sự kiện
    checkButton.addEventListener('click', checkGuess);
    // Cho phép nhấn Enter để đoán
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkGuess();
        }
    });

    // Hàm Confetti Animation đơn giản
    const COLORS = ['#ff7e5f', '#feb47b', '#86a8e7', '#91e5c3', '#ff0066', '#ffcc00'];
    const triggerConfetti = () => {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = COLORS[Math.floor(Math.random() * COLORS.length)];
            
            // Random vị trí và kích thước
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;
            
            confettiContainer.appendChild(confetti);

            // Xóa confetti sau khi animation kết thúc để tránh làm nặng DOM
            confetti.addEventListener('animationend', () => {
                confetti.remove();
            });
        }
    };
}












