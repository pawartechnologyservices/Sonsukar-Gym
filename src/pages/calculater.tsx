"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function Calculators() {
  const [openCard, setOpenCard] = useState<string | null>(null);

  // Calculator states
  const [caloriesData, setCaloriesData] = useState<{
    bmr: number;
    maintenance: number;
    goalCalories: number;
    protein: number;
    carbs: number;
    fats: number;
    goalResponse: string;
  } | null>(null);

  const [maxHeartRate, setMaxHeartRate] = useState<number | null>(null);
  const [targetHeartRate, setTargetHeartRate] = useState<number | null>(null);
  const [vo2max, setVo2max] = useState<number | null>(null);
  const [oneRepMax, setOneRepMax] = useState<number | null>(null);

  // Input states for all calculators
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState("1.2");
  const [goal, setGoal] = useState("maintain");

  // Maximum Heart Rate Inputs
  const [mhrAge, setMhrAge] = useState("");
  const [mhrGender, setMhrGender] = useState("male");

  // Target Heart Rate Inputs
  const [thrMaxHr, setThrMaxHr] = useState("");
  const [thrRestHr, setThrRestHr] = useState("");
  const [thrIntensity, setThrIntensity] = useState("");

  // VO2 Max Inputs
  const [vo2Pulse, setVo2Pulse] = useState("");
  const [vo2Gender, setVo2Gender] = useState("male");

  // One Rep Max Inputs
  const [weightLifted, setWeightLifted] = useState("");
  const [reps, setReps] = useState("");

  // 🍽️ Calories Calculator with Enhanced Results
  const calculateCalories = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    const act = parseFloat(activity);
    if (!w || !h || !a) return alert("Please fill all fields!");

    // Basal Metabolic Rate (Mifflin-St Jeor)
    const bmr = Math.round(
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161
    );

    const maintenanceCalories = Math.round(bmr * act);
    let goalCalories = maintenanceCalories;
    let goalResponse = "";

    switch (goal) {
      case "maintain":
        goalCalories = maintenanceCalories;
        goalResponse = "Maintain your current weight with consistent calorie intake.";
        break;
      case "gain":
        goalCalories = maintenanceCalories + 300;
        goalResponse = "Gain 0.5kg per week with a 500 calorie surplus.";
        break;
      case "loss":
        goalCalories = Math.max(maintenanceCalories - 300, 1200);
        goalResponse = "Lose 0.5kg per week with a 500 calorie deficit.";
        break;
    }

    // Macronutrient breakdown
    const proteinCal = goalCalories * 0.3;
    const carbsCal = goalCalories * 0.5;
    const fatCal = goalCalories * 0.2;
    const protein = Math.round(proteinCal / 4);
    const carbs = Math.round(carbsCal / 4);
    const fats = Math.round(fatCal / 9);

    setCaloriesData({
      bmr,
      maintenance: maintenanceCalories,
      goalCalories,
      protein,
      carbs,
      fats,
      goalResponse,
    });
  };

  // ❤️ Maximum Heart Rate Calculator (Based on screenshot)
  const calculateMaxHeartRate = () => {
    const age = parseFloat(mhrAge);
    if (!age) return alert("Please enter your age!");

    // Using the standard 220 - age formula
    let maxHR = 214 - age;
    
    // Gender adjustment (males typically have slightly lower max HR)
    if (mhrGender === "female") {
      maxHR = 208 - age; // Alternative formula for females
    }

    setMaxHeartRate(Math.round(maxHR));
  };

  // 💓 Target Heart Rate Calculator (Based on screenshot - Karvonen Formula)
  const calculateTargetHeartRate = () => {
    const maxHR = parseFloat(thrMaxHr);
    const restHR = parseFloat(thrRestHr);
    const intensity = parseFloat(thrIntensity);

    if (!maxHR || !restHR || !intensity) return alert("Please fill all fields!");
    if (intensity < 50 || intensity > 95) return alert("Intensity should be between 50-95%");

    // Karvonen Formula: Target HR = ((Max HR - Resting HR) × Intensity) + Resting HR
    const targetHR = ((maxHR - restHR) * (intensity / 100)) + restHR;

    setTargetHeartRate(Math.round(targetHR));
  };

  // 💨 VO2 Max Calculator (Based on screenshot)
  const calculateVO2 = () => {
    const pulse = parseFloat(vo2Pulse);
    if (!pulse) return alert("Please enter pulse rate!");

    // Using a simplified VO2 Max estimation formula based on heart rate
    // This is a common estimation: VO2max = 15.3 × (Max HR / Resting HR)
    // Since we only have current pulse, we'll use an alternative formula
    
    let vo2maxEstimate;
    if (vo2Gender === "male") {
      // Formula for males based on pulse rate
      vo2maxEstimate = 111.33 - (0.42 * pulse);
    } else {
      // Formula for females based on pulse rate
      vo2maxEstimate = 65.81 - (0.1847 * pulse);
    }

    setVo2max(Math.round(vo2maxEstimate * 10) / 10); // Round to 1 decimal place
  };

  // 💪 One Rep Max Calculator
  const calculate1RM = () => {
    const w = parseFloat(weightLifted);
    const r = parseFloat(reps);
    if (!w || !r) return alert("Fill both fields!");
    setOneRepMax(Math.round(w * (1 + r / 32)));
  };

  const calculators = [
    { id: "calories", title: "Calories Calculator" },
    { id: "maxHeartRate", title: "Maximum Heart Rate" },
    { id: "targetHeartRate", title: "Target Heart Rate" },
    { id: "vo2max", title: "VO₂ Max Calculator" },
    { id: "oneRepMax", title: "One Rep Max" },
  ];

  return (
    <motion.div
      id="calculater"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-black text-white flex flex-col items-center py-12 px-4 relative overflow-hidden"
    >
      {/* Glowing Backgrounds */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[500px] h-[500px] bg-[#7b2ff7]/25 rounded-full blur-[200px] top-10 left-10 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-[#f107a3]/25 rounded-full blur-[200px] bottom-10 right-10 animate-pulse"></div>
      </div>

      {/* Title */}
      <motion.div
        className="relative w-full flex justify-center items-center mb-12"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Button
          onClick={() => (window.location.href = "/")}
          className="fixed md:absolute bottom-5 left-5 md:bottom-auto md:left-10 md:top-5 bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white text-white font-medium rounded-full hover:opacity-90 transition-all shadow-lg flex items-center justify-center w-12 h-12 md:w-auto md:h-auto md:px-4 md:py-2"
        >
          <ArrowLeft className="block md:hidden w-5 h-5" />
          <span className="hidden md:inline">Back Home</span>
        </Button>

        <h1 className="text-5xl font-extrabold text-center bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white bg-clip-text text-transparent">
          Fitness Calculators
        </h1>
      </motion.div>

      {/* Calculator Cards */}
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
        {calculators.map((calc, i) => (
          <motion.div
            key={calc.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="bg-[#0a0a0a]/80 border border-[#7b2ff7]/20 rounded-2xl shadow-[#00B4D8] p-6 hover:shadow-[#00B4D8] transition-all duration-300">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold tracking-wide text-[#00B4D8]">
                  {calc.title}
                </h2>
                <Button
                  onClick={() => setOpenCard(calc.id)}
                  className="bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white text-white font-medium px-4 py-2 rounded-full hover:opacity-90 transition-all"
                >
                  Open
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {openCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0a0a0a]/90 border border-[#7b2ff7]/20 rounded-2xl shadow-xl p-6 max-w-lg w-full"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold tracking-wide text-[#00B4D8]">
                  {calculators.find((c) => c.id === openCard)?.title}
                </h2>
                <Button
                  onClick={() => setOpenCard(null)}
                  className="bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white text-white font-medium px-4 py-2 rounded-full hover:opacity-90 transition-all"
                >
                  Close
                </Button>
              </div>

              {/* Calculator Content */}
              <div className="space-y-4">
                {/* 🍽️ Enhanced Calories Calculator */}
                {openCard === "calories" && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      />
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Height (cm)"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      />
                      <input
                        type="number"
                        placeholder="Weight (kg)"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      />
                      <select
                        value={activity}
                        onChange={(e) => setActivity(e.target.value)}
                        className="col-span-2 bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      >
                        <option value="1.2">Sedentary(Beginner)</option>
                        <option value="1.30">Moderately active(Intermediate)</option>
                        <option value="1.500">Active(Advance)</option>
                        <option value="1.7">Extra active(Super advance/Bodybuilding)</option>
                      </select>
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="col-span-2 bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      >
                        <option value="maintain">Maintain Weight</option>
                        <option value="gain">Gain Weight</option>
                        <option value="loss">Lose Weight</option>
                      </select>
                    </div>

                    <Button
                      onClick={calculateCalories}
                      className="w-full bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white rounded-full"
                    >
                      Calculate
                    </Button>

                    {caloriesData && (
                      <div className="text-center mt-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-black/50 border border-[#00B4D8]/30 rounded-xl p-3 text-center">
                            <p className="text-xs text-gray-400">BMR</p>
                            <p className="text-lg font-bold text-[#00B4D8]">{caloriesData.bmr} cal</p>
                          </div>
                          <div className="bg-black/50 border border-[#7b2ff7]/30 rounded-xl p-3 text-center">
                            <p className="text-xs text-gray-400">Maintenance</p>
                            <p className="text-lg font-bold text-[#7b2ff7]">{caloriesData.maintenance} cal</p>
                          </div>
                        </div>

                        <div className="bg-black/50 border border-[#00D4AA]/30 rounded-xl p-4">
                          <p className="text-[#00D4AA] text-sm">
                            {caloriesData.goalResponse}
                          </p>
                          <p className="text-xl font-bold text-white mt-2">
                            {caloriesData.goalCalories} calories/day
                          </p>
                        </div>

                        <div className="bg-black/50 border border-[#f107a3]/30 rounded-xl p-4 text-left">
                          <h3 className="text-lg font-semibold text-[#f107a3] mb-3 text-center">
                            Macronutrient Breakdown
                          </h3>
                          <div className="space-y-2 text-gray-300">
                            <div className="flex justify-between items-center">
                              <span>Protein (g):</span>
                              <span className="font-bold text-white">{caloriesData.protein}g</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Carbohydrates (g):</span>
                              <span className="font-bold text-white">{caloriesData.carbs}g</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Fats (g):</span>
                              <span className="font-bold text-white">{caloriesData.fats}g</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* ❤️ Maximum Heart Rate Calculator (Based on screenshot) */}
                {openCard === "maxHeartRate" && (
                  <>
                    <div className="space-y-4">
                      <input
                        type="number"
                        placeholder="Age"
                        value={mhrAge}
                        onChange={(e) => setMhrAge(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      />
                      <select
                        value={mhrGender}
                        onChange={(e) => setMhrGender(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    
                    <Button
                      onClick={calculateMaxHeartRate}
                      className="w-full bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white rounded-full"
                    >
                      Calculate
                    </Button>
                    
                    {maxHeartRate && (
                      <div className="text-center mt-4 space-y-4">
                        <div className="bg-black/50 border border-[#7b2ff7]/30 rounded-xl p-4">
                          <p className="text-sm text-gray-400">Maximum Heart Rate</p>
                          <p className="text-3xl font-bold text-[#7b2ff7]">{maxHeartRate} BPM</p>
                        </div>
                        <div className="bg-black/50 border border-gray-700 rounded-xl p-4 text-left">
                          <p className="text-sm text-gray-400">
                            Your maximum heart rate is the highest number of beats per minute your heart can achieve during maximum physical exertion.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* 💓 Target Heart Rate Calculator (Based on screenshot) */}
                {openCard === "targetHeartRate" && (
                  <>
                    <div className="space-y-4">
                      <input
                        type="number"
                        placeholder="Maximum Heart Rate (bpm)"
                        value={thrMaxHr}
                        onChange={(e) => setThrMaxHr(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      />
                      <input
                        type="number"
                        placeholder="Resting Heart Rate (bpm)"
                        value={thrRestHr}
                        onChange={(e) => setThrRestHr(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      />
                      <input
                        type="number"
                        placeholder="Exercise Intensity (%)"
                        value={thrIntensity}
                        onChange={(e) => setThrIntensity(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      />
                    </div>
                    
                    <Button
                      onClick={calculateTargetHeartRate}
                      className="w-full bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white rounded-full"
                    >
                      Calculate
                    </Button>
                    
                    {targetHeartRate && (
                      <div className="text-center mt-4 space-y-4">
                        <div className="bg-black/50 border border-[#00D4AA]/30 rounded-xl p-4">
                          <p className="text-sm text-gray-400">Target Heart Rate</p>
                          <p className="text-3xl font-bold text-[#00D4AA]">{targetHeartRate} BPM</p>
                        </div>
                        <div className="bg-black/50 border border-gray-700 rounded-xl p-4 text-left">
                          <p className="text-sm text-gray-400">
                            This is your ideal heart rate for training at {thrIntensity}% intensity using the Karvonen formula.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* 💨 VO2 Max Calculator (Based on screenshot) */}
                {openCard === "vo2max" && (
                  <>
                    <div className="space-y-4">
                      <input
                        type="number"
                        placeholder="Pulse Rate (beats/min)"
                        value={vo2Pulse}
                        onChange={(e) => setVo2Pulse(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      />
                      <select
                        value={vo2Gender}
                        onChange={(e) => setVo2Gender(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md w-full"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    
                    <Button
                      onClick={calculateVO2}
                      className="w-full bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white rounded-full"
                    >
                      Calculate
                    </Button>
                    
                    {vo2max && (
                      <div className="text-center mt-4 space-y-4">
                        <div className="bg-black/50 border border-[#f107a3]/30 rounded-xl p-4">
                          <p className="text-sm text-gray-400">VO₂ Max Score</p>
                          <p className="text-3xl font-bold text-[#f107a3]">{vo2max}</p>
                        </div>
                        <div className="bg-black/50 border border-gray-700 rounded-xl p-4 text-left">
                          <p className="text-sm text-gray-400">
                            VO₂ Max measures your maximum oxygen consumption during intense exercise. Higher scores indicate better cardiovascular fitness.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* 💪 One Rep Max Calculator */}
                {openCard === "oneRepMax" && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="number"
                        placeholder="Weight (kg)"
                        value={weightLifted}
                        onChange={(e) => setWeightLifted(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      />
                      <input
                        type="number"
                        placeholder="Reps"
                        value={reps}
                        onChange={(e) => setReps(e.target.value)}
                        className="bg-black border border-gray-700 text-gray-200 px-3 py-2 rounded-md"
                      />
                    </div>
                    <Button
                      onClick={calculate1RM}
                      className="w-full bg-gradient-to-t from-[#00B4D8] via-[#00B4D8] to-white rounded-full"
                    >
                      Calculate
                    </Button>
                    {oneRepMax && (
                      <div className="text-center mt-4 space-y-4">
                        <div className="bg-black/50 border border-[#00B4D8]/30 rounded-xl p-4">
                          <p className="text-sm text-gray-400">One Rep Max</p>
                          <p className="text-3xl font-bold text-[#00B4D8]">{oneRepMax} kg</p>
                        </div>
                        <div className="bg-black/50 border border-gray-700 rounded-xl p-4 text-left">
                          <p className="text-sm text-gray-400">
                            This is the maximum weight you can lift for one repetition. Use this to plan your strength training program.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}