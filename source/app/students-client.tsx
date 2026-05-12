'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { SidebarTrigger } from '@/components/ui/sidebar'
import {
  IconPlus,
  IconUpload,
  IconUsers,
  IconUserOff,
  IconUserCheck,
  IconDots,
  IconEdit,
  IconTrash,
  IconToggleLeft,
  IconToggleRight,
  IconSearch,
  IconX,
} from '@tabler/icons-react'
import { toast } from 'sonner'
import { StudentDialog } from './student-dialog'
import { toggleStudentStatus, deleteStudent, type StudentRow } from '@/lib/students-actions'

interface StudentsClientProps {
  initialStudents: StudentRow[]
}

export function StudentsClient({ initialStudents }: StudentsClientProps) {
  const router = useRouter()
  const [students, setStudents] = useState<StudentRow[]>(initialStudents)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingStudent, setEditingStudent] = useState<StudentRow | undefined>(undefined)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [studentToDelete, setStudentToDelete] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // Sync local state with server data when it changes
  useEffect(() => {
    setStudents(initialStudents)
  }, [initialStudents])

  // Filter students based on search query
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students

    const query = searchQuery.toLowerCase()
    return students.filter((student) => {
      const nameMatch = student.name.toLowerCase().includes(query)
      const pocNameMatch = student.pocName?.toLowerCase().includes(query)
      const pocPhoneMatch = student.pocWhatsapp?.includes(query)
      return nameMatch || pocNameMatch || pocPhoneMatch
    })
  }, [students, searchQuery])

  const activeCount = students.filter((s) => s.isActive).length

  async function handleToggleStatus(student: StudentRow) {
    const result = await toggleStudentStatus(student.id)

    if (result.success) {
      // Update local state
      setStudents((prev) =>
        prev.map((s) => (s.id === student.id ? { ...s, isActive: result.isActive } : s))
      )
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  }

  async function handleDelete(id: string) {
    const result = await deleteStudent(id)

    if (result.success) {
      // Update local state
      setStudents((prev) => prev.filter((s) => s.id !== id))
      setDeleteDialogOpen(false)
      setStudentToDelete(null)
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  }

  function openEditDialog(student: StudentRow) {
    setEditingStudent(student)
    setDialogOpen(true)
  }

  function confirmDelete(id: string) {
    setStudentToDelete(id)
    setDeleteDialogOpen(true)
  }

  return (
    <>
      <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="size-7" />
          <h1 className="text-base font-semibold">Students</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={() => router.push('/students/import')}>
            <IconUpload className="size-4" />
            <span className="hidden sm:inline">Import CSV</span>
          </Button>
          <Button size="sm" className="gap-2" onClick={() => { setEditingStudent(undefined); setDialogOpen(true); }}>
            <IconPlus className="size-4" />
            <span className="hidden sm:inline">Add Student</span>
          </Button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Student Management</h2>
            <p className="text-sm text-muted-foreground">
              Manage your guitar students and their lesson packages
            </p>
          </div>
          <Badge variant="secondary" className="gap-2">
            <IconUsers className="size-4" />
            {activeCount} Active{students.length > activeCount && ` / ${students.length - activeCount} Inactive`}
          </Badge>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4">
              <div className="relative w-full sm:w-72">
                <IconSearch className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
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
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead className="hidden md:table-cell">Point of Contact</TableHead>
                    <TableHead className="text-right">Rate/Lesson</TableHead>
                    <TableHead className="text-right">Outstanding</TableHead>
                    <TableHead className="w-[50px]" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-32 text-center">
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <IconUsers className="size-10 opacity-50" />
                          <p>No students found{searchQuery && ` for "${searchQuery}"`}. Add your first student to get started.</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredStudents.map((student) => (
                      <TableRow key={student.id} className="group hover:bg-muted/50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{student.name}</div>
                            {student.address && (
                              <div className="text-xs text-muted-foreground mt-0.5">
                                {student.address}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {student.pocName ? (
                            <div className="text-sm">
                              <div className="font-medium">{student.pocName}</div>
                              <div className="text-xs text-muted-foreground">
                                {student.pocWhatsapp}
                              </div>
                              {student.pocRelationship && (
                                <div className="text-xs text-muted-foreground capitalize">
                                  {student.pocRelationship}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          SGD ${student.ratePerLesson.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right">
                          {student.outstandingLessons > 0 ? (
                            <Badge variant="secondary" className="gap-1">
                              {student.outstandingLessons} lessons
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="gap-1">
                              <IconUserCheck className="size-3" />
                              Paid up
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                              >
                                <IconDots className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => openEditDialog(student)}>
                                <IconEdit className="size-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleToggleStatus(student)}>
                                {student.isActive ? (
                                  <>
                                    <IconToggleLeft className="size-4 mr-2" />
                                    Deactivate
                                  </>
                                ) : (
                                  <>
                                    <IconToggleRight className="size-4 mr-2" />
                                    Activate
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => confirmDelete(student.id)}
                                className="text-destructive"
                              >
                                <IconTrash className="size-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Add/Edit Student Dialog */}
      <StudentDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setEditingStudent(undefined)
        }}
        student={editingStudent}
        mode={editingStudent ? 'edit' : 'add'}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the student
              and all their associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => studentToDelete && handleDelete(studentToDelete)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
