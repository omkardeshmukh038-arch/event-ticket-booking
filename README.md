<h1 align="center">EVENT TICKET BOOKING SYSTEM</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Java-orange?style=for-the-badge&logo=openjdk"/>
  <img src="https://img.shields.io/badge/Spring_Boot-green?style=for-the-badge&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/PostgreSQL-blue?style=for-the-badge&logo=postgresql&logoColor=white"/>
   <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
</p>



flowchart TD
    A([Start]) --> B[Open React Application]
    B --> C[Sign Up / Sign In]
    C --> D[Spring Boot Backend]
    D --> E{Validate Credentials}
    E -->|Invalid| F[Return 401 Unauthorized]
    F --> C
    E -->|Valid| G[Create HTTP Session]
    G --> H[Store userId and role]
    H --> I[Generate JSESSIONID Cookie]
    I --> J[Dashboard]
    J --> K{Check User Role}

    K -->|ORGANIZER| L[Create Event]
    L --> M[Validate Organizer Session]
    M --> N[Save Event in PostgreSQL]
    N --> O[View My Events]

    K -->|ATTENDEE| P[Browse Available Events]
    P --> Q[Select Event and Ticket Quantity]
    Q --> R[Book Tickets]
    R --> S[Validate Attendee Session]
    S --> T[Check Ticket Availability]
    T --> U{Seats Available?}
    U -->|No| V[Return Booking Error]
    V --> P
    U -->|Yes| W[Calculate Total Amount]
    W --> X[Reduce Available Seats]
    X --> Y[Save Booking in PostgreSQL]
    Y --> Z[View My Bookings]
    Z --> AA([End])
