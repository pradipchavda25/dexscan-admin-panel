import { Stat } from '@/app/stat'
import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Heading, Subheading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { getBoosts } from '@/data/mock-boosts'
import { getAds } from '@/data/mock-ads'
import { getEnhanced } from '@/data/mock-enhanced'

export const metadata = {
  title: 'Analytics',
  description: 'View revenue analytics, performance metrics, and monetization insights.',
}

export default async function Analytics() {
  const boosts = await getBoosts()
  const ads = await getAds()
  const enhanced = await getEnhanced()

  // Calculate revenue by service type
  const boostsRevenue = boosts.reduce((sum, b) => sum + b.paymentAmount, 0)
  const adsRevenue = ads.reduce((sum, a) => sum + a.paymentAmount, 0)
  const enhancedRevenue = enhanced.filter(e => e.paymentStatus === 'paid').reduce((sum, e) => sum + e.paymentAmount, 0)
  const totalRevenue = boostsRevenue + adsRevenue + enhancedRevenue

  // Calculate this month vs last month (mock data - using 85% of current for "last month")
  const thisMonthRevenue = totalRevenue
  const lastMonthRevenue = totalRevenue * 0.85
  const monthGrowth = ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1)

  // Calculate this week (mock - 25% of monthly)
  const thisWeekRevenue = totalRevenue * 0.25
  const lastWeekRevenue = totalRevenue * 0.20
  const weekGrowth = ((thisWeekRevenue - lastWeekRevenue) / lastWeekRevenue * 100).toFixed(1)

  // Average order value
  const totalOrders = boosts.length + ads.length + enhanced.length
  const avgOrderValue = totalRevenue / totalOrders

  // Calculate revenue by network
  const networkRevenue = {
    ethereum: 0,
    base: 0,
    arbitrum: 0
  }

  boosts.forEach(b => {
    networkRevenue[b.network] = (networkRevenue[b.network] || 0) + b.paymentAmount
  })
  ads.forEach(a => {
    networkRevenue[a.network] = (networkRevenue[a.network] || 0) + a.paymentAmount
  })

  // Top performing tokens by total spend
  const tokenSpend = {}

  boosts.forEach(b => {
    const key = b.tokenAddress
    if (!tokenSpend[key]) {
      tokenSpend[key] = {
        tokenName: b.tokenName,
        tokenSymbol: b.tokenSymbol,
        tokenLogo: b.tokenLogo,
        totalSpend: 0,
        services: []
      }
    }
    tokenSpend[key].totalSpend += b.paymentAmount
    tokenSpend[key].services.push('Boost')
  })

  ads.forEach(a => {
    const key = a.tokenAddress
    if (!tokenSpend[key]) {
      tokenSpend[key] = {
        tokenName: a.tokenName,
        tokenSymbol: a.tokenSymbol,
        tokenLogo: a.tokenLogo,
        totalSpend: 0,
        services: []
      }
    }
    tokenSpend[key].totalSpend += a.paymentAmount
    tokenSpend[key].services.push('Ad')
  })

  enhanced.forEach(e => {
    if (e.paymentStatus === 'paid') {
      const key = e.tokenAddress
      if (!tokenSpend[key]) {
        tokenSpend[key] = {
          tokenName: e.tokenName,
          tokenSymbol: e.tokenSymbol,
          tokenLogo: e.tokenLogo,
          totalSpend: 0,
          services: []
        }
      }
      tokenSpend[key].totalSpend += e.paymentAmount
      tokenSpend[key].services.push('Enhanced')
    }
  })

  const topTokens = Object.values(tokenSpend)
    .sort((a, b) => b.totalSpend - a.totalSpend)
    .slice(0, 10)

  // Recent transactions
  const recentTransactions = [
    ...boosts.map(b => ({ ...b, type: 'boost', date: b.createdAt })),
    ...ads.map(a => ({ ...a, type: 'ad', date: a.createdAt })),
    ...enhanced.filter(e => e.paymentStatus === 'paid').map(e => ({ ...e, type: 'enhanced', date: e.createdAt }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20)

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <>
      <Heading>Analytics & Revenue</Heading>
      <Subheading className="mt-2">Track performance and revenue metrics</Subheading>

      <div className="mt-8">
        <Subheading>Revenue Overview</Subheading>
      </div>
      <div className="mt-4 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Total Revenue (All Time)" value={`$${(totalRevenue / 1000).toFixed(1)}k`} change="+24.5%" />
        <Stat title="This Month" value={`$${(thisMonthRevenue / 1000).toFixed(1)}k`} change={`+${monthGrowth}%`} />
        <Stat title="This Week" value={`$${(thisWeekRevenue / 1000).toFixed(1)}k`} change={`+${weekGrowth}%`} />
        <Stat title="Average Order Value" value={`$${avgOrderValue.toFixed(0)}`} change="+5.2%" />
      </div>

      <div className="mt-14">
        <Subheading>Service Breakdown</Subheading>
      </div>
      <div className="mt-4 grid gap-8 sm:grid-cols-3">
        <div className="rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
          <div className="text-sm font-medium text-zinc-500">Token Boosts</div>
          <div className="mt-2 text-3xl font-semibold">${(boostsRevenue / 1000).toFixed(1)}k</div>
          <div className="mt-2 text-sm text-zinc-500">
            {((boostsRevenue / totalRevenue) * 100).toFixed(1)}% of total revenue
          </div>
        </div>
        <div className="rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
          <div className="text-sm font-medium text-zinc-500">Trending Ads</div>
          <div className="mt-2 text-3xl font-semibold">${(adsRevenue / 1000).toFixed(1)}k</div>
          <div className="mt-2 text-sm text-zinc-500">
            {((adsRevenue / totalRevenue) * 100).toFixed(1)}% of total revenue
          </div>
        </div>
        <div className="rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
          <div className="text-sm font-medium text-zinc-500">Enhanced Info</div>
          <div className="mt-2 text-3xl font-semibold">${(enhancedRevenue / 1000).toFixed(1)}k</div>
          <div className="mt-2 text-sm text-zinc-500">
            {((enhancedRevenue / totalRevenue) * 100).toFixed(1)}% of total revenue
          </div>
        </div>
      </div>

      <div className="mt-14">
        <Subheading>Network Distribution</Subheading>
      </div>
      <div className="mt-4 grid gap-8 sm:grid-cols-3">
        <div className="rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
          <div className="text-sm font-medium text-zinc-500">Ethereum</div>
          <div className="mt-2 text-3xl font-semibold">${(networkRevenue.ethereum / 1000).toFixed(1)}k</div>
          <div className="mt-2 text-sm text-zinc-500">
            {((networkRevenue.ethereum / totalRevenue) * 100).toFixed(1)}% of network revenue
          </div>
        </div>
        <div className="rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
          <div className="text-sm font-medium text-zinc-500">Base</div>
          <div className="mt-2 text-3xl font-semibold">${(networkRevenue.base / 1000).toFixed(1)}k</div>
          <div className="mt-2 text-sm text-zinc-500">
            {((networkRevenue.base / totalRevenue) * 100).toFixed(1)}% of network revenue
          </div>
        </div>
        <div className="rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
          <div className="text-sm font-medium text-zinc-500">Arbitrum</div>
          <div className="mt-2 text-3xl font-semibold">${(networkRevenue.arbitrum / 1000).toFixed(1)}k</div>
          <div className="mt-2 text-sm text-zinc-500">
            {((networkRevenue.arbitrum / totalRevenue) * 100).toFixed(1)}% of network revenue
          </div>
        </div>
      </div>

      <Subheading className="mt-14">Top Performing Tokens</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Rank</TableHeader>
            <TableHeader>Token</TableHeader>
            <TableHeader>Services Used</TableHeader>
            <TableHeader className="text-right">Total Spend</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {topTokens.map((token, index) => (
            <TableRow key={token.tokenSymbol}>
              <TableCell>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <span className="text-sm font-semibold">{index + 1}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar src={token.tokenLogo} className="size-6" />
                  <div>
                    <div className="font-medium">{token.tokenName}</div>
                    <div className="text-xs text-zinc-500">{token.tokenSymbol}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {[...new Set(token.services)].map(service => (
                    <Badge key={service} color="zinc" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell className="text-right font-semibold">
                ${token.totalSpend.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Subheading className="mt-14">Recent Transactions</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Date</TableHeader>
            <TableHeader>Token</TableHeader>
            <TableHeader>Service</TableHeader>
            <TableHeader>Payment Method</TableHeader>
            <TableHeader className="text-right">Amount</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {recentTransactions.map((tx) => (
            <TableRow key={`${tx.type}-${tx.id}`}>
              <TableCell className="text-zinc-500 text-sm">
                {formatDate(tx.date)}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar src={tx.tokenLogo} className="size-6" />
                  <span className="font-medium">{tx.tokenSymbol}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge color={
                  tx.type === 'boost' ? 'lime' :
                  tx.type === 'ad' ? 'sky' :
                  'amber'
                }>
                  {tx.type === 'boost' ? 'Token Boost' :
                   tx.type === 'ad' ? 'Trending Ad' :
                   'Enhanced Info'}
                </Badge>
              </TableCell>
              <TableCell className="text-zinc-500">
                {tx.paymentMethod === 'crypto' ? 'Crypto' : 'Card'}
              </TableCell>
              <TableCell className="text-right font-semibold">
                ${tx.paymentAmount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
