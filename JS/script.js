
// select all the elements  
let mainDiv = document.getElementById("mainDiv");
let modal = document.getElementById('imageModal');
let btn = document.getElementById('seeMoreBtn');
let closeBtn = document.getElementsByClassName('close')[0];
let moreText = document.getElementById("moreText");
let seeMore = document.getElementById("seeMore");
let seeLess = document.getElementById("seeLessBtn");

// image modal part 
btn.onclick = function() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

closeBtn.onclick = function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modal.onclick = function(event) {
    
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// see more text section manage 
seeMore.addEventListener("click", function() {
    moreText.style.display = "inline";
    seeLess.style.display = "inline";
    seeMore.style.display = "none";
});

seeLess.addEventListener("click", function() {
    moreText.style.display = "none";
    seeLess.style.display = "none";
    seeMore.style.display = "inline";
});