import EventCards from './EventCards.jsx'
import './homepage.css'
import {useState} from "react";
import Filter from './Filter.jsx'
import { Routes, Route } from 'react-router-dom'
import Form from './Form.jsx'
import SignUp from './SignUp.jsx'
import Layout from './Layout.jsx'
import SignIn from './SignIn.jsx'
import MyBooking from "./My-Booking.jsx";

function App() {
  const [category , setCategory] = useState('All')

  return (
      <>
          <Routes>
              <Route path="/" element={<SignUp/>}/>
              <Route path="/signin" element={<SignIn />} />

              <Route element={<Layout/>}>
                  <Route
                      path="/dashboard"
                      element={
                          <>
                              <div className="filter">
                                  <Filter setCategory={setCategory} />
                              </div>

                              <div id="Events-cards">

                                  <EventCards category={category} />
                              </div>
                          </>
                      }
                  />

                  <Route
                      path="/My-Booking"
                      element={
                          <>
                              <div className="filter">
                                  <Filter category={category} setCategory={setCategory} />
                              </div>
                              <div id="Events-cards">
                                  <MyBooking category={category}/>
                              </div>
                          </>

                      }
                  />

                  <Route
                      path="/create-Event"
                      element={
                          <Form/>
                      }
                  />
              </Route>

          </Routes>
      </>
  )
}

export default App;