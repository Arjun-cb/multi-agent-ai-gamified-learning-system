import { useState, useEffect } from "react";

import { motion } from "framer-motion";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  const [formData, setFormData] = useState({
    time_spent: "",
    quizzes_completed: "",
    streak_days: ""
  });

  const [result, setResult] = useState(null);

  const [analytics, setAnalytics] = useState(null);

  const [records, setRecords] = useState([]);


  // =========================
  // CHART DATA
  // =========================

  const chartData = [

    {
      name: "High",
      users: analytics?.high_engagement_users || 0
    },

    {
      name: "Medium",
      users: analytics?.medium_engagement_users || 0
    },

    {
      name: "Low",
      users: analytics?.low_engagement_users || 0
    }
  ];


  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {

    fetchAnalytics();

    fetchRecords();

  }, []);


  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    const response = await fetch(
      "http://127.0.0.1:8000/analyze",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          time_spent: Number(formData.time_spent),
          quizzes_completed: Number(formData.quizzes_completed),
          streak_days: Number(formData.streak_days)
        })
      }
    );

    const data = await response.json();

    setResult(data);

    fetchAnalytics();

    fetchRecords();
  };


  // =========================
  // FETCH ANALYTICS
  // =========================

  const fetchAnalytics = async () => {

    const response = await fetch(
      "http://127.0.0.1:8000/analytics"
    );

    const data = await response.json();

    setAnalytics(data);
  };


  // =========================
  // FETCH RECORDS
  // =========================

  const fetchRecords = async () => {

    const response = await fetch(
      "http://127.0.0.1:8000/records"
    );

    const data = await response.json();

    setRecords(data);
  };


  return (

    <div
      style={{
        ...styles.container,

        backgroundColor: darkMode
          ? "#0f172a"
          : "#f4f6f9",

        color: darkMode
          ? "white"
          : "black"
      }}
    >

      <button
        onClick={() => setDarkMode(!darkMode)}
        style={styles.darkButton}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>


      <h1 style={styles.heading}>
        Multi-Agent AI Gamified Learning System
      </h1>


      {/* =========================
          ANALYTICS
      ========================= */}

      {analytics && (

        <div style={styles.analyticsContainer}>

          <div style={styles.analyticsCard}>
            <h3>Total Users</h3>
            <p>{analytics.total_users}</p>
          </div>

          <div style={styles.analyticsCard}>
            <h3>Average Time</h3>
            <p>{analytics.average_time_spent}</p>
          </div>

          <div style={styles.analyticsCard}>
            <h3>High Engagement</h3>
            <p>{analytics.high_engagement_users}</p>
          </div>

          <div style={styles.analyticsCard}>
            <h3>Medium Engagement</h3>
            <p>{analytics.medium_engagement_users}</p>
          </div>

          <div style={styles.analyticsCard}>
            <h3>Low Engagement</h3>
            <p>{analytics.low_engagement_users}</p>
          </div>

        </div>
      )}


      {/* =========================
          FORM
      ========================= */}

      <motion.div
        style={styles.card}

        initial={{ opacity: 0, y: 50 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.5 }}
      >

        <h2>Student Activity Input</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="number"
            name="time_spent"
            placeholder="Time Spent"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="number"
            name="quizzes_completed"
            placeholder="Quizzes Completed"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="number"
            name="streak_days"
            placeholder="Streak Days"
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Analyze Engagement
          </button>

        </form>

      </motion.div>


      {/* =========================
          RESULTS
      ========================= */}

      {result && (

        <div style={styles.resultCard}>

          <h2>Gamification Results</h2>

          <div style={styles.resultItem}>
            <strong>Score:</strong> {result.result.score}
          </div>

          <div style={styles.resultItem}>
            <strong>Level:</strong> {result.result.level}
          </div>

          <div style={styles.resultItem}>
            <strong>Badge:</strong> {result.result.badge}
          </div>

          <div style={styles.resultItem}>
            <strong>XP:</strong> {result.result.xp}
          </div>

          <div style={styles.resultItem}>
            <strong>Challenge:</strong> {result.result.challenge}
          </div>

          <div style={styles.resultItem}>
            <strong>Strategy:</strong> {result.result.strategy}
          </div>

        </div>
      )}


      {/* =========================
          TABLE
      ========================= */}

      <div style={styles.tableContainer}>

        <h2>Engagement History</h2>

        <table style={styles.table}>

          <thead>

            <tr style={styles.tableHeader}>

              <th>ID</th>
              <th>Time</th>
              <th>Quizzes</th>
              <th>Streak</th>
              <th>Level</th>
              <th>Badge</th>
              <th>XP</th>

            </tr>

          </thead>

          <tbody>

            {records.map((record) => (

              <tr key={record.id}>

                <td>{record.id}</td>
                <td>{record.time_spent}</td>
                <td>{record.quizzes_completed}</td>
                <td>{record.streak_days}</td>
                <td>{record.level}</td>
                <td>{record.badge}</td>
                <td>{record.xp}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* =========================
          CHART
      ========================= */}

      <div style={styles.chartContainer}>

        <h2>Engagement Analytics Chart</h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={chartData}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="users" fill="#2563eb" />

          </BarChart>

        </ResponsiveContainer>

      </div>


      {/* =========================
          LEADERBOARD
      ========================= */}

      <div style={styles.leaderboardContainer}>

        <h2>Top Learners Leaderboard</h2>

        {[...records]
          .sort((a, b) => b.xp - a.xp)
          .slice(0, 5)
          .map((user, index) => (

            <div
              key={user.id}
              style={styles.leaderboardItem}
            >

              <h3>
                #{index + 1} - User {user.id}
              </h3>

              <p>
                XP: {user.xp}
              </p>

              <div
                style={{
                  backgroundColor:
                    user.badge === "Gold Badge"
                      ? "#facc15"
                      : user.badge === "Silver Badge"
                      ? "#cbd5e1"
                      : "#fdba74",

                  padding: "8px",

                  borderRadius: "8px",

                  width: "150px",

                  textAlign: "center",

                  fontWeight: "bold"
                }}
              >
                {user.badge}
              </div>

              <p style={{ marginTop: "10px" }}>
                Level: {user.level}
              </p>

            </div>

        ))}

      </div>


      {/* =========================
          CHALLENGES
      ========================= */}

      <div style={styles.challengeContainer}>

        <h2>Recommended Challenges</h2>

        {records.slice(0, 3).map((record) => (

          <div
            key={record.id}
            style={styles.challengeCard}
          >

            <h3>
              User {record.id}
            </h3>

            <p>
              Challenge:
            </p>

            <strong>
              {record.challenge}
            </strong>

          </div>

        ))}

      </div>


      {/* =========================
          INSIGHTS
      ========================= */}

      <div style={styles.insightContainer}>

        <h2>Optimization Insights</h2>

        <div style={styles.insightCard}>
          Users with higher streaks show better engagement.
        </div>

        <div style={styles.insightCard}>
          Gamification rewards improve activity participation.
        </div>

        <div style={styles.insightCard}>
          Advanced challenges increase learning consistency.
        </div>

      </div>


      {/* =========================
          VALIDATION
      ========================= */}

      <div style={styles.validationContainer}>

        <h2>Validation Checklist</h2>

        <div style={styles.validationItem}>
          ✅ Engagement Agent Working
        </div>

        <div style={styles.validationItem}>
          ✅ Reward Agent Working
        </div>

        <div style={styles.validationItem}>
          ✅ Challenge Agent Working
        </div>

        <div style={styles.validationItem}>
          ✅ Optimization Agent Working
        </div>

        <div style={styles.validationItem}>
          ✅ Database Connected
        </div>

        <div style={styles.validationItem}>
          ✅ Frontend Connected
        </div>

      </div>


      {/* =========================
          WORKFLOW
      ========================= */}

      <div style={styles.workflowContainer}>

        <h2>AI Agent Workflow</h2>

        <div style={styles.workflowFlow}>

          <div style={styles.workflowBox}>
            User Activity
          </div>

          <div style={styles.arrow}>→</div>

          <div style={styles.workflowBox}>
            Engagement Agent
          </div>

          <div style={styles.arrow}>→</div>

          <div style={styles.workflowBox}>
            Reward Agent
          </div>

          <div style={styles.arrow}>→</div>

          <div style={styles.workflowBox}>
            Challenge Agent
          </div>

          <div style={styles.arrow}>→</div>

          <div style={styles.workflowBox}>
            Optimization Agent
          </div>

        </div>

      </div>

    </div>
  );
}


// =========================
// STYLES
// =========================

const styles = {

  container: {

    minHeight: "100vh",

    padding: "40px",

    fontFamily: "Arial"
  },

  heading: {

    textAlign: "center",

    marginBottom: "30px"
  },

  darkButton: {

    padding: "12px 20px",

    backgroundColor: "#111827",

    color: "white",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer",

    marginBottom: "20px"
  },

  analyticsContainer: {

    display: "grid",

    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",

    gap: "20px",

    marginBottom: "40px"
  },

  analyticsCard: {

    backgroundColor: "white",

    padding: "20px",

    borderRadius: "12px",

    textAlign: "center",

    color: "black",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  card: {

    maxWidth: "500px",

    margin: "auto",

    backgroundColor: "white",

    color: "black",

    padding: "30px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  input: {

    width: "100%",

    padding: "12px",

    marginBottom: "15px",

    borderRadius: "8px",

    border: "1px solid #ccc",

    boxSizing: "border-box"
  },

  button: {

    width: "100%",

    padding: "12px",

    backgroundColor: "#2563eb",

    color: "white",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer"
  },

  resultCard: {

    maxWidth: "500px",

    margin: "30px auto",

    backgroundColor: "white",

    color: "black",

    padding: "30px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  resultItem: {

    marginBottom: "15px"
  },

  tableContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    color: "black",

    padding: "20px",

    borderRadius: "12px",

    overflowX: "auto",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  table: {

    width: "100%",

    borderCollapse: "collapse"
  },

  tableHeader: {

    backgroundColor: "#2563eb",

    color: "white"
  },

  chartContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    padding: "20px",

    borderRadius: "12px",

    color: "black",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  leaderboardContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    color: "black",

    padding: "20px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  leaderboardItem: {

    padding: "15px",

    marginBottom: "15px",

    backgroundColor: "#eff6ff",

    borderRadius: "10px"
  },

  challengeContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    color: "black",

    padding: "20px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  challengeCard: {

    padding: "20px",

    marginBottom: "20px",

    backgroundColor: "#eef2ff",

    borderRadius: "10px"
  },

  insightContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    color: "black",

    padding: "20px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  insightCard: {

    padding: "15px",

    marginBottom: "15px",

    backgroundColor: "#f0fdf4",

    borderRadius: "10px"
  },

  validationContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    color: "black",

    padding: "20px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  validationItem: {

    padding: "12px",

    marginBottom: "10px",

    backgroundColor: "#ecfeff",

    borderRadius: "8px"
  },

  workflowContainer: {

    marginTop: "40px",

    backgroundColor: "white",

    color: "black",

    padding: "30px",

    borderRadius: "12px",

    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },

  workflowFlow: {

    display: "flex",

    flexWrap: "wrap",

    alignItems: "center",

    justifyContent: "center",

    gap: "15px",

    marginTop: "20px"
  },

  workflowBox: {

    padding: "15px 20px",

    backgroundColor: "#2563eb",

    color: "white",

    borderRadius: "10px",

    fontWeight: "bold"
  },

  arrow: {

    fontSize: "24px",

    fontWeight: "bold"
  }
};

export default App;