import React from 'react'

function Home() {
  return (
    <div>
        <h1 className="text-4xl font-bold text-center mt-20">Welcome to the Doctor Appointment System</h1>
        <img src="https://media.istockphoto.com/id/175264754/photo/ensuring-her-vitals-are-nominal-before-the-procedure.webp?a=1&b=1&s=612x612&w=0&k=20&c=TfFxgKYPdb90au7_lURCbUvJ_EwNmlZ8JUQ1aehHJpc=" alt="Doctor Appointment" className="mx-auto mt-10 w-[70%]  h-96 object-cover rounded-lg shadow-lg"/>
        <p className="text-center mt-6 text-lg">Book your appointments with doctors easily and manage your health efficiently.</p>
        <p className="text-center mt-2 text-gray-500">Please login or register to continue.</p>
    </div>
  )
}

export default Home
