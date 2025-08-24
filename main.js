const songs = document.getElementById("songs");
const myList = document.getElementById("my-list") ;



const text = "" ;
text.textContent = songs ;

 
    if (!text) {
    const emptyMessage = document.createElement("h4")
    emptyMessage.textContent = `empty...search some 😊 `

    songs.appendChild(emptyMessage)
    
} 
const clearBtn = document.getElementById("clear-btn") ;
clearBtn.addEventListener("click", ()=> {
  songs.textContent = `empty...search some 😊    ` ;
})

const storedFavs = JSON.parse(localStorage.getItem("favList")) || [];

storedFavs.forEach(track => {
  const favItems = document.createElement("div") ;
  favItems.innerHTML = `
    <button> remove from List </button>
    <h4>${track.title}</h4>
    <p>By: ${track.artist}</p>
    <audio controls src="${track.streamURL}"></audio>
    <hr />
  `;

  const audioElement = favItems.querySelector("audio");
  audioElement.style.width = "94%";
  audioElement.style.borderRadius = "16px";
  audioElement.style.background = "#1a237e" ;
  audioElement.style.translate = "0 -15px";

  const titleElement = favItems.querySelector("h4");
  titleElement.style.color = "white";
  titleElement.style.translate = "0 -15px";
  titleElement.style.fontFamily = "Trebuchet MS";

  const removeElement = favItems.querySelector("button");
  removeElement.style.translate = "0 -2px";
  removeElement.classList.add("remove-btn");

  const pElement = favItems.querySelector("p");
  pElement.style.translate = "0 -15px";

  const hrElement = favItems.querySelector("hr");
  hrElement.style.translate = "0 -10px";

  removeElement.addEventListener("click", () => {
   
    let currentFavs = JSON.parse(localStorage.getItem("favList")) || [];
    currentFavs = currentFavs.filter(item => item.id !== track.id);
    localStorage.setItem("favList", JSON.stringify(currentFavs));

    favItems.innerHTML = "";
    const removeMsg = document.createElement("p");
    removeMsg.textContent = "removed from the List";
    removeMsg.classList.add("remove-Msg");
    document.body.appendChild(removeMsg);
    setTimeout(() => {
      removeMsg.remove();
    }, 1500);
  });

  myList.appendChild(favItems);
});




async function searchMusic() {
  const searchInput = document.getElementById("search-input");
  const query = searchInput.value.trim();
  if (!query) return;

  try {
    const response = await fetch(`https://api.audius.co/v1/tracks/search?query=${encodeURIComponent(query)}`);
    const data = await response.json();

    const songs = document.getElementById("songs");
    songs.innerHTML = "";

    data.data.slice(0, 4).forEach(track => {
      const streamURL = `https://api.audius.co/v1/tracks/${track.id}/stream`;

      const trackDiv = document.createElement("div");
      trackDiv.style.padding = "4px"
      trackDiv.innerHTML = `
        <h4>${track.title}</h4>
        <p>By: ${track.user.name}</p>
        <audio controls src="${streamURL}"></audio>
        <hr />
      `;
    const audioElement = trackDiv.querySelector("audio");
    audioElement.style.width = "95%";
    audioElement.style.borderRadius = "16px";
     audioElement.style.background = "black" ;
    const fav = document.createElement("button") ;
     fav.textContent = `❤️ + favorite` ;
      songs.appendChild(fav) ;
      songs.appendChild(trackDiv);
    fav.classList.add("fav-btn") ;
   
 fav.addEventListener("click" , ()=> {
      const favItems = document.createElement("div") ;
        favItems.innerHTML = `
        <button> remove from List </button>
        
        <h4>${track.title}</h4>
        <p>By: ${track.user.name}</p>
        <audio controls src="${streamURL}"></audio>
        <hr />
        
      ` ;
     
const audioElement = favItems.querySelector("audio");
      audioElement.style.width = "94%";
      audioElement.style.borderRadius = "16px";
      audioElement.style.background = "#1a237e" ;
      audioElement.style.translate = "0 -15px "
const titleElement = favItems.querySelector("h4") ;
      titleElement.style.color = "white" ;
      titleElement.style.translate = " 0 -15px "
      titleElement.style.fontFamily = "Trebuchet MS";
const removeElement = favItems.querySelector("button") ;
      removeElement.style.translate = "0 -2px" ; 
      removeElement.classList.add("remove-btn") ;
const pElement = favItems.querySelector("p") ;
      pElement.style.translate = "0 -15px"  ;
const hrElement = favItems.querySelector("hr") ;
      hrElement.style.translate = " 0 -10px " ;
 
removeElement.addEventListener("click" , ()=> {
            let currentfav = JSON.parse(localStorage.getItem("favList")) || [] ;
            currentfav = currentfav.filter(item=> item.id !== track.id) ;
            localStorage.setItem("favList" , JSON.stringify(currentfav)) ; 
            
          favItems.innerHTML = "" ;
          const removeMsg = document.createElement("p") ;
          removeMsg.textContent = "removed from the List" ;
          removeMsg.classList.add("remove-Msg") ;
          document.body.appendChild(removeMsg) ;
          setTimeout(()=> {
            removeMsg.remove() ;
          }, 1500)
          
          
  
})            
      
  const savedItems = JSON.parse(localStorage.getItem("favList")) || [] ;
  savedItems.push({
     id: track.id,
     title: track.title,
     artist: track.user.name,
     streamURL: streamURL
  }) ;
  localStorage.setItem("favList" , JSON.stringify(savedItems)) ;

      myList.appendChild(favItems)
      


    
    
    })

    });
    

  } catch (err) {
    console.log("خطا در دریافت آهنگ‌ها:", err);
  }}


document.getElementById("search-btn").addEventListener("click", searchMusic);



