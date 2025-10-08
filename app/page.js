"use client"

import { useState } from "react"

export default function Home() {
  const [form, setForm] = useState({
    gender: "Female",
    age: 30,
    sleepDuration: 6.92,
    qualityOfSleep: 8,
    caffeineIntakeMg: 4.0,
    stressLevel: 6,
    bloodPressure: "117/87",
    heartRate: 70,
  })

  const [result, setResult] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    setResult("")

    try {
      // Convert Gender to numeric encoding
      const genderMap = { Female: 0, Male: 1, Other: 2 }

      // Extract Systolic BP
      const systolicBP = parseInt(form.bloodPressure.split("/")[0], 10) || 0

      // Prepare payload for backend
      const payload = {
        Age: parseFloat(form.age),
        Gender_encoded: genderMap[form.gender],
        "Sleep Duration": parseFloat(form.sleepDuration),
        "Quality of Sleep": parseFloat(form.qualityOfSleep),
        "Caffeine Intake (mg)": parseFloat(form.caffeineIntakeMg),
        "Stress Level": parseFloat(form.stressLevel),
        Systolic_BP: systolicBP,
        "Heart Rate": parseInt(form.heartRate, 10),
      }

      const response = await fetch(
        "https://ml-project-backend-arv8.onrender.com/predict",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      )

      const data = await response.json()
      setResult(data.prediction || data.error || "No prediction received.")
    } catch (err) {
      setError("⚠️ Failed to connect to backend.")
      console.log(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-2">
          🛌 Sleep Health Predictor
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Enter your details to predict your sleep health using the Random Forest Model.
        </p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Gender */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Age */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter Age"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Sleep Duration */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Sleep Duration (hours)</label>
            <input
              type="number"
              step="0.01"
              name="sleepDuration"
              value={form.sleepDuration}
              onChange={handleChange}
              placeholder="Enter Sleep Duration"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Quality of Sleep */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Quality of Sleep (1-10)</label>
            <input
              type="number"
              step="0.1"
              name="qualityOfSleep"
              value={form.qualityOfSleep}
              onChange={handleChange}
              placeholder="Enter Quality of Sleep"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Caffeine Intake */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Caffeine Intake (mg)</label>
            <input
              type="number"
              step="0.1"
              name="caffeineIntakeMg"
              value={form.caffeineIntakeMg}
              onChange={handleChange}
              placeholder="Enter Caffeine Intake"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Stress Level */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Stress Level (1-10)</label>
            <input
              type="number"
              step="0.1"
              name="stressLevel"
              value={form.stressLevel}
              onChange={handleChange}
              placeholder="Enter Stress Level"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Blood Pressure */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Blood Pressure (Systolic/Diastolic)</label>
            <input
              type="text"
              name="bloodPressure"
              value={form.bloodPressure}
              onChange={handleChange}
              placeholder="117/87"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Heart Rate */}
          <div className="flex flex-col">
            <label className="font-medium text-gray-900 mb-1">Heart Rate</label>
            <input
              type="number"
              name="heartRate"
              value={form.heartRate}
              onChange={handleChange}
              placeholder="Enter Heart Rate"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="col-span-2 mt-6 flex justify-center">
            <button
              type="submit"
              disabled={busy}
              className={`px-6 py-2 rounded-lg text-white font-semibold ${
                busy ? "bg-indigo-300 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {busy ? "Predicting…" : "Predict"}
            </button>
          </div>
        </form>

        {busy && <div className="mt-6 text-center text-gray-500 animate-pulse">Processing your data...</div>}

        {error && (
          <div className="mt-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {result && !busy && !error && (
          <div className="mt-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
            <h2 className="font-semibold text-lg">Prediction Result:</h2>
            <p className="mt-1 text-gray-800">{result}</p>
          </div>
        )}
      </div>
    </div>
  )
}
