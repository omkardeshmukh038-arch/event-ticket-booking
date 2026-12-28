import EventCards from './EventCards.jsx'
import './homepage.css'
import {useState} from "react";
import Filter from './Filter.jsx'
import Header from './Header/Header.jsx'
import './homepage.css'
import { Routes, Route } from 'react-router-dom'
import Form from './Form.jsx'
import SignUp from './SignUp.jsx'
import Layout from './Layout.jsx'
import SignIn from './SignIn.jsx'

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
                                  <Filter category={category} setCategory={setCategory} />
                              </div>

                              <div id="Events-cards">

                                  <EventCards category={category} />
                              </div>
                          </>
                      }
                  />

                  <Route
                      path="/my-booking"
                      element={
                          <>
                              <div className="filter">
                                  <Filter category={category} setCategory={setCategory} />
                              </div>
                              <div>
                                  <My-Booking/>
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