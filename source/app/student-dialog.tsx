'use client'

import { useState, useEffect, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { createStudent, updateStudent } from '@/lib/students-actions'
import { toast } from 'sonner'

interface StudentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  student?: {
    id: string
    name: string
    ratePerLesson: number
    outstandingLessons: number
    monthlyLessons: number
    address?: string
    pocName?: string
    pocWhatsapp?: string
    pocRelationship?: 'parent' | 'guardian' | 'self'
  }
  mode: 'add' | 'edit'
}

// Validate Singapore phone number: +65XXXXXXXX or XXXXXXXX (8 digits)
function isValidSingaporePhone(phone: string): boolean {
  if (!phone) return true // Optional field
  const cleaned = phone.replace(/[\s-]/g, '')
  // Match: +65 followed by 8 digits, OR just 8 digits
  const regex = /^(\+65)?\d{8}$/
  return regex.test(cleaned)
}

export function StudentDialog({ open, onOpenChange, student, mode }: StudentDialogProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [name, setName] = useState(student?.name || '')
  const [ratePerLesson, setRatePerLesson] = useState(student?.ratePerLesson.toString() || '')
  const [outstandingLessons, setOutstandingLessons] = useState(student?.outstandingLessons.toString() || '0')
  const [monthlyLessons, setMonthlyLessons] = useState(student?.monthlyLessons?.toString() || '4')
  const [address, setAddress] = useState(student?.address || '')
  const [pocName, setPocName] = useState(student?.pocName || '')
  const [pocWhatsapp, setPocWhatsapp] = useState(student?.pocWhatsapp || '')
  const [pocRelationship, setPocRelationship] = useState<'parent' | 'guardian' | 'self'>(
    student?.pocRelationship || 'parent'
  )
  const [phoneError, setPhoneError] = useState('')

  // Reset form when dialog opens or student changes
  useEffect(() => {
    if (open && student) {
      setName(student.name)
      setRatePerLesson(student.ratePerLesson.toString())
      setOutstandingLessons(student.outstandingLessons.toString() || '0')
      setMonthlyLessons(student.monthlyLessons?.toString() || '4')
      setAddress(student.address || '')
      setPocName(student.pocName || '')
      setPocWhatsapp(student.pocWhatsapp || '')
      setPocRelationship(student.pocRelationship || 'parent')
      setPhoneError('')
    } else if (open && mode === 'add') {
      // Reset form for add mode
      setName('')
      setRatePerLesson('')
      setOutstandingLessons('0')
      setMonthlyLessons('4')
      setAddress('')
      setPocName('')
      setPocWhatsapp('')
      setPocRelationship('parent')
      setPhoneError('')
    }
  }, [open, student, mode])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPhoneError('')

    // Validate Singapore phone number
    if (pocWhatsapp && !isValidSingaporePhone(pocWhatsapp)) {
      setPhoneError('Phone must be 8 digits (e.g., 91234567) or +65 followed by 8 digits')
      return
    }

    const formData = new FormData()
    formData.append('name', name)
    formData.append('ratePerLesson', ratePerLesson)
    formData.append('outstandingLessons', outstandingLessons)
    formData.append('monthlyLessons', monthlyLessons)
    formData.append('address', address)
    formData.append('pocName', pocName)
    formData.append('pocWhatsapp', pocWhatsapp)
    formData.append('pocRelationship', pocRelationship)

    startTransition(async () => {
      const result = mode === 'add'
        ? await createStudent(formData)
        : await updateStudent(student!.id, formData)

      if (result.success) {
        toast.success(result.message)
        onOpenChange(false)
        router.refresh()
      } else {
        toast.error(result.message)
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'add' ? 'Add New Student' : 'Edit Student'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'add'
              ? 'Enter the student details below.'
              : 'Update student information.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Student Name *
                </label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Tan"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="ratePerLesson" className="text-sm font-medium">
                  Rate per Lesson (SGD) *
                </label>
                <Input
                  id="ratePerLesson"
                  type="number"
                  step="0.01"
                  min="0"
                  value={ratePerLesson}
                  onChange={(e) => setRatePerLesson(e.target.value)}
                  placeholder="40"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="outstandingLessons" className="text-sm font-medium">
                  Outstanding Lessons
                </label>
                <Input
                  id="outstandingLessons"
                  type="number"
                  min="0"
                  value={outstandingLessons}
                  onChange={(e) => setOutstandingLessons(e.target.value)}
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground">
                  Lessons already paid for (offset from billable)
                </p>
              </div>
              <div className="space-y-2">
                <label htmlFor="monthlyLessons" className="text-sm font-medium">
                  Monthly Lessons *
                </label>
                <Input
                  id="monthlyLessons"
                  type="number"
                  min="1"
                  value={monthlyLessons}
                  onChange={(e) => setMonthlyLessons(e.target.value)}
                  placeholder="4"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Lessons per month for this student
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="address" className="text-sm font-medium">
                Address
              </label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Student's address"
                rows={2}
              />
            </div>

            <div className="rounded-lg border bg-muted/50 p-4 space-y-4">
              <h4 className="text-sm font-medium">Point of Contact</h4>

              <div className="space-y-2">
                <label htmlFor="pocName" className="text-sm font-medium">
                  POC Name
                </label>
                <Input
                  id="pocName"
                  value={pocName}
                  onChange={(e) => setPocName(e.target.value)}
                  placeholder="e.g. Mary Tan"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="pocWhatsapp" className="text-sm font-medium">
                  POC WhatsApp
                </label>
                <Input
                  id="pocWhatsapp"
                  type="tel"
                  value={pocWhatsapp}
                  onChange={(e) => setPocWhatsapp(e.target.value)}
                  placeholder="91234567 or +6591234567"
                  className={phoneError ? 'border-destructive' : ''}
                />
                {phoneError && (
                  <p className="text-xs text-destructive">{phoneError}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Singapore numbers only: 8 digits or +65 + 8 digits
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="pocRelationship" className="text-sm font-medium">
                  Relationship
                </label>
                <Select value={pocRelationship} onValueChange={(v) => setPocRelationship(v as 'parent' | 'guardian' | 'self')}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="guardian">Guardian</SelectItem>
                    <SelectItem value="self">Self</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending || !name || !ratePerLesson}>
              {isPending ? (
                <>
                  <Spinner className="mr-2 size-4" />
                  Saving...
                </>
              ) : (
                mode === 'add' ? 'Add Student' : 'Save Changes'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
