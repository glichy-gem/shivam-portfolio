export const skillsData = [
  {
    id: 1,
    category: "Programming Languages",
    icon: "💻",
    description: "Core programming languages for development and AI/ML",
    skills: [
      { name: "Python", level: 95, icon: "🐍" },
      { name: "C++", level: 85, icon: "⚡" },
      { name: "SQL", level: 90, icon: "🗄️" },
      { name: "JavaScript", level: 80, icon: "🟨" },
      { name: "Java", level: 75, icon: "☕" },
      { name: "R", level: 70, icon: "📊" }
    ]
  },
  {
    id: 2,
    category: "AI/ML & Data Science",
    icon: "🤖",
    description: "Artificial Intelligence, Machine Learning, and Data Science expertise",
    skills: [
      { name: "LLMs", level: 95, icon: "🧠" },
      { name: "RAG", level: 90, icon: "🔍" },
      { name: "NLP", level: 90, icon: "💬" },
      { name: "OCR", level: 85, icon: "👁️" },
      { name: "Computer Vision", level: 80, icon: "📷" },
      { name: "Deep Learning", level: 85, icon: "🔬" },
      { name: "Machine Learning", level: 90, icon: "📈" },
      { name: "Data Analysis", level: 88, icon: "📊" }
    ]
  },
  {
    id: 3,
    category: "Data Engineering",
    icon: "⚙️",
    description: "Data pipeline development and cloud data platforms",
    skills: [
      { name: "Databricks", level: 90, icon: "🔷" },
      { name: "Azure Data Factory", level: 85, icon: "🏭" },
      { name: "Synapse", level: 80, icon: "🔗" },
      { name: "Spark", level: 85, icon: "⚡" },
      { name: "Kafka", level: 75, icon: "🌊" },
      { name: "ETL/ELT", level: 90, icon: "🔄" },
      { name: "Data Pipelines", level: 88, icon: "🛠️" },
      { name: "Data Warehousing", level: 82, icon: "🏪" }
    ]
  },
  {
    id: 4,
    category: "Cloud Platforms",
    icon: "☁️",
    description: "Cloud computing and deployment platforms",
    skills: [
      { name: "Azure", level: 90, icon: "🔵" },
      { name: "AWS", level: 80, icon: "🟠" },
      { name: "Docker", level: 85, icon: "🐳" },
      { name: "Kubernetes", level: 75, icon: "⚓" },
      { name: "Azure Cognitive Search", level: 88, icon: "🔍" },
      { name: "Azure ML", level: 85, icon: "🧪" },
      { name: "Azure Functions", level: 80, icon: "⚡" },
      { name: "Serverless", level: 82, icon: "🚀" }
    ]
  },
  {
    id: 5,
    category: "Visualization & Analytics",
    icon: "📊",
    description: "Data visualization and business intelligence tools",
    skills: [
      { name: "Kibana", level: 85, icon: "📈" },
      { name: "Streamlit", level: 90, icon: "🌊" },
      { name: "OpenSearch Dashboards", level: 80, icon: "🔍" },
      { name: "Power BI", level: 75, icon: "💡" },
      { name: "Matplotlib", level: 85, icon: "📊" },
      { name: "Seaborn", level: 80, icon: "🎨" },
      { name: "Plotly", level: 78, icon: "📉" },
      { name: "Tableau", level: 70, icon: "📋" }
    ]
  },
  {
    id: 6,
    category: "Tools & Frameworks",
    icon: "🛠️",
    description: "Development tools, frameworks, and libraries",
    skills: [
      { name: "Git", level: 90, icon: "🌿" },
      { name: "FastAPI", level: 85, icon: "⚡" },
      { name: "Flask", level: 80, icon: "🌶️" },
      { name: "React", level: 75, icon: "⚛️" },
      { name: "TensorFlow", level: 85, icon: "🔢" },
      { name: "PyTorch", level: 80, icon: "🔥" },
      { name: "Pandas", level: 90, icon: "🐼" },
      { name: "NumPy", level: 88, icon: "🔢" },
      { name: "Scikit-learn", level: 85, icon: "🤖" },
      { name: "OpenCV", level: 80, icon: "👁️" }
    ]
  }
];

export const proficiencyLevels = {
  95: { label: "Expert", color: "text-green-600 dark:text-green-400" },
  90: { label: "Advanced", color: "text-blue-600 dark:text-blue-400" },
  85: { label: "Proficient", color: "text-indigo-600 dark:text-indigo-400" },
  80: { label: "Intermediate", color: "text-purple-600 dark:text-purple-400" },
  75: { label: "Competent", color: "text-orange-600 dark:text-orange-400" },
  70: { label: "Familiar", color: "text-yellow-600 dark:text-yellow-400" }
};
