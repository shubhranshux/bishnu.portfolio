import ProjectLayout from '../../components/ProjectLayout.jsx'

export default function VeloraPage() {
  return (
    <ProjectLayout
      title="Velora"
      year="2024"
      liveUrl="https://velora-ten-gules.vercel.app/dashboard"
      githubUrl="https://github.com/bishnu-prasad/-Velora"
      imageSrc="/projects/velora.png"
      imageAlt="Velora — AI-powered expense tracking dashboard"
      overview="A smart AI-powered expense tracking app designed for modern users. Velora provides real-time insights, category-wise breakdowns, and a beautifully clean dashboard to help you understand where your money goes."
      technologies={['React.js', 'Tailwind CSS', 'FastAPI', 'REST APIs', 'MongoDB Atlas', 'python', 'scikit-learn']}
      features={[
        'Real-time expense tracking',
        'Category-wise insights',
        'Secure user authentication',
        'Clean and intuitive dashboard UI',
        'Fast and responsive performance',
        'Ml-based expense categorization',
        'Predictive spending analysis',
      ]}
      themeColor="#22c55e"
    />
  )
}
