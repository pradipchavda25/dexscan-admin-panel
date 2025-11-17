import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Heading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getBoosts } from '@/data/mock-boosts'

export const metadata = {
  title: 'Token Boosts',
  description: 'Manage and monitor token boost campaigns across DEXScan platform.',
}

export default async function Boosts() {
  const boosts = await getBoosts()

  // Helper function to calculate time remaining
  const getTimeRemaining = (endDate, status) => {
    if (status === 'expired') return 'Expired'
    if (status === 'scheduled') return 'Scheduled'

    const now = new Date()
    const end = new Date(endDate)
    const diff = end - now
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <Heading>Token Boosts</Heading>
      </div>
      <Table className="mt-8 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Token</TableHeader>
            <TableHeader>Boost Type</TableHeader>
            <TableHeader>Position</TableHeader>
            <TableHeader>Duration</TableHeader>
            <TableHeader>Time Remaining</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader className="text-right">Payment</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {boosts.map((boost) => (
            <TableRow key={boost.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar src={boost.tokenLogo} className="size-6" />
                  <div>
                    <div className="font-medium">{boost.tokenName}</div>
                    <div className="text-xs text-zinc-500">{boost.tokenSymbol}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge color={
                  boost.boostType === 'top-trending' ? 'lime' :
                  boost.boostType === 'featured' ? 'sky' :
                  'zinc'
                }>
                  {boost.boostType === 'top-trending' ? 'Top Trending' :
                   boost.boostType === 'featured' ? 'Featured' :
                   'Promoted'}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <span className="text-sm font-semibold">{boost.position}</span>
                </div>
              </TableCell>
              <TableCell className="text-zinc-500">
                <div className="text-sm">
                  {formatDate(boost.startDate)} → {formatDate(boost.endDate)}
                </div>
              </TableCell>
              <TableCell className="font-medium">
                {getTimeRemaining(boost.endDate, boost.status)}
              </TableCell>
              <TableCell>
                <Badge color={
                  boost.status === 'active' ? 'lime' :
                  boost.status === 'scheduled' ? 'sky' :
                  'zinc'
                }>
                  {boost.status.charAt(0).toUpperCase() + boost.status.slice(1)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="font-semibold">${boost.paymentAmount}</div>
                <div className="text-xs text-zinc-500">{boost.paymentMethod}</div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
