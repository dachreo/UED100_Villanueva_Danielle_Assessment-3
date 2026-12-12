// Playlist Collection

const playlists = [
    {
        id: 1,
        name: "Perspective",
        pinned: true,
        order: 1
    },
    {
        id: 2,
        name: "Jquery hater",
        pinned: true,
        order: 2
    },
    {
        id: 3,
        name: "Workout Mix",
        pinned: true,
        order: 3
    },
    {
        id: 4,
        name: "Today's Top  Hits",
        pinned: true,
        order: 4
    },

    {
        id: 5,
        name: "LoFi Beats",
        pinned: true,
        order: 5
    },
    {
        id: 6,
        name: "Viva La Vida",
        pinned: true,
        order: 6
    },
    {
        id: 7,
        name: "2026 Wrap",
        pinned: true,
        order: 7
    },
    {
        id: 8,
        name: "Disney Stuff",
        pinned: true,
        order: 8
    },
    {
        id: 9,
        name: "Too many typos",
        pinned: true,
        order: 9
    },
    {
        id: 10,
        name: "Code breaks",
        pinned: true,
        order: 10
    },
    {
        id: 11,
        name: "Have to debug",
        pinned: true,
        order: 11
    },
    {
        id: 12,
        name: "Really hate jQuery",
        pinned: true,
        order: 12
    }
];

// Artist Collection

const artists = [
    {
        id: 1,
        name: "Coldplay",
        
    },
    {
        id: 2,
        name: "Tate McRae",
    },
    {
        id: 3,
        name: "The Weeknd",
    },
    {
        id: 4,
        name: "Taylor Swift",
    }
];

// Album Collection

const albums = [
    {
        id: 1,
        name: "1989 (Taylor's Version",
        artist: "Taylor Swift"
        
    },
    {
        id: 2,
        name: "After Hours",
        artist: "The Weeknd"
    },
    {
        id: 3,
        name: "So Close To What",
        artist: "Tate McRae"
    },
    {
        id: 4,
        name: "A Rush of Blood to the Head",
        artist: "Coldplay"
    }
];

const savedPlaylistOrder = JSON.parse(
    localStorage.getItem("playlistOrder") || "[]"
);

savedPlaylistOrder.forEach(saved => {
    const playlist = playlists.find(p => p.id === saved.id);

    if (playlist) {
        playlist.order = saved.order;
    }
});

const savedPlaylistPins = JSON.parse(
    localStorage.getItem("playlistPins") || "[]"
);

savedPlaylistPins.forEach(saved => {
    const playlist = playlists.find(p => p.id === saved.id);

    if (playlist) {
        playlist.pinned = saved.pinned;
    }
});

// Sidbar Display Settings

let sidebarPinnedLimit = 3;

let sidebarArtworkSize = localStorage.getItem("sidebarArtworkSize") || "large";

let isCustomising = false;

// Render Pinned Playlists

function renderPinnedPlaylists() {
    const sidebarPinnedList = $("#sidebarPinnedList");

    sidebarPinnedList.empty();

    const pinnedPlaylists = playlists
        .filter(playlist => playlist.pinned)
        .sort((a, b) => a.order - b.order);

        // Sidebar loop

        pinnedPlaylists
            .slice(0, sidebarPinnedLimit)
            .forEach(playlist => {

                const sidebarRow = $("<div>");
                sidebarRow.addClass("d-flex align-items-center gap-2");

                sidebarRow.on("click", function(event) {
                    if (event.shiftKey) {
                        event.preventDefault();
                        togglePlaylistPin(playlist.id);
                    }
                });

                const sidebarCard = $("<div>");
                sidebarRow.append(sidebarCard);

               
                sidebarCard.addClass("sidebar-playlist-artwork");

                sidebarCard.addClass(`artwork-${sidebarArtworkSize}`);

                const sidebarInfo = $("<div>")
                    .addClass("d-flex flex-column min-width-o");

                    const sidebarName = $("<span>")
                        .addClass("text-truncate")
                        .text(playlist.name);

                    const pinnedLabel = $("<span>")
                        .addClass("d-flex align-items-center gap-1 text-secondary small")
                        .html('<i data-lucide="pin"></i> Pinned')
                
                sidebarInfo.append(sidebarName, pinnedLabel);
                sidebarRow.append(sidebarInfo);

                sidebarPinnedList.append(sidebarRow);

                if (isCustomising) {
                    const dragHandle = $("<span>")

                    .addClass ("playlist-drag-handle")
                    .attr("aria-label", "Drag to reorder playlist")
                    .html('<i data-lucide="grip-vertical"></i>');

                    sidebarRow.prepend(dragHandle);
                }
                lucide.createIcons();
            });
}

renderPinnedPlaylists();
renderAllPlaylists();
renderMobilePlaylists();
renderMobileArtists();
renderMobileAlbums();

const sidebarSortable = Sortable.create(
    document.querySelector("#sidebarPinnedList"),
    {
        animation: 150,
        disabled: true,

        onEnd: function (event) {
            if (event.oldIndex === event.newIndex) return;

            const pinnedPlaylists = playlists
                .filter(playlist => playlist.pinned)
                .sort((a, b) => a.order - b.order);

            const movedPlaylist = pinnedPlaylists[event.oldIndex];

            updatePlaylistOrder(movedPlaylist.id, event.newIndex + 1);
        }
    }
);

$("#sidebarPinnedLimitInput").on("input", function () {
   const inputValue = Number ($(this).val());

   sidebarPinnedLimit = Math.max(0, Math.min(20, inputValue));

   $(this).val(sidebarPinnedLimit);

    renderPinnedPlaylists();
});

$("#sidebarArtworkSize").val(sidebarArtworkSize);

$("#sidebarArtworkSize").on("change", function() {
    sidebarArtworkSize = $(this).val();

    localStorage.setItem("sidebarArtworkSize", sidebarArtworkSize);

    renderPinnedPlaylists();
    renderMobilePlaylists();
    
});

// Render All Playlists

function renderAllPlaylists() {
    const allPlaylistsList = $("#allPlaylistsList");

    allPlaylistsList.empty();

    playlists.forEach(playlist => {
        const card = $("<div>")
         .addClass("d-flex align-items-center gap-3 p-2 rounded")
         .addClass("playlist-list-item");

         card.on("click", function(event) {
            if (event.shiftKey) {
                event.preventDefault();
                togglePlaylistPin(playlist.id);
            }
         });

        const artwork = $("<div>")
         .addClass("playlist-list-artwork");

        const name = $("<span>")
         .addClass("text-truncate")
         .text(playlist.name);

        const menuButton = $("<button>")
         .addClass("btn text-white ms-auto playlist-menu-btn")
         .attr({
            type: "button",
            "aria-label": `More options for ${playlist.name}`,
            "aria-haspopup": "menu",
            "aria-expanded": "false"
         })
         .html('<i data-lucide="ellipsis"></i>');

        // Creating the Menu

        const menu = $("<div>")
         .addClass("playlist-context-menu")
         .attr("hidden", true);

        const pinOption = $("<button>")
         .attr("type", "button")
         .addClass("playlist-pin-option d-flex align-items-center gap-2")

        const pinIcon = $("<i>")
         .attr("data-lucide", playlist.pinned ? "pin-off" : "pin");
         
        const pinText = $("<span>")
         .text(playlist.pinned ? "Unpin playlist" : "Pin playlist");

        pinOption.append(pinIcon, pinText);

        menu.append(pinOption);

        menuButton.on("click", function(event) {
            event.stopPropagation();

            const isHidden = menu.prop("hidden");

            menu.prop("hidden",!isHidden);
            menuButton.attr("aria-expanded", String(isHidden));
        });

        pinOption.on("click", function(event) {
            event.stopPropagation();

            togglePlaylistPin(playlist.id);
        });

        
        card.append(artwork, name, menuButton, menu);
        allPlaylistsList.append(card);
    });

    lucide.createIcons();
}

function renderMobilePlaylists() {
    const mobileList = $("#mobilePlaylistsList");

    mobileList.empty();

    const otherPinnedPlaylists = playlists 
        .filter(playlist => playlist.pinned)
        .sort((a, b) => a.order - b.order)
        .slice(sidebarPinnedLimit);

    otherPinnedPlaylists.forEach(function(playlist) {
        const playlistRow = $("<div>")
         .addClass("d-flex align-items-center gap-3 py-2");

         const artwork = $("<div>")
          .addClass("mobile-playlist-artwork bg-secondary rounded-1");

          const playlistName = $("<span>")
           .addClass("text-white small text-truncate")
           .text(playlist.name);

            const menuButton = $("<button>")
             .attr({
                type: "button",
                "aria-label": `More options for ${playlist.name}`
             })
             .addClass("btn text-white ms-auto")
             .html('<i data-lucide="ellipsis"></i>');

           const menu = $("<div>")
             .addClass("playlist-context-menu")
             .prop("hidden", true);

             const pinOption = $("<button>")
              .attr("type", "<button>")
              .addClass("playlist-pin-option d-flex align-items-center gap-2")
              .text(playlist.pinned ? "Unpine playlist" : "Pin playlist");

            
           menu.append(pinOption);


           menuButton.on("click", function(event) {
            event.stopPropagation();

            const isHidden = menu.prop("hidden");

            menu.prop("hidden", !isHidden);
            menuButton.attr("aria-expanded", String(isHidden));
           });

           pinOption.on("click", function (event) {
            event.stopPropagation();

            togglePlaylistPin(playlist.id);
           });
           playlistRow.append(artwork, playlistName, menuButton, menu);
           mobileList.append(playlistRow);
    });
    
    lucide.createIcons();
}

// Render Mobile Artists

function renderMobileArtists() {
    const artistList = $("#mobileArtistsList");

    artistList.empty();

    artists.forEach(function (artist) {
        const artistRow = $("<div>")
        .addClass("d-flex align-items-center gap-3 py-2");

        const artwork = $("<div>")
            .addClass("mobile-artist-artwork bg-secondary rounded-circle");

        const artistName = $("<span>")
            .addClass("text-white small text-truncate")
            .text(artist.name);

        artistRow.append(artwork, artistName);
        artistList.append(artistRow);
    });
}

// Render Mobile Albums

function renderMobileAlbums() {
    const albumList = $("#mobileAlbumsList");

    albumList.empty();

    albums.forEach(function (album) {
        const albumRow = $("<div>")
            .addClass("d-flex align-items-center gap-3 py-2");

        const artwork = $("<div>")
            .addClass("mobile-album-artwork bg-secondary rounded-1");

        const albumInfo = $("<div>")
            .addClass("d-flex flex-column min-width-0");

        const albumName = $("<span>")
            .addClass("text-white small text-truncate")
            .text(album.name);

        const artistName = $("<span>")
            .addClass("text-secondary small text-truncate")
            .text(album.artist);

        albumInfo.append(albumName, artistName);
        albumRow.append(artwork, albumInfo);
        albumList.append(albumRow);
    });
}

// Toggle Playlist Pin

function togglePlaylistPin(playlistId) {
    const playlist = playlists.find(p => p.id === playlistId);

    if (!playlist) return;

    playlist.pinned = !playlist.pinned;

    localStorage.setItem(
        "playlistPins",
        JSON.stringify(playlists.map(p => ({
            id: p.id,
            pinned: p.pinned
        })))
    );
    
    renderPinnedPlaylists();
    renderAllPlaylists();
    renderMobilePlaylists();
    lucide.createIcons();
}

// Update Playlist Order

function updatePlaylistOrder(playlistId, newOrder) {
    
    const pinnedPlaylists = playlists
        .filter(playlist => playlist.pinned)
        .sort((a, b) => a.order - b.order);

        const currentIndex = pinnedPlaylists.findIndex(
            playlist => playlist.id === playlistId
    );

    if (currentIndex === -1) {
        return;
    }

    const newIndex = Math.max (
        0,
        Math.min(pinnedPlaylists.length - 1, newOrder -1)
    );

    const [movedPlaylist] = pinnedPlaylists.splice(currentIndex, 1);

    pinnedPlaylists.splice(newIndex, 0, movedPlaylist);

    pinnedPlaylists.forEach((playlist, index) => {
        playlist.order = index + 1;
    });

    localStorage.setItem(
        "playlistOrder",
        JSON.stringify(playlists.map(playlist => ({
            id: playlist.id,
            order: playlist.order
        })))
    );

    renderPinnedPlaylists();
    renderMobilePlaylists();
}

// Toggle Sidebar Customisation Panel

$("#customiseSidebarBtn").on("click", function() {

    if (isCustomising) {
        isCustomising = false;

        // Disable dragging

        sidebarSortable.option("disabled", true);

        // Restore the sliders icon
        $(this)
            .html('<i data-lucide="sliders-horizontal"></i>')
            .attr({
                "aria-label": "Customise sidebar",
                "aria-expanded": "false"
            });

        // Remove the drag handles
        renderPinnedPlaylists();
        lucide.createIcons();

        return;

    }

    // Otherwise, open or close sidebar settings

    const panel = $("#sidebarCustomisePanel");
    const isHidden = panel.prop("hidden");

    panel.prop("hidden", !isHidden);

    $(this).attr("aria-expanded", String(isHidden));

});

// Activate Sidebar Reorder Mode

$("#reorderPlaylistsBtn").on("click", function() {
    
    // Enable customisation mode
     isCustomising = true;

    // Change settings icon into a checkmark
    $("#customiseSidebarBtn")
        .html('<i data-lucide="check"></i>')
        .attr("aria-label", "Finish reordering playlists");

    lucide.createIcons();

    // Enable SortableJS Dragging
    sidebarSortable.option("disabled", false);

    // Close the settings pannel

    $("#sidebarCustomisePanel").prop("hidden", true);

    // Update settings button accessibility state
    $("#customiseSidebarBtn").attr("aria-expanded", "false");

    // Show drag handles 
    renderPinnedPlaylists();
});


// Adding a draggable edge for the sidebar

const sidebarResizeHandle = document.querySelector("#sidebarResizeHandle");

let isResizing = false;

    const savedSidebarWidth = localStorage.getItem("sidebarWidth");

    if (savedSidebarWidth !== null) {
        const width = Math.max(240, Math.min(520, Number(savedSidebarWidth))
    );

    if (Number.isFinite(width)) {
        $("#sidebar").css("width", `${width}px`);

        $(sidebarResizeHandle).attr("aria-valuenow", Math.round(width));
    }
}

$(sidebarResizeHandle).on("pointerdown", function(event) {
    if (event.button !==0) return;

    isResizing = true;

    sidebarResizeHandle.setPointerCapture(event.originalEvent.pointerId);
});

$(sidebarResizeHandle).on("pointermove", function(event) {
    if (!isResizing) return;

    const newWidth = Math.max(240, Math.min(520, event.clientX));

    $("#sidebar").css("width", `${newWidth}px`);

    $(sidebarResizeHandle).attr("aria-valuenow", Math.round(newWidth));
});

$(sidebarResizeHandle).on("pointerup pointercancel", function() {
    if (!isResizing) return;

    isResizing = false;

    const currentWidth = $("#sidebar").outerWidth();

    localStorage.setItem("sidebarWidth", currentWidth);

});

$(sidebarResizeHandle).on("keydown", function(event) {
    
    const currentWidth = $("#sidebar").outerWidth();

    if (event.key === "ArrowRight") {
        event.preventDefault();
        
        const newWidth = event.shiftKey ? 520: Math.min(520, currentWidth + 10);

        $("#sidebar").css("width", `${newWidth}px`);

         $(sidebarResizeHandle).attr("aria-valuenow", Math.round(newWidth));

        localStorage.setItem("sidebarWidth", newWidth);

    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();

        const newWidth = event.shiftKey ? 240: Math.max(240, currentWidth - 10);

        $("#sidebar").css("width", `${newWidth}px`);

        $(sidebarResizeHandle).attr("aria-valuenow", Math.round(newWidth));

        localStorage.setItem("sidebarWidth", newWidth);
    }

});

// Desktop Sidebar Collapse

const sidebarCollapseBtn = document.querySelector("#sidebarCollapseBtn");

let isSidebarCollapsed = false;

$("#sidebarCollapseBtn").on("click", function () {

    isSidebarCollapsed = !isSidebarCollapsed;

    $("#sidebar").toggleClass("sidebar-collapsed", isSidebarCollapsed);

    $(this).attr("aria-expanded", !isSidebarCollapsed);

    $(this).attr(
        "aria-label",
        isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
    );

    $(this).find("i").attr(
        "data-lucide",
        isSidebarCollapsed ? "panel-left-open" : "panel-left-close"
    );

    lucide.createIcons();
})

// Shortcut to focus the sidebar resize handle

$(document).on("keydown", function(event) {
    
    if (event.altKey && event.shiftKey && event.code === "KeyL") {
        event.preventDefault();

        if ($(sidebarResizeHandle).is(":visible")) {
            sidebarResizeHandle.focus();
        }
    }
});

lucide.createIcons();

// Library Category Filters

$("[data-filter]").on("click", function () {
    const selectedCategory = $(this).data("filter");

    // Update active button
    $("[data-filter]").removeClass ("active");
    $(this).addClass("active");

    //Show or hide matching sections
    $("[data-category]").each(function() {
        const sectionCategory = $(this).data("category");

        if (selectedCategory === "all" ||
            selectedCategory === sectionCategory) {
                $(this).removeClass("d-none");
            } else {
                $(this).addClass("d-none");
            }

    });
});

// Now Playing - Play/Pause functionality

const audioPlayer = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");

playPauseBtn.addEventListener("click", () => {
    if(audioPlayer.paused) {
        audioPlayer.play(); 
    } else {
        audioPlayer.pause();
    }
});

// Update the icon based on the audio state

function updatePlayPauseIcon() {
    const isPlaying = !audioPlayer.paused;

    playPauseBtn.innerHTML = isPlaying
        ? '<i data-lucide="pause" aria-hidden="true"></i>'
        : '<i data-lucide="play" aria-hidden="true"></i>';
    
    playPauseBtn.setAttribute(
        "aria-label",
        isPlaying ? "Pause audio" : "Play audio"
    );

    lucide.createIcons();
}

audioPlayer.addEventListener("play", updatePlayPauseIcon);
audioPlayer.addEventListener("pause", updatePlayPauseIcon);
audioPlayer.addEventListener("ended", updatePlayPauseIcon);