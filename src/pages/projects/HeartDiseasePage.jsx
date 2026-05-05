import ProjectLayout from '../../components/ProjectLayout.jsx'

export default function HeartDiseasePage() {
  return (
    <ProjectLayout
      title="CardioPredict"
      year="2024"
      liveUrl="https://cardio-predict-ten.vercel.app"
      githubUrl="https://github.com/bishnu-prasad/CardioPredict"
      imageSrc="/projects/heart-disease.png"
      imageAlt="CardioPredict — heart disease prediction interface"
      overview="CardioPredict is a machine learning-based heart disease risk prediction system that leverages clinical data to assess a patient's cardiovascular risk. Designed with a clean healthcare-focused UI, it provides instant, interpretable predictions to support better health decisions."
      technologies={[
        'Python (Machine Learning – Scikit-learn)',
        'FastAPI (High-performance backend API)',
        'React.js (Frontend UI development)',
        'Tailwind CSS (Modern responsive styling)',
        'REST API Integration (Seamless frontend-backend communication)',
        'Deployment (Vercel for frontend, Render for backend)',
      ]}
      features={[
        'Real-time heart disease risk prediction',
        'Interactive clinical input form with validation',
        'Probability-based risk classification (Low / Moderate / High)',
        'Explainable insights based on input parameters',
        'Feature importance visualization to highlight key risk factors',
        'Clean and responsive UI optimized for healthcare professionals and patients',
      ]}
      themeColor="#dc2626"
    />
  )
}
