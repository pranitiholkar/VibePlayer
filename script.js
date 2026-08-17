// =============================================
// VIBEPLAYER 3.0
// COMPLETE MUSIC PLAYER
// =============================================


// =============================================
// ELEMENTS
// =============================================

const audioPlayer = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const favoriteBtn = document.getElementById("favoriteBtn");
const featuredFavoriteBtn = document.getElementById("featuredFavoriteBtn");

const searchInput = document.getElementById("searchInput");

const playlist = document.getElementById("playlist");
const favoritesPlaylist = document.getElementById("favoritesPlaylist");

const recentSongs = document.getElementById("recentSongs");
const recentPageSongs = document.getElementById("recentPageSongs");

const homeSongs = document.getElementById("homeSongs");

const myPlaylist = document.getElementById("myPlaylist");

const favoriteCount = document.getElementById("favoriteCount");
const songCount = document.getElementById("songCount");
const myPlaylistCount = document.getElementById("myPlaylistCount");

const noResults = document.getElementById("noResults");
const noFavorites = document.getElementById("noFavorites");
const noRecent = document.getElementById("noRecent");
const emptyPlaylist = document.getElementById("emptyPlaylist");

const muteBtn = document.getElementById("muteBtn");
const themeBtn = document.getElementById("themeBtn");

const featuredPlayBtn = document.getElementById("featuredPlayBtn");

const featuredAlbum = document.getElementById("featuredAlbum");
const bottomAlbum = document.getElementById("bottomAlbum");

const settingsBtn = document.getElementById("settingsBtn");
const clearDataBtn = document.getElementById("clearDataBtn");
const createPlaylistBtn = document.getElementById("createPlaylistBtn");

const homeRecentBtn = document.getElementById("homeRecentBtn");
const homeAllSongsBtn = document.getElementById("homeAllSongsBtn");


// =============================================
// SONG DATA
// =============================================

const songs = [

    {
        title: "Rain-sleep music",
        artist: "andrigg",
        file: "songs/song1.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Let the beat control your mind",
        artist: "Djdoblina",
        file: "songs/song2.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Peaceful mind",
        artist: "Damgaz",
        file: "songs/song3.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Beautiful mind",
        artist: "Alban Gogh",
        file: "songs/song4.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Achyutam Keshavam",
        artist: "Alka Yagnik",
        file: "songs/song5.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Radha-Krishna music",
        artist: "Harsh Singh",
        file: "songs/song6.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Still wishing you well",
        artist: "BannyBoy",
        file: "songs/song7.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "I'll be the one",
        artist: "faxxyofficial",
        file: "songs/song8.mp3",
        cover: "images/album1.jpg"
    },

    {
        title: "Khwab ka musafir",
        artist: "Sunidhi Chauhan",
        file: "songs/song9.mp3",
        cover: "images/album1.jpg"
    }

];


// =============================================
// VARIABLES
// =============================================

let currentSong = 0;
let shuffle = false;
let repeat = false;
let previousVolume = 1;
let currentView = "home";


// =============================================
// LOCAL STORAGE
// =============================================

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

let recentlyPlayed =
    JSON.parse(localStorage.getItem("recentlyPlayed")) || [];

let myPlaylistData =
    JSON.parse(localStorage.getItem("myPlaylist")) || [];


// =============================================
// SAVE DATA
// =============================================

function saveData() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    localStorage.setItem(
        "recentlyPlayed",
        JSON.stringify(recentlyPlayed)
    );

    localStorage.setItem(
        "myPlaylist",
        JSON.stringify(myPlaylistData)
    );
}


// =============================================
// FORMAT TIME
// =============================================

function formatTime(seconds) {

    if (
        isNaN(seconds) ||
        !isFinite(seconds)
    ) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const secondsRemaining =
        Math.floor(seconds % 60);

    return (
        minutes +
        ":" +
        (secondsRemaining < 10 ? "0" : "") +
        secondsRemaining
    );
}


// =============================================
// LOAD SONG
// =============================================

function loadSong(index) {

    if (!songs[index] || !audioPlayer) {
        return;
    }

    const song = songs[index];

    currentSong = index;

    // Update song titles
    document
        .querySelectorAll(".song-title")
        .forEach(function (element) {

            element.textContent = song.title;

        });


    // Update artists
    document
        .querySelectorAll(".artist")
        .forEach(function (element) {

            element.textContent = song.artist;

        });


    // Update audio
    audioPlayer.src = song.file;
    audioPlayer.load();


    // Update album covers
    if (featuredAlbum) {
        featuredAlbum.src = song.cover;
    }

    if (bottomAlbum) {
        bottomAlbum.src = song.cover;
    }


    // Reset progress
    if (progressBar) {
        progressBar.value = 0;
    }

    if (currentTime) {
        currentTime.textContent = "0:00";
    }

    if (duration) {
        duration.textContent = "0:00";
    }


    updateFavoriteButton();
    updateFeaturedInfo();

    displayPlaylist();
    displayFavorites();
    displayMyPlaylist();
}


// =============================================
// FEATURED INFORMATION
// =============================================

function updateFeaturedInfo() {

    const song = songs[currentSong];

    if (!song) {
        return;
    }

    const title =
        document.querySelector(".featured-info h2");

    const artist =
        document.querySelector(".featured-info .artist");


    if (title) {
        title.textContent = song.title;
    }

    if (artist) {
        artist.textContent = song.artist;
    }
}


// =============================================
// PLAY SONG
// =============================================

function playSong() {

    if (!audioPlayer) {
        return;
    }

    audioPlayer.play()
        .catch(function (error) {

            console.log(
                "Audio could not play:",
                error
            );

        });
}


// =============================================
// PAUSE SONG
// =============================================

function pauseSong() {

    if (!audioPlayer) {
        return;
    }

    audioPlayer.pause();
}


// =============================================
// PLAY BUTTON
// =============================================

if (playBtn) {

    playBtn.addEventListener(
        "click",
        function () {

            if (audioPlayer.paused) {
                playSong();
            } else {
                pauseSong();
            }

        }
    );

}


// =============================================
// FEATURED PLAY BUTTON
// =============================================

if (featuredPlayBtn) {

    featuredPlayBtn.addEventListener(
        "click",
        function () {

            if (audioPlayer.paused) {
                playSong();
            } else {
                pauseSong();
            }

        }
    );

}


// =============================================
// NEXT SONG
// =============================================

function nextSong() {

    if (songs.length === 0) {
        return;
    }


    if (shuffle) {

        let randomIndex;

        do {

            randomIndex =
                Math.floor(
                    Math.random() * songs.length
                );

        } while (
            randomIndex === currentSong &&
            songs.length > 1
        );

        currentSong = randomIndex;

    } else {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

    }


    loadSong(currentSong);
    playSong();
}


if (nextBtn) {

    nextBtn.addEventListener(
        "click",
        nextSong
    );

}


// =============================================
// PREVIOUS SONG
// =============================================

function previousSong() {

    if (songs.length === 0) {
        return;
    }


    currentSong--;


    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }


    loadSong(currentSong);
    playSong();
}


if (previousBtn) {

    previousBtn.addEventListener(
        "click",
        previousSong
    );

}


// =============================================
// CREATE SONG ITEM
// =============================================

function createSongItem(song, index, number) {

    const item =
        document.createElement("div");

    item.classList.add("playlist-item");


    if (index === currentSong) {
        item.classList.add("active");
    }


    const isFavorite =
        favorites.includes(song.title);

    const isInPlaylist =
        myPlaylistData.includes(song.title);


    item.innerHTML = `

        <span class="playlist-number">
            ${number}
        </span>

        <div class="playlist-info">

            <span class="playlist-title">
                ${song.title}
            </span>

            <span class="playlist-artist">
                ${song.artist}
            </span>

        </div>

        <button
            class="list-favorite"
            title="Favorite"
        >
            ${isFavorite ? "♥" : "♡"}
        </button>

        <button
            class="list-playlist"
            title="Add to Playlist"
        >
            ${isInPlaylist ? "✓" : "+"}
        </button>

    `;


    // Play song when item clicked
    item.addEventListener(
        "click",
        function (event) {

            if (
                event.target.classList.contains(
                    "list-favorite"
                ) ||
                event.target.classList.contains(
                    "list-playlist"
                )
            ) {
                return;
            }


            currentSong = index;

            loadSong(currentSong);
            playSong();

        }
    );


    // Favorite button
    const favButton =
        item.querySelector(".list-favorite");


    if (favButton) {

        favButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                toggleFavoriteForSong(
                    song.title
                );

            }
        );

    }


    // Playlist button
    const playlistButton =
        item.querySelector(".list-playlist");


    if (playlistButton) {

        playlistButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                togglePlaylistSong(
                    song.title
                );

            }
        );

    }


    return item;
}


// =============================================
// DISPLAY ALL SONGS
// =============================================

function displayPlaylist(filteredSongs = songs) {

    if (!playlist) {
        return;
    }


    playlist.innerHTML = "";


    if (filteredSongs.length === 0) {

        if (noResults) {
            noResults.classList.add("show");
        }

        if (songCount) {
            songCount.textContent = "0 Songs";
        }

        return;
    }


    if (noResults) {
        noResults.classList.remove("show");
    }


    if (songCount) {

        songCount.textContent =
            filteredSongs.length +
            (
                filteredSongs.length === 1
                    ? " Song"
                    : " Songs"
            );

    }


    filteredSongs.forEach(
        function (song, index) {

            const originalIndex =
                songs.indexOf(song);


            playlist.appendChild(
                createSongItem(
                    song,
                    originalIndex,
                    index + 1
                )
            );

        }
    );
}


// =============================================
// DISPLAY HOME SONGS
// =============================================

function displayHomeSongs() {

    if (!homeSongs) {
        return;
    }


    homeSongs.innerHTML = "";


    songs.forEach(
        function (song, index) {

            const card =
                document.createElement("div");

            card.classList.add("song-card");


            card.innerHTML = `

                <img
                    src="${song.cover}"
                    alt="${song.title}"
                >

                <h3>
                    ${song.title}
                </h3>

                <p>
                    ${song.artist}
                </p>

            `;


            card.addEventListener(
                "click",
                function () {

                    currentSong = index;

                    loadSong(currentSong);
                    playSong();

                }
            );


            homeSongs.appendChild(card);

        }
    );
}


// =============================================
// FAVORITES
// =============================================

function toggleFavoriteForSong(title) {

    if (favorites.includes(title)) {

        favorites =
            favorites.filter(
                function (item) {

                    return item !== title;

                }
            );

    } else {

        favorites.push(title);

    }


    saveData();

    updateFavoriteButton();
    displayFavorites();
    displayPlaylist();
    updateFavoriteCount();
}


// =============================================
// TOGGLE CURRENT FAVORITE
// =============================================

function toggleFavorite() {

    const song = songs[currentSong];

    if (song) {

        toggleFavoriteForSong(
            song.title
        );

    }
}


if (favoriteBtn) {

    favoriteBtn.addEventListener(
        "click",
        toggleFavorite
    );

}


if (featuredFavoriteBtn) {

    featuredFavoriteBtn.addEventListener(
        "click",
        toggleFavorite
    );

}


// =============================================
// UPDATE FAVORITE BUTTON
// =============================================

function updateFavoriteButton() {

    const song = songs[currentSong];

    if (!song) {
        return;
    }


    const isFavorite =
        favorites.includes(song.title);


    if (favoriteBtn) {

        favoriteBtn.textContent =
            isFavorite ? "♥" : "♡";

    }


    if (featuredFavoriteBtn) {

        featuredFavoriteBtn.textContent =
            isFavorite ? "♥" : "♡";

    }
}


// =============================================
// FAVORITE COUNT
// =============================================

function updateFavoriteCount() {

    if (favoriteCount) {

        favoriteCount.textContent =
            favorites.length;

    }
}


// =============================================
// DISPLAY FAVORITES
// =============================================

function displayFavorites() {

    if (!favoritesPlaylist) {
        return;
    }


    favoritesPlaylist.innerHTML = "";


    const favoriteSongs =
        songs.filter(
            function (song) {

                return favorites.includes(
                    song.title
                );

            }
        );


    if (favoriteSongs.length === 0) {

        if (noFavorites) {
            noFavorites.classList.add("show");
        }

        updateFavoriteCount();

        return;
    }


    if (noFavorites) {
        noFavorites.classList.remove("show");
    }


    favoriteSongs.forEach(
        function (song) {

            const originalIndex =
                songs.indexOf(song);


            const item =
                createSongItem(
                    song,
                    originalIndex,
                    "❤️"
                );


            favoritesPlaylist.appendChild(item);

        }
    );


    updateFavoriteCount();
}


// =============================================
// RECENTLY PLAYED
// =============================================

function addToRecentlyPlayed() {

    const song = songs[currentSong];

    if (!song) {
        return;
    }


    recentlyPlayed =
        recentlyPlayed.filter(
            function (title) {

                return title !== song.title;

            }
        );


    recentlyPlayed.unshift(
        song.title
    );


    recentlyPlayed =
        recentlyPlayed.slice(0, 6);


    saveData();

    displayRecentlyPlayed();
}


// =============================================
// CREATE RECENT CARD
// =============================================

function createRecentCard(song) {

    const index =
        songs.indexOf(song);


    const card =
        document.createElement("div");


    card.classList.add("song-card");


    card.innerHTML = `

        <img
            src="${song.cover}"
            alt="${song.title}"
        >

        <h3>
            ${song.title}
        </h3>

        <p>
            ${song.artist}
        </p>

    `;


    card.addEventListener(
        "click",
        function () {

            currentSong = index;

            loadSong(currentSong);
            playSong();

        }
    );


    return card;
}


// =============================================
// DISPLAY RECENTLY PLAYED
// =============================================

function displayRecentlyPlayed() {

    const recentSongObjects =
        recentlyPlayed
            .map(
                function (title) {

                    return songs.find(
                        function (song) {

                            return song.title === title;

                        }
                    );

                }
            )
            .filter(Boolean);


    // Home recent songs
    if (recentSongs) {

        recentSongs.innerHTML = "";


        recentSongObjects.forEach(
            function (song) {

                recentSongs.appendChild(
                    createRecentCard(song)
                );

            }
        );

    }


    // Recent page
    if (recentPageSongs) {

        recentPageSongs.innerHTML = "";


        if (recentSongObjects.length === 0) {

            if (noRecent) {
                noRecent.classList.add("show");
            }

        } else {

            if (noRecent) {
                noRecent.classList.remove("show");
            }


            recentSongObjects.forEach(
                function (song) {

                    recentPageSongs.appendChild(
                        createRecentCard(song)
                    );

                }
            );

        }

    }
}


// =============================================
// MY PLAYLIST
// =============================================

function togglePlaylistSong(title) {

    if (myPlaylistData.includes(title)) {

        myPlaylistData =
            myPlaylistData.filter(
                function (item) {

                    return item !== title;

                }
            );

    } else {

        myPlaylistData.push(title);

    }


    saveData();

    displayPlaylist();
    displayMyPlaylist();
}


// =============================================
// DISPLAY MY PLAYLIST
// =============================================

function displayMyPlaylist() {

    if (!myPlaylist) {
        return;
    }


    myPlaylist.innerHTML = "";


    const playlistSongs =
        songs.filter(
            function (song) {

                return myPlaylistData.includes(
                    song.title
                );

            }
        );


    // Count
    if (myPlaylistCount) {

        myPlaylistCount.textContent =
            playlistSongs.length +
            (
                playlistSongs.length === 1
                    ? " Song"
                    : " Songs"
            );

    }


    // Empty playlist
    if (playlistSongs.length === 0) {

        if (emptyPlaylist) {
            emptyPlaylist.classList.add("show");
        }

        return;
    }


    if (emptyPlaylist) {
        emptyPlaylist.classList.remove("show");
    }


    playlistSongs.forEach(
        function (song) {

            const originalIndex =
                songs.indexOf(song);


            const item =
                document.createElement("div");


            item.classList.add(
                "playlist-item"
            );


            item.innerHTML = `

                <span class="playlist-number">
                    📂
                </span>

                <div class="playlist-info">

                    <span class="playlist-title">
                        ${song.title}
                    </span>

                    <span class="playlist-artist">
                        ${song.artist}
                    </span>

                </div>

                <button
                    class="remove-playlist"
                    title="Remove"
                >
                    ✕
                </button>

            `;


            // Play playlist song
            item.addEventListener(
                "click",
                function (event) {

                    if (
                        event.target.classList.contains(
                            "remove-playlist"
                        )
                    ) {
                        return;
                    }


                    currentSong =
                        originalIndex;

                    loadSong(currentSong);
                    playSong();

                }
            );


            // Remove button
            const removeButton =
                item.querySelector(
                    ".remove-playlist"
                );


            if (removeButton) {

                removeButton.addEventListener(
                    "click",
                    function (event) {

                        event.stopPropagation();

                        togglePlaylistSong(
                            song.title
                        );

                    }
                );

            }


            myPlaylist.appendChild(item);

        }
    );
}


// =============================================
// SEARCH
// =============================================

function performSearch() {

    if (!searchInput) {
        return;
    }


    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    // Empty search
    if (!searchText) {

        showAllSongs();

        return;
    }


    const matchingSongs =
        songs.filter(
            function (song) {

                return (
                    song.title
                        .toLowerCase()
                        .includes(searchText)

                    ||

                    song.artist
                        .toLowerCase()
                        .includes(searchText)
                );

            }
        );


    // Open All Songs section
    hidePages();


    const allSongsSection =
        document.getElementById(
            "allSongsSection"
        );


    if (allSongsSection) {
        allSongsSection.style.display = "block";
    }


    updateNav("all");

    currentView = "all";

    displayPlaylist(matchingSongs);
}


if (searchInput) {

    searchInput.addEventListener(
        "input",
        performSearch
    );

}


// =============================================
// PAGE SECTIONS
// =============================================

const pageSections =
    document.querySelectorAll(
        ".page-section"
    );


function hidePages() {

    pageSections.forEach(
        function (section) {

            section.style.display = "none";

        }
    );
}


// =============================================
// NAVIGATION
// =============================================

function updateNav(page) {

    document
        .querySelectorAll(".nav-item")
        .forEach(
            function (item) {

                item.classList.remove(
                    "active"
                );


                if (
                    item.dataset.page === page
                ) {

                    item.classList.add(
                        "active"
                    );

                }

            }
        );
}


// =============================================
// HOME
// =============================================

function showHome() {

    currentView = "home";

    hidePages();


    const section =
        document.getElementById(
            "homeSection"
        );


    if (section) {
        section.style.display = "block";
    }


    updateNav("home");

    displayRecentlyPlayed();
    displayHomeSongs();
}


// =============================================
// ALL SONGS
// =============================================

function showAllSongs() {

    currentView = "all";

    hidePages();


    const section =
        document.getElementById(
            "allSongsSection"
        );


    if (section) {
        section.style.display = "block";
    }


    updateNav("all");

    displayPlaylist();
}


// =============================================
// FAVORITES
// =============================================

function showFavorites() {

    currentView = "favorites";

    hidePages();


    const section =
        document.getElementById(
            "favoritesSection"
        );


    if (section) {
        section.style.display = "block";
    }


    updateNav("favorites");

    displayFavorites();
}


// =============================================
// RECENT
// =============================================

function showRecentlyPlayed() {

    currentView = "recent";

    hidePages();


    const section =
        document.getElementById(
            "recentSection"
        );


    if (section) {
        section.style.display = "block";
    }


    updateNav("recent");

    displayRecentlyPlayed();
}


// =============================================
// MY PLAYLIST
// =============================================

function showMyPlaylist() {

    currentView = "playlist";

    hidePages();


    const section =
        document.getElementById(
            "myPlaylistSection"
        );


    if (section) {
        section.style.display = "block";
    }


    updateNav("playlist");

    displayMyPlaylist();
}


// =============================================
// SETTINGS
// =============================================

function showSettings() {

    currentView = "settings";

    hidePages();


    const section =
        document.getElementById(
            "settingsSection"
        );


    if (section) {
        section.style.display = "block";
    }


    updateNav("");
}


// =============================================
// SIDEBAR NAVIGATION
// =============================================

document
    .querySelectorAll(".nav-item[data-page]")
    .forEach(
        function (item) {

            item.addEventListener(
                "click",
                function () {

                    const page =
                        item.dataset.page;


                    if (searchInput) {
                        searchInput.value = "";
                    }


                    if (page === "home") {

                        showHome();

                    }

                    else if (page === "all") {

                        showAllSongs();

                    }

                    else if (page === "favorites") {

                        showFavorites();

                    }

                    else if (page === "recent") {

                        showRecentlyPlayed();

                    }

                    else if (page === "playlist") {

                        showMyPlaylist();

                    }

                }
            );

        }
    );


// =============================================
// SETTINGS BUTTON
// =============================================

if (settingsBtn) {

    settingsBtn.addEventListener(
        "click",
        showSettings
    );

}


// =============================================
// HOME RECENT BUTTON
// =============================================

if (homeRecentBtn) {

    homeRecentBtn.addEventListener(
        "click",
        showRecentlyPlayed
    );

}


// =============================================
// HOME ALL SONGS BUTTON
// =============================================

if (homeAllSongsBtn) {

    homeAllSongsBtn.addEventListener(
        "click",
        showAllSongs
    );

}


// =============================================
// CREATE PLAYLIST BUTTON
// =============================================

if (createPlaylistBtn) {

    createPlaylistBtn.addEventListener(
        "click",
        function () {

            showMyPlaylist();


            alert(
                "Go to All Songs and click + to add songs to your playlist."
            );

        }
    );

}


// =============================================
// SHUFFLE
// =============================================

if (shuffleBtn) {

    shuffleBtn.addEventListener(
        "click",
        function () {

            shuffle = !shuffle;


            shuffleBtn.classList.toggle(
                "active-control",
                shuffle
            );

        }
    );

}


// =============================================
// REPEAT
// =============================================

if (repeatBtn) {

    repeatBtn.addEventListener(
        "click",
        function () {

            repeat = !repeat;


            repeatBtn.classList.toggle(
                "active-control",
                repeat
            );

        }
    );

}


// =============================================
// AUDIO ENDED
// =============================================

if (audioPlayer) {

    audioPlayer.addEventListener(
        "ended",
        function () {

            if (repeat) {

                audioPlayer.currentTime = 0;

                playSong();

            } else {

                nextSong();

            }

        }
    );

}


// =============================================
// AUDIO PLAY
// =============================================

if (audioPlayer) {

    audioPlayer.addEventListener(
        "play",
        function () {

            if (playBtn) {
                playBtn.textContent = "⏸";
            }


            if (featuredPlayBtn) {

                featuredPlayBtn.textContent =
                    "⏸ Playing";

            }


            addToRecentlyPlayed();

        }
    );

}


// =============================================
// AUDIO PAUSE
// =============================================

if (audioPlayer) {

    audioPlayer.addEventListener(
        "pause",
        function () {

            if (playBtn) {
                playBtn.textContent = "▶";
            }


            if (featuredPlayBtn) {

                featuredPlayBtn.textContent =
                    "▶ Play Now";

            }

        }
    );

}


// =============================================
// PROGRESS
// =============================================

if (audioPlayer) {

    audioPlayer.addEventListener(
        "timeupdate",
        function () {

            if (
                audioPlayer.duration &&
                progressBar
            ) {

                progressBar.value =
                    (
                        audioPlayer.currentTime /
                        audioPlayer.duration
                    ) * 100;


                if (currentTime) {

                    currentTime.textContent =
                        formatTime(
                            audioPlayer.currentTime
                        );

                }

            }

        }
    );

}


// =============================================
// DURATION
// =============================================

if (audioPlayer) {

    audioPlayer.addEventListener(
        "loadedmetadata",
        function () {

            if (duration) {

                duration.textContent =
                    formatTime(
                        audioPlayer.duration
                    );

            }

        }
    );

}


// =============================================
// SEEK / PROGRESS BAR
// =============================================

if (progressBar) {

    progressBar.addEventListener(
        "input",
        function () {

            if (
                audioPlayer &&
                audioPlayer.duration
            ) {

                audioPlayer.currentTime =
                    (
                        progressBar.value / 100
                    ) *
                    audioPlayer.duration;

            }

        }
    );

}


// =============================================
// VOLUME
// =============================================

if (volumeBar && audioPlayer) {

    volumeBar.addEventListener(
        "input",
        function () {

            audioPlayer.volume =
                Number(volumeBar.value);


            if (
                muteBtn &&
                audioPlayer.volume === 0
            ) {

                muteBtn.textContent = "🔇";

            }

            else if (muteBtn) {

                muteBtn.textContent = "🔊";

            }

        }
    );

}


// =============================================
// MUTE
// =============================================

if (muteBtn && audioPlayer && volumeBar) {

    muteBtn.addEventListener(
        "click",
        function () {

            if (audioPlayer.volume > 0) {

                previousVolume =
                    audioPlayer.volume;

                audioPlayer.volume = 0;

                volumeBar.value = 0;

                muteBtn.textContent = "🔇";

            }

            else {

                audioPlayer.volume =
                    previousVolume;

                volumeBar.value =
                    previousVolume;

                muteBtn.textContent = "🔊";

            }

        }
    );

}


// =============================================
// THEME
// =============================================

if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "light-mode"
            );


            const light =
                document.body.classList.contains(
                    "light-mode"
                );


            themeBtn.textContent =
                light ? "☀️" : "🌙";


            localStorage.setItem(
                "theme",
                light ? "light" : "dark"
            );

        }
    );

}


// =============================================
// CLEAR DATA
// =============================================

if (clearDataBtn) {

    clearDataBtn.addEventListener(
        "click",
        function () {

            const confirmed =
                confirm(
                    "Are you sure you want to clear favorites, recent history and playlist?"
                );


            if (!confirmed) {
                return;
            }


            favorites = [];
            recentlyPlayed = [];
            myPlaylistData = [];


            saveData();


            displayFavorites();
            displayRecentlyPlayed();
            displayMyPlaylist();
            displayPlaylist();

            updateFavoriteButton();
            updateFavoriteCount();


            alert(
                "Your music data has been cleared."
            );

        }
    );

}


// =============================================
// KEYBOARD CONTROLS
// =============================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA"
        ) {
            return;
        }


        // Space = Play/Pause
        if (event.code === "Space") {

            event.preventDefault();


            if (audioPlayer.paused) {
                playSong();
            } else {
                pauseSong();
            }

        }


        // Right Arrow = Next
        if (event.code === "ArrowRight") {

            nextSong();

        }


        // Left Arrow = Previous
        if (event.code === "ArrowLeft") {

            previousSong();

        }

    }
);


// =============================================
// INITIALIZATION
// =============================================

function initialize() {

    // Theme
    const savedTheme =
        localStorage.getItem("theme");


    if (savedTheme === "light") {

        document.body.classList.add(
            "light-mode"
        );


        if (themeBtn) {

            themeBtn.textContent =
                "☀️";

        }

    }


    // Volume
    if (volumeBar && audioPlayer) {

        audioPlayer.volume =
            Number(volumeBar.value);

    }


    // Load first song
    loadSong(0);


    // Display content
    displayHomeSongs();
    displayPlaylist();
    displayFavorites();
    displayRecentlyPlayed();
    displayMyPlaylist();

    updateFavoriteCount();


    // Show Home
    showHome();
}


// =============================================
// START VIBEPLAYER
// =============================================

initialize();