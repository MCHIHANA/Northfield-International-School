import { motion } from 'framer-motion'

function Reveal({ children, className = '', delay = 0, y = 24 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.21, 1, 0.32, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
