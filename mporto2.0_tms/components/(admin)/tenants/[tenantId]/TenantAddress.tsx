"use client"

import { motion } from "framer-motion"
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  CreditCard,
  Building,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs"

type Address = {
  id: string
  type: "billing" | "office"
  isPrimary: boolean
  line1: string
  line2?: string
  city: string
  state: string
  zip: string
  country: string
}

const billingAddresses: Address[] = [
  {
    id: "1",
    type: "billing",
    isPrimary: true,
    line1: "123 Business Street",
    line2: "Suite 400",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "USA",
  },
]

const officeAddresses: Address[] = [
  {
    id: "2",
    type: "office",
    isPrimary: true,
    line1: "456 Corporate Avenue",
    city: "San Francisco",
    state: "CA",
    zip: "94105",
    country: "USA",
  },
]

export default function TenantAddressPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-indigo-50 via-slate-50 to-cyan-50 p-8 shadow-sm">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-indigo-600/10 p-3">
              <MapPin className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Address Management
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage billing and office locations for your organization
              </p>
            </div>
          </div>

          <Button className="rounded-xl shadow-sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Address
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="billing" className="space-y-6">
        <TabsList className="rounded-2xl bg-muted/60 p-1">
          <TabsTrigger
            value="billing"
            className="rounded-xl data-[state=active]:bg-background data-[state=active]:shadow"
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Billing
          </TabsTrigger>
          <TabsTrigger
            value="office"
            className="rounded-xl data-[state=active]:bg-background data-[state=active]:shadow"
          >
            <Building className="mr-2 h-4 w-4" />
            Office
          </TabsTrigger>
        </TabsList>

        {/* Billing */}
        <TabsContent value="billing">
          <AddressGrid addresses={billingAddresses} />
        </TabsContent>

        {/* Office */}
        <TabsContent value="office">
          <AddressGrid addresses={officeAddresses} />
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}

/* ----------------------------- */
/* Reusable Address Card Grid    */
/* ----------------------------- */

function AddressGrid({ addresses }: { addresses: Address[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {addresses.map((address, index) => (
        <motion.div
          key={address.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -4 }}
        >
          <Card className="group rounded-2xl border bg-background/80 backdrop-blur transition-shadow hover:shadow-lg">
            <CardHeader className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge
                  className={
                    address.type === "billing"
                      ? "bg-indigo-100 text-indigo-700"
                      : "bg-emerald-100 text-emerald-700"
                  }
                >
                  {address.type}
                </Badge>

                {address.isPrimary && (
                  <Badge className="bg-yellow-100 text-yellow-800">
                    Primary
                  </Badge>
                )}
              </div>

              <CardTitle className="text-base font-medium">
                {address.line1}
              </CardTitle>

              <CardDescription className="text-sm">
                {address.line2 && <div>{address.line2}</div>}
                <div>
                  {address.city}, {address.state} {address.zip}
                </div>
                <div>{address.country}</div>
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Button size="icon" variant="ghost">
                  <Pencil className="h-4 w-4 text-indigo-600" />
                </Button>
                <Button size="icon" variant="ghost">
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
