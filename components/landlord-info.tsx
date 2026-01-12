import type { User } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, CheckCircle2, UserIcon } from "lucide-react"

interface LandlordInfoProps {
  landlord: User
}

export function LandlordInfo({ landlord }: LandlordInfoProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted">
          <UserIcon className="h-6 w-6 text-muted-foreground" />
        </div>
        <div>
          <p className="font-semibold">{landlord.name}</p>
          <p className="text-sm text-muted-foreground">Property Owner</p>
        </div>
      </div>

      {landlord.verificationStatus === "verified" && (
        <Badge className="bg-[#159895] text-white mb-4">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Verified Landlord
        </Badge>
      )}

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <a href={`tel:${landlord.phone}`} className="hover:text-[#1a5f7a]">
            {landlord.phone}
          </a>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <a href={`mailto:${landlord.email}`} className="hover:text-[#1a5f7a]">
            {landlord.email}
          </a>
        </div>
      </div>
    </Card>
  )
}
