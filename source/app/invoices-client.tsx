'use client'

import { useState, useMemo } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  IconFileInvoice,
  IconEye,
  IconSend,
  IconClock,
  IconCheck,
  IconSearch,
  IconX,
} from '@tabler/icons-react'

interface Invoice {
  id: string
  invoice_number: string
  total_amount: number
  pdf_url: string | null
  status: string
  created_at: string
  batch_id: string
  student_id: string
  student_name: string | null
  month: string | null
}

interface InvoicesClientProps {
  invoices: Invoice[]
}

const statusConfig = {
  draft: {
    label: 'Draft',
    badge: 'secondary' as const,
    icon: IconClock,
  },
  generated: {
    label: 'Generated',
    badge: 'default' as const,
    icon: IconCheck,
  },
  sent: {
    label: 'Sent',
    badge: 'outline' as const,
    icon: IconSend,
  },
}

// Generate month options from invoices
function getMonthOptions(invoices: Invoice[]) {
  const months = new Set<string>()
  invoices.forEach((inv) => {
    if (inv.month) {
      months.add(inv.month)
    }
  })
  return Array.from(months).sort().reverse()
}

export function InvoicesClient({ invoices }: InvoicesClientProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [monthFilter, setMonthFilter] = useState('all')

  const monthOptions = getMonthOptions(invoices)

  // Filter invoices based on search and month
  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      // Skip draft invoices (should already be filtered by query, but double-check)
      if (invoice.status === 'draft') return false

      // Search filter (student name or invoice number)
      const matchesSearch =
        searchQuery === '' ||
        invoice.student_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        invoice.invoice_number.toLowerCase().includes(searchQuery.toLowerCase())

      // Month filter
      const matchesMonth =
        monthFilter === 'all' || invoice.month === monthFilter

      return matchesSearch && matchesMonth
    })
  }, [invoices, searchQuery, monthFilter])

  return (
    <>
      {/* Search and Filter Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by student name or invoice number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <IconX className="size-4" />
            </button>
          )}
        </div>
        <Select value={monthFilter} onValueChange={setMonthFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All months" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All months</SelectItem>
            {monthOptions.map((month) => (
              <SelectItem key={month} value={month}>
                {new Date(month + '-01').toLocaleDateString('en-SG', {
                  month: 'long',
                  year: 'numeric',
                })}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardContent className="pt-6">
          {filteredInvoices.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead className="hidden sm:table-cell">Student</TableHead>
                    <TableHead className="hidden md:table-cell">Month</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="hidden lg:table-cell">Created</TableHead>
                    <TableHead className="hidden sm:table-cell">Status</TableHead>
                    <TableHead className="w-[100px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInvoices.map((invoice) => {
                    const status = statusConfig[invoice.status as keyof typeof statusConfig] || statusConfig.draft

                    return (
                      <TableRow key={invoice.id} className="group hover:bg-muted/50">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2.5">
                            <div className="flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                              <IconFileInvoice className="size-3.5" />
                            </div>
                            {invoice.invoice_number}
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <span className="font-medium">{invoice.student_name || '-'}</span>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                          {invoice.month
                            ? new Date(invoice.month + '-01').toLocaleDateString('en-SG', {
                                month: 'short',
                                year: 'numeric',
                              })
                            : '-'}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums">
                          SGD ${parseFloat(invoice.total_amount.toString()).toFixed(2)}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                          {new Date(invoice.created_at).toLocaleDateString('en-SG', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge variant={status.badge} className="gap-1 text-xs">
                            <status.icon className="size-3" />
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {invoice.pdf_url && invoice.status !== 'draft' ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="gap-1 w-full sm:w-auto"
                              asChild
                            >
                              <a
                                href={invoice.pdf_url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <IconEye className="size-3.5" />
                                <span className="hidden sm:inline">Preview</span>
                              </a>
                            </Button>
                          ) : null}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <IconFileInvoice className="size-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold">No invoices found</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery
                  ? `No results for "${searchQuery}"`
                  : 'Generate invoices from a batch to see them here'}
              </p>
              {searchQuery && (
                <Button variant="outline" onClick={() => setSearchQuery('')} className="mt-4">
                  Clear search
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  )
}
