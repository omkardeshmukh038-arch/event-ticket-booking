
import { NavLink } from 'react-router-dom'

function Header() {
    return (
        <div className="big-container bg-black text-white">
            <h1 className="logo">Event Hub</h1>
            <nav className="nav-bar">


                <div className="section" style={{ display: "flex", alignItems: "center", gap: "50px" }}>

                    <NavLink
                        to="/dashboard"
                        style={({ isActive }) => ({
                            color: isActive ? "orangered" : "white"
                        })}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/My-Booking"
                        style={({isActive})   => ({
                            color: isActive ? "orangered" : "white"
                        })}
                    >
                        My Booking
                    </NavLink>

                    <NavLink
                        to="/create-event"
                        style={({ isActive }) => ({
                            color: isActive ? "orangered" : "white"
                        })}
                    >
                        Create Event
                    </NavLink>

                </div>
            </nav>
        </div>
    )
}

export default Header;
