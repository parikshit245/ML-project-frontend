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

      // Map encoded prediction to disease labels
      const diseaseMap = {
        0: "Insomnia",
        1: "None",
        2: "Sleep Apnea"
      }

      const predictionLabel = diseaseMap[data.prediction] || data.prediction
      setResult(predictionLabel || data.error || "No prediction received.")
    } catch (err) {
      setError("⚠️ Failed to connect to backend.")
      console.log(err)
    } finally {
      setBusy(false)
    }
  }

  const backgroundStyle = `
    .animated-bg {
      background: linear-gradient(-45deg, #7c3aed, #1e40af, #3730a3, #581c87);
      background-size: 400% 400%;
      animation: moveBackground 15s ease infinite;
    }
    @keyframes moveBackground {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
  `

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: backgroundStyle }} />
      <div className="min-h-screen animated-bg flex justify-center items-center p-6">
      <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-8 w-full max-w-4xl border border-white/20">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🌙</div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Sleep Health Predictor
          </h1>
          <p className="text-gray-300 text-lg">
            Discover your sleep health insights with our AI-powered model
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              👤 Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Gender</label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                >
                  <option value="Female" className="text-black">Female</option>
                  <option value="Male" className="text-black">Male</option>
                  <option value="Other" className="text-black">Other</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Enter your age"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Sleep Metrics */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              🛌 Sleep Metrics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Sleep Duration (hours)</label>
                <input
                  type="number"
                  step="0.01"
                  name="sleepDuration"
                  value={form.sleepDuration}
                  onChange={handleChange}
                  placeholder="e.g., 7.5"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Quality of Sleep (1-10)</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="10"
                  name="qualityOfSleep"
                  value={form.qualityOfSleep}
                  onChange={handleChange}
                  placeholder="Rate 1-10"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Lifestyle Factors */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              ☕ Lifestyle Factors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Caffeine Intake (mg)</label>
                <input
                  type="number"
                  step="0.1"
                  name="caffeineIntakeMg"
                  value={form.caffeineIntakeMg}
                  onChange={handleChange}
                  placeholder="e.g., 50"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Stress Level (1-10)</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="10"
                  name="stressLevel"
                  value={form.stressLevel}
                  onChange={handleChange}
                  placeholder="Rate 1-10"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Health Metrics */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              ❤️ Health Metrics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Blood Pressure (Systolic/Diastolic)</label>
                <input
                  type="text"
                  name="bloodPressure"
                  value={form.bloodPressure}
                  onChange={handleChange}
                  placeholder="e.g., 120/80"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="font-medium text-gray-200 mb-2">Heart Rate (bpm)</label>
                <input
                  type="number"
                  name="heartRate"
                  value={form.heartRate}
                  onChange={handleChange}
                  placeholder="e.g., 70"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={busy}
              className={`px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-300 ${
                busy
                  ? "bg-purple-400 cursor-not-allowed opacity-50"
                  : "bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 shadow-lg hover:shadow-xl transform hover:scale-105"
              }`}
            >
              {busy ? "🔮 Analyzing..." : "✨ Get Prediction"}
            </button>
          </div>
        </form>

        {busy && (
          <div className="mt-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            <p className="text-gray-300 mt-2">Processing your sleep data...</p>
          </div>
        )}

        {error && (
          <div className="mt-8 bg-red-500/20 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl">
            <div className="flex items-center">
              <span className="text-2xl mr-3">⚠️</span>
              <div>
                <h3 className="font-semibold">Connection Error</h3>
                <p>{error}</p>
              </div>
            </div>
          </div>
        )}

        {result && !busy && !error && (
          <div className="mt-8 bg-green-500/20 border border-green-500/50 text-green-200 px-6 py-4 rounded-xl">
            <div className="flex items-center">
              <span className="text-2xl mr-3">🌟</span>
              <div>
                <h3 className="font-semibold text-lg">Your Sleep Health Prediction</h3>
                <p className="mt-2 text-white">{result}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  )
}
