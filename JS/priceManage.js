
let checkIn = document.getElementById("check-in");
let checkOut = document.getElementById("check-out");
let guests = document.getElementById("guests");
let modalG = document.getElementById('guestsModal');
let closeG = document.querySelector('.closeG');
let okBtn = document.getElementById("okBtn");
let countShow = document.getElementById("countShow");
let price = document.getElementById("price");
let checkBtn = document.querySelector(".check-availability") ;

let counts = {
    guests: 1,
    infants: 0,
    pets: 0
}

let date = new Date();
let currentDate = date.toISOString().split("T")[0];
checkIn.setAttribute("min", currentDate);

checkIn.addEventListener("input", function() {
  let checkInDate = new Date(checkIn.value);
  checkInDate.setDate(checkInDate.getDate() + 1); 
  let tomorrow = checkInDate.toISOString().split("T")[0]
  checkOut.setAttribute("min", tomorrow);
});

window.onclick = function(event) {
    if (event.target == modalG) {
        modalG.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}     

guests.addEventListener("click", function(event) {
    event.stopPropagation(); 
    modalG.style.display = 'block';
    document.body.style.overflow = 'hidden';
});

closeG.addEventListener("click", function(event) {
    modalG.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Handle increment buttons
document.querySelectorAll('.increment').forEach(button => {
    button.addEventListener('click', function() {
        const target = this.dataset.target;
        counts[target]++;
        document.getElementById(`${target}-count`).textContent = counts[target];
        updateDecrementButtons();
    });
});

// Handle decrement buttons
document.querySelectorAll('.decrement').forEach(button => {
    button.addEventListener('click', function() {
        const target = this.dataset.target;
        
        
        const minValue = target === 'guests' ? 1 : 0;
        
        if (counts[target] > minValue) {
            counts[target]--;
            document.getElementById(`${target}-count`).textContent = counts[target];
            updateDecrementButtons();
        }
    });
});

function updateDecrementButtons() {
    document.querySelectorAll('.decrement').forEach(button => {
        const target = button.dataset.target;
        
        const minValue = target === 'guests' ? 1 : 0;
        
        if (counts[target] == minValue) {
            button.disabled = true;
        } else {
            button.disabled = false;
        }
    });
}

updateDecrementButtons();

function pluralize(count, singular, plural) {
    return count === 1 ? `${count} ${singular}` : `${count} ${plural}`;
}

function okBtnHandler(event) {
    
    const parts = [];
    if (counts.guests > 0) parts.push(pluralize(counts.guests, "guest", "guests"));
    if (counts.infants > 0) parts.push(pluralize(counts.infants, "infant", "infants"));
    if (counts.pets > 0) parts.push(pluralize(counts.pets, "pet", "pets"));
    
    countShow.innerText = parts.join(", ");
    
    let checkInDate = checkIn.value; 
    let checkOutDate = checkOut.value;

    console.log(checkInDate + "----") ;
    
    if (checkInDate && checkOutDate) {
        let startDate = new Date(checkInDate);
        let endDate = new Date(checkOutDate);
        let difference = endDate - startDate;
        let diffDays = difference / (1000 * 60 * 60 * 24);
        diffDays = diffDays + 1;
        let result = 2026 * diffDays;
        price.innerText = "$ " + `${result}`;
    }
    
    modalG.style.display = "none";
}

okBtn.addEventListener("click", okBtnHandler);
checkBtn.addEventListener("click" , okBtnHandler) ;

