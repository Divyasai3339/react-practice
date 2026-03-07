import React, { useState } from 'react'
import './App.css'
import FirstComp from './propContainer/FirstComp';
import SecondComp from './propContainer/SecondComp';
import ThirdComp from './propContainer/ThirdComp';
import FourthComp from './propContainer/FourthComp';
import StateMgm from './StateMgm';
import ClickEvent from './ClickEvent';
import EnterLeaveExample from './clickEvent/EnterLeaveExample';
import MouseEnterLeave from './clickEvent/MouseEnterLeave'
import MouseDownUpExample from './clickEvent/MouseDownUpExample'
import KeyboardExample from './clickEvent/KeyboardExample'
import FormEventsExample from './clickEvent/FormEventsExample'

import Resize from './Chat'
import FormExample from './FormExample';
import SampleArray from './SampleArray';
import TempLit from './TempLit';
import UserPage from './UserPage';
import Employee from './Employee';
import Circuit from './Circuit';
import MultiState from './MultiState';

let a = "apple"
let b = 'banana';

const user ={
  name: "shiva",
  city: 'hyd',
  area: 'uppal'
}

const myCar = {
  model: "TATA",
  year: 2022,
  dealer: "siara",
  color: "red"
}

function App() {

  const [sampleCondition, setsampleCondition] = useState(true);
  return (
    <div className='container'>
      {/* <p className="para">This is Paragraph</p>

      <img src="https://img.freepik.com/free-photo/courage-man-jump-through-gap-hill-business-concept-idea_1323-262.jpg?semt=ais_user_personalization&w=740&q=80" alt="1" />
     <br />
      <img src="PictureBox/image-optimisation-scaled.jpg" className="samplePicture" alt="2" /> */}


        {/* <FirstComp name={user.name} /> */}
        {/* <SecondComp name={user.area} />
        <ThirdComp name={user.city} />
        <FourthComp name="Reddy" /> */}

        {/* <SecondComp myCar={myCar} /> */}

        {/* <StateMgm /> */}

        {/* {sampleCondition ? "This is true Statement" : "This is False Statement"} */}
        {/* {sampleCondition ? <FirstComp name="First Component" /> : "This is False Statement"} */}

        {/* <ClickEvent /> */}
          {/* <EnterLeaveExample /> */}

          {/* <MouseEnterLeave /> */}

          {/* <MouseDownUpExample /> */}
          

          {/* <KeyboardExample /> */}

          {/* <FormEventsExample /> */}

          {/* <Resize /> */}

          {/* <FormExample /> */}
          {/* <SampleArray /> */}
          {/* <TempLit /> */}
          {/* <UserPage /> */}
          {/* <Employee /> */}
          {/* <Circuit /> */}
          <MultiState />

        

    </div>
  )
}

export default App

