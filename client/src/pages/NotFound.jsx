import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-[80vh] flex flex-col items-center justify-center text-center"
    >
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <p className="text-2xl text-gray-600 mb-8">Page Not Found</p>
      <p className="text-gray-500 mb-8 max-w-md">
        Sorry, the page you're looking for doesn't exist. Please check the URL and try again.
      </p>
      <button
        onClick={() => navigate('/')}
        className="bg-gradient-to-r from-teal-500 to-orange-400 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-all"
      >
        Go to Home
      </button>
    </motion.div>
  )
}

export default NotFound
