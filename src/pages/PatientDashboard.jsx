import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";  // mee firebase.js path

function PatientDashboard() {
  const user = useSelector((state) => state.auth.user); // Redux nundi patient info
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!user?.email) return;

    const fetchAppointments = async () => {
      try {
        const q = query(
          collection(db, "appointments"),
          where("patientName", "==", user.email)  // match with logged in patient email
        );

        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAppointments(data);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      }
    };

    fetchAppointments();
  }, [user]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-center mt-10">Patient Dashboard</h1>

      {appointments.length > 0 ? (
        <div className="mt-6 max-w-3xl mx-auto">
          {appointments.map((appt) => (
            <div
              key={appt.id}
              className="border p-4 mb-3 rounded shadow bg-gray-50"
            >
              <p><strong>Doctor:</strong> {appt.doctorName}</p>
              <p><strong>Specialization:</strong> {appt.specialization}</p>
              <p><strong>Date:</strong> {appt.date}</p>
              <p><strong>Time:</strong> {appt.slot}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center mt-6 text-gray-500">
          No appointments found.
        </p>
      )}
    </div>
  );
}

export default PatientDashboard;
