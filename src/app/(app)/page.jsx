import { Stat } from '@/app/stat'
import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getActiveBoosts, getExpiringBoosts } from '@/data/mock-boosts'
import { getActiveAds, getExpiringAds } from '@/data/mock-ads'
import { getEnhanced } from '@/data/mock-enhanced'
import { RocketLaunchIcon, MegaphoneIcon, StarIcon } from '@heroicons/react/20/solid'

export default async function Home() {
  const activeBoosts = await getActiveBoosts()
  const activeAds = await getActiveAds()
  const allEnhanced = await getEnhanced()
  const expiringBoosts = await getExpiringBoosts()
  const expiringAds = await getExpiringAds()

  // Calculate stats
  const thisMonthEnhanced = allEnhanced.filter(e => {
    const purchaseDate = new Date(e.purchaseDate)
    const now = new Date()
    return purchaseDate.getMonth() === now.getMonth() && purchaseDate.getFullYear() === now.getFullYear()
  }).length

  const totalRevenue = [
    ...activeBoosts.map(b => b.paymentAmount),
    ...activeAds.map(a => a.paymentAmount),
    ...allEnhanced.filter(e => e.status === 'live').map(e => e.paymentAmount)
  ].reduce((sum, amount) => sum + amount, 0)

  // Combine expiring items
  const expiringItems = [
    ...expiringBoosts.map(b => ({ ...b, type: 'boost' })),
    ...expiringAds.map(a => ({ ...a, type: 'ad' }))
  ].sort((a, b) => new Date(a.endDate) - new Date(b.endDate)).slice(0, 10)

  // Recent activity (last 15 purchases)
  const recentActivity = [
    ...activeBoosts.map(b => ({ ...b, type: 'boost', date: b.createdAt })),
    ...activeAds.map(a => ({ ...a, type: 'ad', date: a.createdAt })),
    ...allEnhanced.map(e => ({ ...e, type: 'enhanced', date: e.createdAt }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 15)

  // Calculate time remaining
  const getTimeRemaining = (endDate) => {
    const now = new Date()
    const end = new Date(endDate)
    const diff = end - now
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    return days > 0 ? `${days}d ${hours}h` : `${hours}h`
  }

  const getTimeAgo = (date) => {
    const now = new Date()
    const past = new Date(date)
    const diff = now - past
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)
    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    return 'Just now'
  }

  return (
    <>
      <Heading>DEXScan Monetization Dashboard</Heading>
      <Subheading className="mt-2">Internal Admin Panel</Subheading>

      <div className="mt-8">
        <Subheading>Overview</Subheading>
      </div>
      <div className="mt-4 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Active Token Boosts" value={activeBoosts.length.toString()} change="+12.5%" />
        <Stat title="Active Trending Ads" value={activeAds.length.toString()} change="+8.2%" />
        <Stat title="Enhanced Info Total" value={`${allEnhanced.length} (${thisMonthEnhanced} this month)`} change="+15.3%" />
        <Stat title="Monthly Revenue" value={`$${(totalRevenue / 1000).toFixed(1)}k`} change="+18.7%" />
      </div>

      <Subheading className="mt-14">Expiring Soon (Next 7 Days)</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Service Type</TableHeader>
            <TableHeader>Token</TableHeader>
            <TableHeader>Plan Details</TableHeader>
            <TableHeader>Expires In</TableHeader>
            <TableHeader>Urgency</TableHeader>
            <TableHeader>Amount</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {expiringItems.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Badge color={item.type === 'boost' ? 'lime' : 'sky'}>
                  {item.type === 'boost' ? 'Token Boost' : 'Trending Ad'}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar src={item.tokenLogo} className="size-6" />
                  <span className="font-medium">{item.tokenSymbol}</span>
                </div>
              </TableCell>
              <TableCell className="text-zinc-500">
                {item.type === 'boost'
                  ? `Position ${item.position} - ${item.boostType}`
                  : `Slot ${item.adSlot} - ${item.network}`
                }
              </TableCell>
              <TableCell className="font-medium">{getTimeRemaining(item.endDate)}</TableCell>
              <TableCell>
                {new Date(item.endDate) - new Date() < 2 * 24 * 60 * 60 * 1000 ? (
                  <Badge color="red">High</Badge>
                ) : (
                  <Badge color="yellow">Medium</Badge>
                )}
              </TableCell>
              <TableCell className="text-right">${item.paymentAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Subheading className="mt-14">Recent Activity</Subheading>
      <div className="mt-4 space-y-2">
        {recentActivity.map((activity, index) => (
          <div
            key={`${activity.type}-${activity.id}`}
            className="flex items-center gap-3 rounded-lg border border-zinc-950/10 bg-white p-3 dark:border-white/10 dark:bg-zinc-900"
          >
            <div className="flex-none">
              {activity.type === 'boost' && <RocketLaunchIcon className="h-5 w-5 text-lime-600" />}
              {activity.type === 'ad' && <MegaphoneIcon className="h-5 w-5 text-sky-600" />}
              {activity.type === 'enhanced' && <StarIcon className="h-5 w-5 text-amber-600" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="font-medium text-zinc-950 dark:text-white">{activity.tokenName}</span>
                <span className="text-sm text-zinc-500">purchased</span>
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {activity.type === 'boost' && 'Token Boost'}
                  {activity.type === 'ad' && 'Trending Ad'}
                  {activity.type === 'enhanced' && 'Enhanced Info'}
                </span>
              </div>
            </div>
            <div className="flex-none text-sm text-zinc-500">
              {getTimeAgo(activity.date)}
            </div>
            <div className="flex-none text-right font-semibold text-zinc-950 dark:text-white">
              ${activity.paymentAmount}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
