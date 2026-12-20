let events = [
    {
        imageUrl : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        category : "Musics",
        date : "10-jan-2026",
        time : "10pm",
        location : "pune",
        general_price : 100,
        general_seats : 100,
        vip_price : 200,
        vip_seats : 200
    }
]
let my_events = [];

let cards = document.querySelector(".Events-cards");

function showEvents(category) {
    console.log(events);
    let filteredEvents = events.filter((event)=>{
        return category === "All" || event.category === category;
    });
    cards.innerHTML = filteredEvents.map((event) =>`
        <div class="events_cards">
            <div class="image">
                <img src="${event.imageUrl}" class="event-img"/>
            </div>

            <h2>${event.name}</h2>
            <p>Cateory : ${event.category}</p>
            <p>Date : ${event.date}</p>
            <p>Time : ${event.time}</p>
            <p>📌${event.location}</p>
            <div class="general-vip-tickets">
                <div class="general-tickets">
                    <p>General: ₹${event.general_price}
                        <input type="radio" name="${event.name}" value="GENERAL">
                    </p>
                
                    <p>Available seats: ${event.general_seats}</p>
                    <input type="number" class="quantity" min="0" max="${event.general_seats}" value="0" data-price="${event.general_price}" style="width: 110px">
                </div>
                <div class="vip-tickets">
                    <p>VIP: ₹${event.vip_price}
                        <input type="radio" name="${event.name}" value="VIP">
                    </p>
                
                    <p>Available seats: ${event.vip_seats}</p>
                    <input type="number" class="quantity" min="0" max="${event.vip_seats}" value="0" data-price="${event.vip_price}" style="width: 110px">
                </div>
                
                <p id="total-amount">Total Amount: <span class="total">₹0</span></p>
                
            </div>
            <button class="book-ticket">Book Ticket</button>
            
        </div>
    `).join("");
}
showEvents('All')

cards.addEventListener("input", (e) => {
    if (e.target.classList.contains("quantity")) {

        let card = e.target.closest(".events_cards");

        let general = card.querySelector(".general-tickets .quantity");
        let vip = card.querySelector(".vip-tickets .quantity");

        let total = card.querySelector(".total");

        total.innerText = "₹" + (
            general.value * general.dataset.price +
            vip.value * vip.dataset.price
        );
    }
});

let all = document.querySelector(".All")
let musics = document.querySelector(".Musics")
let sports = document.querySelector(".Sports")
let tech = document.querySelector(".Tech")


let form = document.querySelector('form')

let dashboardbtn = document.querySelector("#dashboard")
let mybooking = document.querySelector('#mybooking')
let createform = document.querySelector('#create-event')
let page = document.querySelector(".filter")

function hide(element) {
    element.style.display = "none";
}

function display(element, type="block") {
    element.style.display = type;
}
dashboardbtn.addEventListener('click',()=>{
    // hide();
    hide(form);
    display(cards,'grid');
    display(page,'flex')

})

// myboooking.addEventListener('click',(element)=>{
//     hide(cards);
//     hide(form);
//     display();
//
// })

createform.addEventListener('click',()=>{
    // hide();
    hide(cards);
    hide(page)
    display(form,'flex');

})

hide(form);
// hide();
display(page)
display(dashboard);


const create = document.querySelector(".event-button");

create.addEventListener('click',(e)=>{
    e.preventDefault();

    console.log("Button clicked")

    const name = document.getElementById("name").value;
    const imageUrl = document.getElementById("imageUrl").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const location = document.getElementById("location").value;
    const general_price = document.getElementById("general_price").value;
    const general_seats = document.getElementById("general_seats").value;
    const vip_price = document.getElementById("vip_price").value;
    const vip_seats = document.getElementById("vip_seats").value;

    const data = {
        imageUrl : imageUrl,
        name : name,
        category : category,
        date : date,
        time : time,
        location : location,
        general_price : general_price,
        general_seats : general_seats,
        vip_price : vip_price,
        vip_seats : vip_seats
    }

    fetch("http://localhost:8080/api/events/create-event", {
        method : "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body : JSON.stringify(data)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Event creation failed");
            }
            return response.json();
        })
        .then(data => {
            events.push(data);
            showEvents("All");
        })
})