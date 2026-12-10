let events = [
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        category : "Musics",
        date : "10-jan-2026",
        location : "pune",
        general_price : 100,
        vip_price : 200
    },
    {
        id : 2,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Sport Contest",
        date : "17-jan-2026",
        category: "Sports",
        location : "pune",
        general_price : 1200,
        vip_price : 2000
    },
    {
        id : 3,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        date : "20-jan-2026",
        category: "Musics",
        location : "pune",
        general_price : 100,
        vip_price : 200
    },
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Music Contest",
        date : "10-jan-2026",
        category: "Musics",
        location : "pune",
        general_price : 100,
        vip_price : 200
    },
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Tech Contest",
        date : "20-jan-2026",
        category: "Tech",
        location : "pune",
        general_price : 10000,
        vip_price : 20000
    },
    {
        id : 1,
        img : "https://imgs.search.brave.com/SI0IcXRr1QzWT3-Q1GeCNBFhSohWZVgj-pYHPpwQPOg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/MDEzNDM4My9waG90/by92aWJyYW50LXN0/YWdlLXBlcmZvcm1h/bmNlLXdpdGgtYS1j/YXB0aXZhdGVkLWF1/ZGllbmNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KTkZX/bHdjVWw3b2RiYlYt/Um5BR2MtSjVKX0Vj/aTZPRlNaR19yOUpw/em5nPQ",
        name : "Tech Contest",
        date : "1-jan-2026",
        category: "Tech",
        location : "pune",
        general_price : 1000,
        vip_price : 2000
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
            <p>General: ₹${event.general_price}</p>
            <p>VIP: ₹${event.vip_price}</p>
            <button>Book Ticket</button>
        </div>
    `).join("");
}
showEvents('All')

let all = document.querySelector(".All")
let musics = document.querySelector(".Musics")
let sports = document.querySelector(".Sports")
let tech = document.querySelector(".Tech")


