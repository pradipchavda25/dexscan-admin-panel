import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Heading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getAds } from '@/data/mock-ads'

export const metadata = {
  title: 'Trending Ads',
  description: 'Monitor trending ad campaigns and performance metrics across networks.',
}

export default async function Ads() {
  const ads = await getAds()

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

  // Calculate CTR
  const calculateCTR = (clicks, impressions) => {
    if (!impressions || impressions === 0) return '0.00'
    return ((clicks / impressions) * 100).toFixed(2)
  }

  // Get network badge color
  const getNetworkColor = (network) => {
    switch(network) {
      case 'ethereum': return 'indigo'
      case 'base': return 'blue'
      case 'arbitrum': return 'cyan'
      default: return 'zinc'
    }
  }

  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <Heading>Trending Ads</Heading>
      </div>
      <Table className="mt-8 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Token</TableHeader>
            <TableHeader>Network</TableHeader>
            <TableHeader>Ad Slot</TableHeader>
            <TableHeader>Duration</TableHeader>
            <TableHeader>Performance</TableHeader>
            <TableHeader>Time Remaining</TableHeader>
            <TableHeader>Status</TableHeader>
            <TableHeader className="text-right">Payment</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {ads.map((ad) => (
            <TableRow key={ad.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar src={ad.tokenLogo} className="size-6" />
                  <div>
                    <div className="font-medium">{ad.tokenName}</div>
                    <div className="text-xs text-zinc-500">{ad.tokenSymbol}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge color={getNetworkColor(ad.network)}>
                  {ad.network.charAt(0).toUpperCase() + ad.network.slice(1)}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <span className="text-sm font-semibold">{ad.adSlot}</span>
                </div>
              </TableCell>
              <TableCell className="text-zinc-500">
                <div className="text-sm">
                  {formatDate(ad.startDate)} → {formatDate(ad.endDate)}
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div className="font-medium">{ad.impressions?.toLocaleString() || '0'} views</div>
                  <div className="text-xs text-zinc-500">
                    {ad.clicks?.toLocaleString() || '0'} clicks · {calculateCTR(ad.clicks, ad.impressions)}% CTR
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-medium">
                {getTimeRemaining(ad.endDate, ad.status)}
              </TableCell>
              <TableCell>
                <Badge color={
                  ad.status === 'active' ? 'lime' :
                  ad.status === 'scheduled' ? 'sky' :
                  'zinc'
                }>
                  {ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="font-semibold">${ad.paymentAmount}</div>
                <div className="text-xs text-zinc-500">{ad.paymentMethod}</div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
