let events = [
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        category : "Musics",
        date : "10-jan-2026",
        location : "pune",
        general_price : 100,
        general_ticket_seats : 100,
        vip_price : 200,
        vip_ticket_seats : 200
    },
    {
        id : 2,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Sport Contest",
        date : "17-jan-2026",
        category: "Sports",
        location : "pune",
        general_price : 1200,
        general_ticket_seats : 100,
        vip_price : 2000,
        vip_ticket_seats : 200
    },
    {
        id : 3,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        date : "20-jan-2026",
        category: "Musics",
        location : "pune",
        general_price : 100,
        general_ticket_seats : 100,
        vip_price : 200,
        vip_ticket_seats : 200
    },
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        date : "10-jan-2026",
        category: "Musics",
        location : "pune",
        general_price : 100,
        general_ticket_seats : 100,
        vip_price : 200,
        vip_ticket_seats : 200
    },
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Tech Contest",
        date : "20-jan-2026",
        category: "Tech",
        location : "pune",
        general_price : 10000,
        general_ticket_seats : 100,
        vip_price : 20000,
        vip_ticket_seats : 200
    },
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Tech Contest",
        date : "1-jan-2026",
        category: "Tech",
        location : "pune",
        general_price : 1000,
        general_ticket_seats : 100,
        vip_price : 2000,
        vip_ticket_seats : 200
    }
]

let cards = document.querySelector(".Events-cards");

function showEvents(category) {

    let filteredEvents = events.filter((event)=>{
        return category === "All" || event.category === category;
    });
    cards.innerHTML = filteredEvents.map((event) =>`
        <div class="events_cards">
            <div class="image">
                <img src="${event.img}" class="event-img"/>
            </div>

            <h2>${event.name}</h2>
            <p>${event.category}</p>
            <p>${event.date}</p>
            <p>📌${event.location}</p>
            <div class="general-vip-tickets">
                <div class="general-tickets">
                    <p>General: ₹${event.general_price}
                        <input type="radio" name="${event.name}" value="GENERAL">
                    </p>
                
                    <p>Available seats: ${event.general_ticket_seats}</p>
                    <input type="number" class="quantity" min="0" max="${event.vip_ticket_seats}" value="0" data-price="${event.general_price}">
                </div>
                <div class="vip-tickets">
                    <p>VIP: ₹${event.vip_price}
                        <input type="radio" name="${event.name}" value="VIP">
                    </p>
                
                    <p>Available seats: ${event.vip_ticket_seats}</p>
                    <input type="number" class="quantity" min="0" max="${event.vip_ticket_seats}" value="0" data-price="${event.vip_price}">
                </div>
                
                <p id="total-amount">Total Amount: <span class="total">₹${event.general_price}</span></p>
                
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
hide();
display(page)
display(dashboard);

