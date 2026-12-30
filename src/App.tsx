import { MotionConfig } from 'framer-motion'
import { Dashboard } from './components/ui/Dashboard'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Dashboard />
    </MotionConfig>
  )
}
