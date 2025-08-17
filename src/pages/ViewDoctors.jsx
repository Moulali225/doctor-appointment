import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase"; 
import { useSelector } from "react-redux";

function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");

  // Redux nunchi current patient info
  const { user } = useSelector((state) => state.auth);

  const availableSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 1:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
  ];

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const q = query(collection(db, "users"), where("role", "==", "doctor"));
        const querySnapshot = await getDocs(q);
        const doctorList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setDoctors(doctorList);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchDoctors();
  }, []);

  const handleBook = (doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !slot) {
      alert("Please select date and slot");
      return;
    }

     try {
    await addDoc(collection(db, "appointments"), {
      doctorName: selectedDoctor.name,
      doctorEmail: selectedDoctor.email,   // ✅ store doctor email
      specialization: selectedDoctor.specialization || "", // safeguard
      patientName: user.email,             // patient info
      date,
      slot,
      createdAt: serverTimestamp(),
    });

    alert(`Appointment booked with ${selectedDoctor.name} on ${date} at ${slot}`);
    
    // reset
    setSelectedDoctor(null);
    setDate("");
    setSlot("");
  } catch (error) {
    console.error("Error booking appointment:", error);
    alert("Failed to book appointment. Try again!");
  }

  };

  return (
    <div className="flex flex-col items-center p-6 mx-auto">
      <h1 className="text-3xl font-bold mb-6">Available Doctors</h1>

      <div className="flex space-x-6">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white shadow-lg rounded-2xl p-6 text-center w-72"
          >
            <h2 className="text-xl font-semibold text-gray-800">
              {doctor.name}
            </h2>
            <p className="text-gray-600 mt-2">{doctor.specialization}</p>

            <button
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              onClick={() => handleBook(doctor)}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {/* Appointment Booking Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              Book Appointment with {selectedDoctor.name}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]} // ✅ only today or future dates
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />

              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="">Select Slot</option>
                {availableSlots.map((s, index) => (
                  <option key={index} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewDoctors;
