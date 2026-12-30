import { Volume2, VolumeX } from 'lucide-react'
import { IconButton } from '../ui/IconButton'

export function SoundToggle({ muted, onToggle }: { muted: boolean; onToggle: () => void }) {
  return (
    <IconButton label={muted ? 'Unmute sound' : 'Mute sound'} pressed={!muted} onClick={onToggle}>
      {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </IconButton>
  )
}
