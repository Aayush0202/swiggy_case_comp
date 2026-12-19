export type MealPeriod = 'breakfast' | 'lunch' | 'dinner'

export function getMealPeriod(date: Date = new Date()): MealPeriod {
  const hour = date.getHours()
  if (hour >= 6 && hour < 11) return 'breakfast'
  if (hour >= 11 && hour < 16) return 'lunch'
  return 'dinner'
}

export function getTimeAwareHomeBanner(date: Date = new Date()): {
  period: MealPeriod
  headline: string
  subtext: string
  cta: string
} {
  const period = getMealPeriod(date)
  if (period === 'breakfast') {
    return {
      period,
      headline: 'Missed breakfast? Hot meal in 15 mins',
      subtext: 'Instant poha, upma & hostel breakfast combos ready before 9 AM lecture.',
      cta: 'Fix Breakfast',
    }
  }
  if (period === 'lunch') {
    return {
      period,
      headline: 'Skipped lunch? Full meals under ₹99',
      subtext: 'Hot dal-rice bowls, smart saver kits & budget campus thalis.',
      cta: 'Grab Lunch',
    }
  }
  return {
    period,
    headline: 'Missed dinner? Late-night meals, delivered fast',
    subtext: '3-min hot bowls & late-night hostel fuel delivered to your gate.',
    cta: 'Order Dinner',
  }
}

export function getStudentGreeting(name: string, date: Date = new Date()): string {
  const first = (name || 'Buddy').split(' ')[0]
  const period = getMealPeriod(date)
  if (period === 'breakfast') return `Hey ${first}, missed breakfast? Let's fix that.`
  if (period === 'lunch') return `Hey ${first}, missed lunch? Let's fix that.`
  return `Hey ${first}, missed dinner? Let's fix that.`
}

