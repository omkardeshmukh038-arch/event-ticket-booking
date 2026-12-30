
import { useState, useEffect } from 'react'

function MyBooking({category}) {
    const [events, setEvents] = useState([])
    const [general_quantity , setgeneral_quantity] = useState({})
    const [vip_quantity , setvip_quantity] = useState({})



    useEffect(() => {

        async function getEvents() {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/events/getAllEvents",
                    {
                        method: "POST",
                        credentials: "include"
                    }
                )
                if (!response.ok) {
                    throw new Error("Failed to fetch events")
                }
                const data = await response.json()
                console.log(data);
                setEvents(data)

                console.log(data)
            } catch (error) {
                console.error(error)
            }
        }
        getEvents()
    }, [])

    return (
        <>

            {events.filter((event)=> category == 'All' || event.category == category).map((event) => {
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
                                    <p type="checkbox"  value="GENERAL"/>
                                </p>
                                <p id="general-seats">Available seats: {event.general_seats}</p>
                                <p style={{padding : "10px"}}>{event.general_quantity}</p>
                            </div>
                            <div className="vip-tickets">
                                <p>VIP: ₹{event.vip_price}
                                    <p type="checkbox" name={event.name} value="VIP"/>
                                </p>
                                <p>Available seats: {event.vip_seats}</p>
                                <p style={{padding : "10px"}}>{event.vip_quantity}</p>
                            </div>

                            <p id="total-amount">Total Amount: <span className="total">₹{event.total_amount}</span></p>
                        </div>

                    </div>

                );
            })}
        </>
    )


}

export default MyBooking;