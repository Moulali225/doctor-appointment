import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase"; 
import { collection, query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [doctorEmail, setDoctorEmail] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setDoctorEmail(currentUser.email);

        // query appointments for this doctor
        const q = query(
          collection(db, "appointments"),
          where("doctorEmail", "==", currentUser.email)
        );

        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAppointments(data);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mt-6">
        Welcome {doctorEmail}
      </h1>

      <h2 className="text-xl font-semibold mt-10 text-center">Your Appointments</h2>

      {appointments.length === 0 ? (
        <p className="mt-4 text-center text-gray-500">No appointments found.</p>
      ) : (
        <table className="w-[800px] mt-4 border border-gray-300 mx-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Patient Name</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id}>
                <td className="border px-4 py-2">{appt.patientName}</td>
                <td className="border px-4 py-2">{appt.date}</td>
                <td className="border px-4 py-2">{appt.slot}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DoctorDashboard;
