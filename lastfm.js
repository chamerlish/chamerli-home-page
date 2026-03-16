const API_KEY = "1a0e30177e693a4f69109ec9595d0064";
const USERNAME = "Chamerli";
const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${USERNAME}&api_key=${API_KEY}&format=json`;

function fetchNowPlaying() {
  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log("API Response:", data);

      // Basic checks
      if (
        !data.recenttracks ||
        !data.recenttracks.track ||
        data.recenttracks.track.length === 0
      ) {
        console.log("No track data found.");
        document.getElementById("track-name").innerText = "No recent tracks.";
        return;
      }

      // 1) Extract the array of recent tracks
      const tracks = data.recenttracks.track;

      // 2) Look for a track flagged as now playing
      const nowPlayingTrack = tracks.find(t => 
        t["@attr"] && t["@attr"].nowplaying === "true"
      );

      // 3) If we found a currently playing track, use that;
      //    otherwise, use the first track in the array (which should be the last played).
      const trackToShow = nowPlayingTrack || tracks[0];

      // 4) Grab the usual info
      const isPlaying = nowPlayingTrack ? true : false;
      const trackName = trackToShow.name;
      const artistName = trackToShow.artist["#text"];
      const albumName = trackToShow.album["#text"] || "Unknown Album";

      // Some Last.fm tracks may not have images or might have them at a different index
      // You can pick an image or fallback to a placeholder
      const albumImages = trackToShow.image || [];
      let albumArt = albumImages[2]?.["#text"] || ""; // often size "medium"
      if (!albumArt) {
        // fallback to largest or any non-empty
        for (let i = albumImages.length - 1; i >= 0; i--) {
          if (albumImages[i]["#text"]) {
            albumArt = albumImages[i]["#text"];
            break;
          }
        }
      }
      if (!albumArt) {
        albumArt = "https://via.placeholder.com/150";
      }

      // 5) Update the UI accordingly
      const albumArtElement = document.getElementById("album-art");
      if (isPlaying) {
        // Currently playing
        document.getElementById("track-name").innerText = `▶ ${trackName}`;
        document.getElementById("now-playing").innerText = "Now Playing:";
        albumArtElement.classList.add("spinning");
        albumArtElement.style.filter = "grayscale(0%)";
      } else {
        // Last played
        document.getElementById("track-name").innerText = trackName;
        document.getElementById("now-playing").innerText = "Last Played:";
        albumArtElement.classList.remove("spinning");
        albumArtElement.style.filter = "grayscale(100%)";
      }

      document.getElementById("artist-name").innerText = `by ${artistName}`;
      document.getElementById("album-name").innerText = `Album: ${albumName}`;
      albumArtElement.src = albumArt;
    })
    .catch(error => console.error("Error fetching Last.fm data:", error));
}

// Initial fetch + repeat every 30s
fetchNowPlaying();
setInterval(fetchNowPlaying, 30000);
