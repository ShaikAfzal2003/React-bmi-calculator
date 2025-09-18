import React, { useState } from 'react';
import './app.css';

const solutions = {
  Underweight: {
    advice: "Consider a balanced diet with more calories and consult a healthcare provider.",
    food: "Eat calorie-dense foods like nuts, dried fruits, whole grains, dairy, and lean meats.",
    physical: "Focus on strength training and moderate exercise to build muscle mass."
  },
  Normal: {
    advice: "Great job! Maintain your healthy lifestyle.",
    food: "Continue eating a balanced diet with fruits, vegetables, lean proteins, and whole grains.",
    physical: "Stay active with regular aerobic and strength exercises."
  },
  Overweight: {
    advice: "Try regular exercise and a balanced diet. Consult a healthcare provider for guidance.",
    food: "Reduce intake of sugary drinks and processed foods. Eat more vegetables, fruits, and lean proteins.",
    physical: "Increase physical activity with daily walks, cycling, or swimming."
  },
  Obese: {
    advice: "Seek advice from a healthcare provider for a personalized plan to reduce weight safely.",
    food: "Follow a calorie-controlled diet rich in vegetables, whole grains, and lean proteins. Limit fats and sugars.",
    physical: "Start with low-impact exercises like walking or swimming. Gradually increase intensity as advised."
  }
};

const categoryColors = {
  Underweight: "#00bcd4", // blue
  Normal: "#4caf50",      // green
  Overweight: "#ff9800",  // orange
  Obese: "#f44336"        // red
};

const silhouettes = {
  Underweight: "https://img.icons8.com/ios-filled/100/00bcd4/person-male.png",
  Normal: "https://img.icons8.com/ios-filled/100/4caf50/person-male.png",
  Overweight: "https://img.icons8.com/ios-filled/100/ff9800/person-male.png",
  Obese: "https://img.icons8.com/ios-filled/100/f44336/person-male.png"
};

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [bmi, setBMI] = useState('');
  const [category, setCategory] = useState('');
  const [showResult, setShowResult] = useState(false);

  function handleLogin(e) {
    e.preventDefault();
    setLoggedIn(true);
    setLoginError('');
  }

  function calculateBMI() {
    if (!height || !weight) return;
    const h = height / 100;
    const bmiValue = weight / (h * h);
    setBMI(bmiValue.toFixed(2));
    let cat = '';
    if (bmiValue < 18.5) cat = 'Underweight';
    else if (bmiValue < 25) cat = 'Normal';
    else if (bmiValue < 30) cat = 'Overweight';
    else cat = 'Obese';
    setCategory(cat);
    setShowResult(true);
  }

  function reset() {
    setGender('');
    setHeight('');
    setWeight('');
    setAge('');
    setBMI('');
    setCategory('');
    setShowResult(false);
  }

  if (!loggedIn) {
    return (
      <div className="login-container">
        <h2 className="bmi-title">Login</h2>
        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button className="bmi-btn" type="submit">Login</button>
          {loginError && <p className="login-error">{loginError}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="bmi-app">
      <h1 className="bmi-title">BMI Calculator</h1>
      {!showResult ? (
        <div className="bmi-card">
          <div className="gender-select">
            <button
              className={gender === 'male' ? 'active' : ''}
              onClick={() => setGender('male')}
            >
              ♂ Male
            </button>
            <button
              className={gender === 'female' ? 'active' : ''}
              onClick={() => setGender('female')}
            >
              ♀ Female
            </button>
          </div>
          <div className="input-group">
            <label>Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={e => setHeight(e.target.value)}
              placeholder="e.g. 170"
            />
          </div>
          <div className="input-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              placeholder="e.g. 65"
            />
          </div>
          <div className="input-group">
            <label>Age</label>
            <input
              type="number"
              value={age}
              onChange={e => setAge(e.target.value)}
              placeholder="e.g. 29"
            />
          </div>
          <button className="bmi-btn" onClick={calculateBMI}>
            BMI
          </button>
        </div>
      ) : (
        <div
          className="bmi-result-card"
          style={{
            background: "#fff",
            color: "#222",
            border: `4px solid ${categoryColors[category]}`,
            boxShadow: `0 0 24px ${categoryColors[category]}55`
          }}
        >
          <div className="bmi-silhouette">
            <img
              src={silhouettes[category]}
              alt="Silhouette"
              style={{ width: 80, height: 120, marginBottom: 10 }}
            />
          </div>
          <div className="bmi-category-label" style={{
            background: categoryColors[category],
            color: "#fff",
            borderRadius: "8px",
            padding: "6px 16px",
            fontWeight: "bold",
            marginBottom: "10px"
          }}>
            {category}
            {category === "Underweight" && <span> &lt; 18.5</span>}
            {category === "Normal" && <span> 18.5 - 24.9</span>}
            {category === "Overweight" && <span> 25 - 29.9</span>}
            {category === "Obese" && <span> ≥ 30</span>}
          </div>
          <div className="bmi-circle" style={{ background: "#222", color: "#fff" }}>
            <span className="bmi-value">{bmi}</span>
          </div>
          <div className="bmi-details">
            <p>Height: {height} cm</p>
            <p>Weight: {weight} kg</p>
            <p>Age: {age}</p>
            <p>Gender: {gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : ''}</p>
          </div>
          <div className="bmi-solution" style={{ background: "#f5f5f5", color: "#222" }}>
            <strong>Solution:</strong>
            <p>{solutions[category].advice}</p>
            <strong>Food Diet:</strong>
            <p>{solutions[category].food}</p>
            <strong>Physical Activity:</strong>
            <p>{solutions[category].physical}</p>
          </div>
          <button className="bmi-btn" onClick={reset} style={{ background: categoryColors[category], color: "#fff" }}>
            Retry
          </button>
        </div>
      )}
    </div>
  );
}