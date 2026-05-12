'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  IconCalendar,
  IconScan,
  IconArrowRight,
  IconAlertCircle,
  IconCheck,
  IconRefresh,
} from '@tabler/icons-react'

interface ScanClientProps {
  isIcalEnabled: boolean
}

// Generate month options (next 12 months + current)
function getMonthOptions() {
  const months: { value: string; label: string }[] = []
  const now = new Date()

  for (let i = 0; i < 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    // Use local date methods to avoid UTC timezone issues (Singapore time)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0') // getMonth() is 0-indexed
    const value = `${year}-${month}`
    const label = date.toLocaleDateString('en-SG', {
      month: 'long',
      year: 'numeric',
    })
    months.push({ value, label })
  }

  return months
}

export function ScanClient({ isIcalEnabled }: ScanClientProps) {
  const router = useRouter()
  const [selectedMonth, setSelectedMonth] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const monthOptions = getMonthOptions()

  const handleScan = async () => {
    if (!selectedMonth) return

    setIsLoading(true)
    const toastId = toast.loading('Scanning calendar...')

    try {
      const response = await fetch('/api/scan-calendar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ month: selectedMonth }),
      })

      const result = await response.json()

      toast.dismiss(toastId)

      if (result.success) {
        const lessonText = result.unmatchedCount > 0
          ? `Found ${result.lessonCount} lessons (+${result.unmatchedCount} unmatched)`
          : `Found ${result.lessonCount} lessons`

        toast.success(`${lessonText} for ${result.studentCount} students!`)
        router.push(`/batches/${result.batchId}`)
      } else {
        toast.error(`Failed to scan: ${result.error}`)
        setIsLoading(false)
      }
    } catch (error) {
      toast.dismiss(toastId)
      toast.error('Failed to scan calendar')
      console.error(error)
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Month Selection Card */}
      <Card>
        <CardHeader className="space-y-3 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
              <IconCalendar className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">Step 1: Select Month</CardTitle>
              <CardDescription className="text-sm">
                Choose which month to invoice
              </CardDescription>
            </div>
            {isIcalEnabled ? (
              <div className="ml-auto flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <IconCheck className="size-3.5" />
                iCal Connected
              </div>
            ) : (
              <div className="ml-auto flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                <IconAlertCircle className="size-3.5" />
                Mock Data
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="month" className="text-sm font-medium">
              Invoice Month
            </label>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a month" />
              </SelectTrigger>
              <SelectContent>
                {monthOptions.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              The app will scan your calendar for all lessons in this month
            </p>
          </div>

          <Button
            size="lg"
            className="w-full gap-2"
            onClick={handleScan}
            disabled={isLoading || !selectedMonth}
          >
            {isLoading ? (
              <>
                <IconRefresh className="size-4 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <IconScan className="size-4" />
                Scan Calendar
                <IconArrowRight className="size-4" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card>
        <CardHeader className="space-y-3 pb-4">
          <CardTitle className="text-base">How it works</CardTitle>
          <CardDescription className="text-sm">
            The invoice generation process in 3 steps
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-5">
            <div className="flex gap-4">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold ring-1 ring-primary/20">
                1
              </div>
              <div className="space-y-0.5 pt-0.5">
                <p className="text-sm font-medium">Select Month</p>
                <p className="text-sm text-muted-foreground">
                  Choose which month to invoice for
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold ring-1 ring-primary/20">
                2
              </div>
              <div className="space-y-0.5 pt-0.5">
                <p className="text-sm font-medium">Scan Calendar</p>
                <p className="text-sm text-muted-foreground">
                  App reads your iCal/Google Calendar and matches lessons to students
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold ring-1 ring-primary/20">
                3
              </div>
              <div className="space-y-0.5 pt-0.5">
                <p className="text-sm font-medium">Review & Generate</p>
                <p className="text-sm text-muted-foreground">
                  Check lesson counts, adjust if needed, then generate PDF invoices
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
