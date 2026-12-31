import type { IconKey } from '../content/features'
import { BarChart, Broadcast, Car, Pound, Scale, Shield, Users } from './Icons'

export const featureIcons: Record<IconKey, typeof Car> = {
  car: Car,
  broadcast: Broadcast,
  users: Users,
  pound: Pound,
  shield: Shield,
  chart: BarChart,
  scale: Scale,
}
