import { useState } from "react"
import axios from "axios"

function App() {

  const [patient, setPatient] = useState("")
  const [doctor, setDoctor] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [appointmentdata, setAppointmentdata] = useState([])
  const [loading, setLoading] = useState(false)

  const today = new Date().toISOString().split("T")[0]

  const bookingData = { patient, doctor, date, time }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      await axios.post("http://localhost:5000/appointment", bookingData)

      alert("Appointment Booked Successfully")

      setPatient("")
      setDoctor("")
      setDate("")
      setTime("")

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/getallAppointment")
      setAppointmentdata(res.data.appointments)
    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id) => {
    try {

      await axios.delete(`http://localhost:5000/deleteAppointment/${id}`)

      setAppointmentdata(
        appointmentdata.filter((item) => item._id !== id)
      )

    } catch (error) {
      console.log(error)
    }
  }

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">

      {/* Title */}

      <h1 className="text-3xl font-semibold mb-8">
        Appointment Booking System
      </h1>

      {/* Booking Form */}

      <form
        onSubmit={handleSubmit}
        className="bg-white border shadow-sm p-6 w-full max-w-md flex flex-col gap-4"
      >

        <input
          type="text"
          placeholder="Patient Name"
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          className="border p-2 focus:outline-none focus:border-blue-500"
          required
        />

        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          className="border p-2 focus:outline-none focus:border-blue-500"
          required
        >
          <option value="">Select Doctor</option>
          <option value="Dr. Patil">Dr. Patil</option>
          <option value="Dr. Chavan">Dr. Chavan</option>
          <option value="Dr. Shinde">Dr. Shinde</option>
        </select>

        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="border p-2 focus:outline-none focus:border-blue-500"
          required
        >
          <option value="">Select Time</option>
          <option value="10 AM">10 AM</option>
          <option value="11 AM">11 AM</option>
          <option value="12 PM">12 PM</option>
        </select>

        <input
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 focus:outline-none focus:border-blue-500"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 hover:bg-blue-700 transition"
        >
          {loading ? "Submitting..." : "Book Appointment"}
        </button>

      </form>

      {/* Fetch Button */}

      <button
        onClick={fetchAppointments}
        className="mt-8 bg-black text-white px-5 py-2 hover:bg-gray-800 transition"
      >
        View Appointments
      </button>

      {/* Appointment Cards */}

      <div className="mt-10 w-full max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {appointmentdata.map((item) => (

          <div
            key={item._id}
            className="bg-white border shadow-sm p-5 flex flex-col justify-between h-44"
          >

            <div className="space-y-1">

              <p className="font-semibold text-gray-800">
                Patient: {item.patient}
              </p>

              <p className="font-medium">
                Doctor: {item.doctor}
              </p>

              <p className="text-sm text-gray-600">
                Date: {new Date(item.date).toLocaleDateString()}
              </p>

              <span className="text-xs bg-gray-100 px-2 py-1 w-fit">
                {item.time}
              </span>

            </div>

            <button
              onClick={() => handleDelete(item._id)}
              className="bg-red-500 text-white text-sm py-2 mt-3 hover:bg-red-600 transition"
            >
              Cancel Appointment
            </button>

          </div>

        ))}

      </div>

    </div>

  )
}

export default App