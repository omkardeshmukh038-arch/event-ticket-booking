<h1 align="center">
  🎟️ TICKET-BOOKING SYSTEM
</h1>


<p align="center">
  <img src="https://img.shields.io/badge/Java-orange?style=for-the-badge&logo=openjdk"/>
  <img src="https://img.shields.io/badge/Spring_Boot-green?style=for-the-badge&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/PostgreSQL-blue?style=for-the-badge&logo=postgresql&logoColor=white"/>
   <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
</p>



## Application Workflow

```text
             ┌───────────────────┐
             │        Start      │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │ React Application │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │  Sign Up / Login  │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │ Spring Boot API   │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │ Validate Login    │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │ Create HTTP       │
             │ Session           │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │ Store User ID     │
             │ and Role          │
             └─────────┬─────────┘
                       │
                       ▼
             ┌───────────────────┐
             │    Dashboard      │
             └─────────┬─────────┘
                       │
                ┌──────┴──────┐
                ▼             ▼
          ┌───────────┐  ┌───────────┐
          │ ORGANIZER │  │ ATTENDEE  │
          └─────┬─────┘  └─────┬─────┘
                │              │
                ▼              ▼
          ┌───────────┐  ┌───────────┐
          │Create Event│ │Browse     │
          └─────┬─────┘  │Events     │
                │        └─────┬─────┘
                ▼              │
          ┌───────────┐        ▼
          │ Save Event│  ┌───────────┐
          │ in DB     │  │Book Tickets│
          └───────────┘  └─────┬─────┘
                               │
                               ▼
                         ┌───────────┐
                         │Check Seats│
                         └─────┬─────┘
                               │
                               ▼
                         ┌───────────┐
                         │Save Booking│
                         │ in DB     │
                         └─────┬─────┘
                               │
                               ▼
                         ┌───────────┐
                         │My Bookings│
                         └───────────┘
```

