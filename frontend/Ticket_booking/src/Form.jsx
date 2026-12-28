function Form(){

    async function handleSubmit(e) {

        e.preventDefault();

        const formData = new FormData(e.target);

        const eventData = {
            name: formData.get("name"),
            imageUrl: formData.get("imageUrl"),
            category: formData.get("category"),
            date: formData.get("date"),
            time: formData.get("time"),
            location: formData.get("location"),

            general_price: Number(formData.get("general_price")),
            general_seats: Number(formData.get("general_seats")),

            vip_price: Number(formData.get("vip_price")),
            vip_seats: Number(formData.get("vip_seats"))
        };
        console.log(eventData);

        try{
            const response = await fetch("http://localhost:8080/api/events/create-event",{
                method:"POST",
                credentials:"include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(eventData)
            })
                .then(response=>{
                    if(response.ok){
                        console.log("Data submit successfully")
                    }else{
                        alert("Something went wrong")
                    }
                })
        }catch (e){
            console.log(e);
        }


    }





    return (

            <form onSubmit={handleSubmit}>
                <p className="heading">Create Event</p>
                <div className="event-name">
                    <p>Event Name :</p><br/>
                    <input type="text" id="name" name="name" placeholder="e.g. Pune Music Festival"/>
                </div>
                <div className="image-url">
                    <p>Image url :</p><br/>
                    <input type="text" id="imageUrl" name="imageUrl" placeholder="image URL"/>
                </div>

                <div className="event-name">
                    <p>Event Category :</p><br/>
                    <select id="category" name="category">
                        <option value="">Select category</option>
                        <option>Musics</option>
                        <option>Sports</option>
                        <option>Tech</option>

                    </select>
                </div>
                <div className="date-time">
                    <div className="date">
                        <p>Event Date : </p>
                        <input type="date" id="date" name="date"/>
                    </div>

                    <div className="time">
                        <p>Event Time :</p>
                        <input type="time" id="time" name="time"/>
                    </div>

                </div>
                <div className="Event-location">
                    <p>Event Location :</p>
                    <input type="text" id="location" name="location"/>
                </div>

                <div className="ticket-configuration">
                    <h2>Ticket configuration</h2>
                    <p>General Ticket</p>
                    <div className="general">
                        <div className="price1">
                            <p>Price :</p><br/>
                            <input type="number" id="general_price" name="general_price"/>
                        </div>

                        <div className="seats1">
                            <p>Avalilable seats :</p><br/>
                            <input type="number" id="general_seats" name="general_seats"/>
                        </div>
                    </div>
                    <p>VIP Ticket</p>
                    <div className="vip">

                        <div className="price2">
                            <p>Price :</p><br/>
                            <input type="number" id="vip_price" name="vip_price"/>

                        </div>
                        <div className="seats2">
                            <p>Avalilable seats :</p><br/>
                            <input type="number" id="vip_seats" name="vip_seats"/>
                        </div>

                    </div>

                    <div className="create-event-button">
                        <button className="event-button" type="submit">Create Event</button>
                    </div>
                </div>
            </form>
    )
}

export default Form;