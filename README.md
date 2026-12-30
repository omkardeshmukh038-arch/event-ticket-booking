
<p align="center">
  <img src="https://img.shields.io/badge/Java-orange?style=for-the-badge&logo=openjdk"/>
  <img src="https://img.shields.io/badge/Spring_Boot-green?style=for-the-badge&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/PostgreSQL-blue?style=for-the-badge&logo=postgresql&logoColor=white"/>
   <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>
</p>


````markdown
## Application Workflow

```mermaid
flowchart TD
    A([Start]) --> B[Open React Application]
    B --> C[Sign Up / Sign In]
    C --> D[Spring Boot Backend]
    D --> E{Validate Credentials}
    E -->|Invalid| F[Show Error]
    F --> C
    E -->|Valid| G[Create HTTP Session]
    G --> H[Store User ID and Role]
    H --> I[Dashboard]
    I --> J{Check User Role}

    J -->|Organizer| K[Create Event]
    K --> L[Save Event in Database]

    J -->|Attendee| M[Browse Events]
    M --> N[Book Tickets]
    N --> O[Check Seat Availability]
    O --> P[Calculate Amount]
    P --> Q[Save Booking]
    Q --> R[My Bookings]
``` , i dont want mermaid
````

