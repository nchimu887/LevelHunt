"use client"

import type { Report } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Eye, XCircle } from "lucide-react"
import { useEffect, useState } from "react"
import { formatDateTime, getStatusBadgeColor } from "@/lib/utils/format"

interface AdminReportsProps {
  reports: Report[]
}

export function AdminReports({ reports }: AdminReportsProps) {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [resolution, setResolution] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const pendingReports = reports.filter((r) => r.status === "pending")
  const investigatingReports = reports.filter((r) => r.status === "investigating")
  const resolvedReports = reports.filter((r) => r.status === "resolved" || r.status === "dismissed")

  const handleResolve = async (status: "resolved" | "dismissed") => {
    if (!resolution.trim()) {
      alert("Please provide resolution details")
      return
    }
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    alert(`Report ${status}!`)
    setShowReviewDialog(false)
    setSelectedReport(null)
    setResolution("")
    setIsSubmitting(false)
  }

  const handleInvestigate = (reportId: string) => {
    alert("Report marked as investigating. You can now review the property and take necessary actions.")
  }

  const ReportCard = ({ report }: { report: Report }) => {
    const [property, setProperty] = useState<any | null>(null)

    useEffect(() => {
      let mounted = true
      fetch(`/api/properties/${report.propertyId}`)
        .then((r) => r.json())
        .then((j) => {
          if (!mounted) return
          setProperty(j.property || null)
        })
        .catch(() => {})
      return () => { mounted = false }
    }, [report.propertyId])

    return (
      <Card className="p-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={getStatusBadgeColor(report.status)}>{report.status}</Badge>
              <Badge variant="outline">{report.reason}</Badge>
            </div>
            <h3 className="font-semibold mb-1">{property?.title || "Unknown Property"}</h3>
            <p className="text-sm text-muted-foreground">{formatDateTime(report.createdAt)}</p>
          </div>

          <div className="flex gap-2">
            {report.status === "pending" && (
              <Button
                size="sm"
                className="bg-[#1a5f7a] hover:bg-[#159895]"
                onClick={() => handleInvestigate(report.id)}
              >
                Investigate
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              className="bg-transparent"
              onClick={() => {
                setSelectedReport(report)
                setShowReviewDialog(true)
              }}
            >
              <Eye className="h-4 w-4 mr-1" />
              Review
            </Button>
          </div>
        </div>

        <div className="bg-muted/50 p-3 rounded-lg">
          <p className="text-sm font-medium mb-1">Report Details:</p>
          <p className="text-sm text-muted-foreground">{report.description}</p>
        </div>

        {report.resolution && (
          <div className="mt-3 bg-[#159895]/10 p-3 rounded-lg">
            <p className="text-sm font-medium mb-1">Resolution:</p>
            <p className="text-sm">{report.resolution}</p>
          </div>
        )}
      </Card>
    )
  }

  return (
    <>
      <Tabs defaultValue="pending">
        <TabsList className="bg-white">
          <TabsTrigger value="pending">Pending ({pendingReports.length})</TabsTrigger>
          <TabsTrigger value="investigating">Investigating ({investigatingReports.length})</TabsTrigger>
          <TabsTrigger value="resolved">Resolved ({resolvedReports.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingReports.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No pending reports</p>
            </Card>
          ) : (
            pendingReports.map((report) => <ReportCard key={report.id} report={report} />)
          )}
        </TabsContent>

        <TabsContent value="investigating" className="space-y-4">
          {investigatingReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-4">
          {resolvedReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </TabsContent>
      </Tabs>

      {/* Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Review Report</DialogTitle>
            <DialogDescription>Review the report details and take appropriate action</DialogDescription>
          </DialogHeader>

          {selectedReport && (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={getStatusBadgeColor(selectedReport.status)}>{selectedReport.status}</Badge>
                  <Badge variant="outline">{selectedReport.reason}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{formatDateTime(selectedReport.createdAt)}</p>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">Report Description:</p>
                <p className="text-sm">{selectedReport.description}</p>
              </div>

              <div>
                <Label htmlFor="resolution">Resolution Details *</Label>
                <Textarea
                  id="resolution"
                  placeholder="Describe the actions taken and resolution..."
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => handleResolve("dismissed")}
                  variant="outline"
                  className="flex-1 bg-transparent"
                  disabled={isSubmitting}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Dismiss
                </Button>
                <Button
                  onClick={() => handleResolve("resolved")}
                  className="flex-1 bg-[#159895] hover:bg-[#1a5f7a]"
                  disabled={isSubmitting}
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Resolved
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
