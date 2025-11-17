'use client'

import { Avatar } from '@/components/avatar'
import { Badge } from '@/components/badge'
import { Heading } from '@/components/heading'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/table'
import { useState, useEffect } from 'react'
import { CheckCircleIcon } from '@heroicons/react/20/solid'

export default function Enhanced() {
  const [enhanced, setEnhanced] = useState([])
  const [selectedStatus, setSelectedStatus] = useState('all')

  useEffect(() => {
    // Fetch data on client side
    import('@/data/mock-enhanced').then(module => {
      module.getEnhanced().then(data => setEnhanced(data))
    })
  }, [])

  // Filter by status
  const filteredEnhanced = selectedStatus === 'all'
    ? enhanced
    : enhanced.filter(e => e.status === selectedStatus)

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  // Calculate processing time
  const getProcessingTime = (purchaseDate, status) => {
    const start = new Date(purchaseDate)
    const now = new Date()
    const diff = now - start
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (status === 'pending') return `${hours}h (waiting)`
    if (days > 0) return `${days}d ${hours % 24}h`
    return `${hours}h`
  }

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'yellow'
      case 'in-review': return 'blue'
      case 'completed': return 'purple'
      case 'live': return 'lime'
      default: return 'zinc'
    }
  }

  // Get status display name
  const getStatusName = (status) => {
    return status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  }

  // Count by status
  const statusCounts = {
    pending: enhanced.filter(e => e.status === 'pending').length,
    'in-review': enhanced.filter(e => e.status === 'in-review').length,
    completed: enhanced.filter(e => e.status === 'completed').length,
    live: enhanced.filter(e => e.status === 'live').length,
  }

  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <Heading>Enhanced Token Info</Heading>
      </div>

      {/* Status Workflow Stepper */}
      <div className="mt-8 rounded-lg border border-zinc-950/10 bg-white p-6 dark:border-white/10 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-4">
          {['pending', 'in-review', 'completed', 'live'].map((status, index) => (
            <div key={status} className="flex flex-1 items-center">
              <button
                onClick={() => setSelectedStatus(status)}
                className={`flex flex-col items-center gap-2 ${
                  selectedStatus === status ? 'opacity-100' : 'opacity-50 hover:opacity-75'
                }`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  selectedStatus === status
                    ? 'bg-lime-100 dark:bg-lime-900/30'
                    : 'bg-zinc-100 dark:bg-zinc-800'
                }`}>
                  {selectedStatus === status && (
                    <CheckCircleIcon className="h-6 w-6 text-lime-600" />
                  )}
                  {selectedStatus !== status && (
                    <span className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                      {index + 1}
                    </span>
                  )}
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium">{getStatusName(status)}</div>
                  <div className="text-xs text-zinc-500">{statusCounts[status]} items</div>
                </div>
              </button>
              {index < 3 && (
                <div className="mx-2 h-0.5 flex-1 bg-zinc-200 dark:bg-zinc-700" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button
            onClick={() => setSelectedStatus('all')}
            className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
          >
            {selectedStatus !== 'all' ? 'Show all statuses' : `Showing all ${enhanced.length} items`}
          </button>
        </div>
      </div>

      <Table className="mt-8 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Token</TableHeader>
            <TableHeader>Contact</TableHeader>
            <TableHeader>Purchase Date</TableHeader>
            <TableHeader>Current Status</TableHeader>
            <TableHeader>Processing Time</TableHeader>
            <TableHeader>Features</TableHeader>
            <TableHeader className="text-right">Payment</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredEnhanced.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar src={item.tokenLogo} className="size-6" />
                  <div>
                    <div className="font-medium">{item.tokenName}</div>
                    <div className="text-xs text-zinc-500">{item.tokenSymbol} · {item.network}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div className="font-medium">{item.contactName || 'N/A'}</div>
                  <div className="text-xs text-zinc-500">{item.contactEmail}</div>
                </div>
              </TableCell>
              <TableCell className="text-zinc-500">
                <div className="text-sm">
                  {formatDate(item.purchaseDate)}
                  <div className="text-xs">
                    {Math.floor((new Date() - new Date(item.purchaseDate)) / (1000 * 60 * 60 * 24))} days ago
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge color={getStatusColor(item.status)}>
                  {getStatusName(item.status)}
                </Badge>
              </TableCell>
              <TableCell className="font-medium">
                {getProcessingTime(item.purchaseDate, item.status)}
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {item.tokenLogo && <CheckCircleIcon className="h-4 w-4 text-lime-600" title="Logo" />}
                  {item.description && <CheckCircleIcon className="h-4 w-4 text-lime-600" title="Description" />}
                  {Object.keys(item.socialLinks).length > 0 && <CheckCircleIcon className="h-4 w-4 text-lime-600" title="Socials" />}
                  {item.status === 'live' && <CheckCircleIcon className="h-4 w-4 text-lime-600" title="Badge" />}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="font-semibold">${item.paymentAmount}</div>
                <div className="text-xs">
                  <Badge color={item.paymentStatus === 'paid' ? 'lime' : 'yellow'} className="text-xs">
                    {item.paymentStatus}
                  </Badge>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {filteredEnhanced.length === 0 && (
        <div className="mt-8 text-center text-zinc-500">
          No items found for this status.
        </div>
      )}
    </>
  )
}
