
import { useState, useEffect } from 'react'

function EventCards({category}) {
    const [events, setEvents] = useState([])
    const [general_quantity , setgeneral_quantity] = useState({})
    const [vip_quantity , setvip_quantity] = useState({})



    useEffect(() => {
        async function getEvents() {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/events/display-all-events",
                    {
                        method: "POST",
                        credentials: "include"
                    }
                )
                if (!response.ok) {
                    throw new Error("Failed to fetch events")
                }
                const data = await response.json()
                setEvents(data)
                console.log(data)
            } catch (error) {
                console.error(error)
            }
        }
        getEvents()
    }, [])



        async function bookevent(id){

            const event = events.find((e) => e.event_id === id);

            const general = general_quantity[id] || 0;
            const vip = vip_quantity[id] || 0;

            const total = (general * event.general_price) +
                (vip * event.vip_price);

            try{
                const response = await fetch("http://localhost:8080/api/events/booked-ticket",{
                    method:"POST",
                    credentials:"include",
                    headers : {
                        "Content-type" : "application/json"
                    },
                    body:JSON.stringify({
                        eventId : id,
                        general_quantity: general_quantity[id] || 0,
                        vip_quantity: vip_quantity[id] || 0,
                        total_amount : total

                    })
                })

                if(response.ok){
                    console.log("Booking Successfully")
                }else{
                    console.log("Backend issue")
                }

            }catch (e){
                console.log(e);
            }


        }



    return (
        <>

    {events.filter((event)=> category == 'All' || event.category == category).map((event) => {

        let general = general_quantity[event.event_id] || 0;
        let vip = vip_quantity[event.event_id] || 0;

        let total = general * event.general_price + vip * event.vip_price;
        console.log(event)
        return (

                <div className="events_cards" key={event.event_id}>
                    <div className="image">
                        <img src={event.imageUrl} className="event-img"/>
                    </div>

                    <h2 id="event-name">{event.name}</h2>
                    <p>Cateory : {event.category}</p>
                    <p>Date : {event.date}</p>
                    <p>Time : {event.time}</p>
                    <p>📌{event.location}</p>
                    <div className="general-vip-tickets">
                        <div className="general-tickets">
                            <p>General: ₹{event.general_price}
                                <input type="checkbox"  value="GENERAL"/>
                            </p>
                            <p id="general-seats">Available seats: {event.general_seats}</p>
                            <input type="number" className="quantity" min={0} max={event.general_seats} defaultValue={0}
                                   data-price={event.general_price} style={{width:"110px"}} onChange={(e)=> setgeneral_quantity({...general_quantity,[event.event_id]:Number(e.target.value)})}/>
                        </div>
                        <div className="vip-tickets">
                            <p>VIP: ₹{event.vip_price}
                                <input type="checkbox" name={event.name} value="VIP"/>
                            </p>
                            <p>Available seats: {event.vip_seats}</p>
                            <input type="number" className="quantity" min={0} max={event.vip_seats} defaultValue={0}
                                   data-price={event.vip_price} style={{width:"110px"}} onChange={(e)=> setvip_quantity({...vip_quantity,[event.event_id]:Number(e.target.value)})}/>
                        </div>

                        <p id="total-amount">Total Amount: <span className="total">₹{total}</span></p>
                    </div>
                    <button type="button" className="book-ticket" value={event.event_id} onClick={() => bookevent(event.event_id)}>Book Ticket</button>
                </div>

        );
    })}
        </>
    )


}

export default EventCards;
