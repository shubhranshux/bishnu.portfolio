import ProjectLayout from '../../components/ProjectLayout.jsx'

export default function DiaPredictPage() {
  return (
    <ProjectLayout
      title="DiaPredict"
      year="2023"
      liveUrl="https://diapredict.vercel.app"
      githubUrl="https://github.com/bishnu-prasad/DiaPredict"
      imageSrc="/projects/DiaPredict.png"
      imageAlt="DiaPredict — diabetes prediction interface"
      overview="DiaPredict is a machine learning-based diabetes prediction system that evaluates key clinical markers to assess a patient's diabetes risk. Built with a clean, accessible interface, it delivers fast, reliable predictions to empower informed healthcare decisions."
      technologies={[
        'Python (Scikit-learn, Pandas, NumPy)',
        'FastAPI (Backend API)',
        'React / Next.js',
        'Tailwind CSS',
        'Machine Learning',
        'REST API Integration',
      ]}
      features={[
        'AI-powered diabetes risk prediction system',
        'Conversational chat-based assessment interface',
        'Step-by-step guided user input',
        'Real-time prediction using trained ML model',
        'Clinical input validation (Age, BMI, HbA1c, Glucose)',
        'Instant risk classification (Low / Moderate / High)',
        'Modern SaaS-style UI with smooth UX',
      ]}
      themeColor="#1d4ed8"
    />
  )
}
