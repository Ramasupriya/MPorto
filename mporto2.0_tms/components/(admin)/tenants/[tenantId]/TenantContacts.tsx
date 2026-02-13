"use client"

import { motion } from "framer-motion"
import {
  User,
  Plus,
  Mail,
  Phone,
  Pencil,
  Trash2,
  Wrench,
  CreditCard,
  LifeBuoy,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs"

/* ---------------------------------- */
/* Types & Data (UI only)              */
/* ---------------------------------- */

type Contact = {
  id: string
  name: string
  role: string
  category: "owner" |"technical" | "billing" | "support"
  email: string
  phone: string
  isPrimary: boolean
}

const contacts: Contact[] = [
   {
    id: "1",
    name: "Alice Williams",
    role: "Tenant Owner",
    category: "owner",
    email: "alice.w@acme.com",
    phone: "+1 555 0104",
    isPrimary: true,
  },
  {
    id: "2",
    name: "John Smith",
    role: "Chief Technology Officer",
    category: "technical",
    email: "john.smith@acme.com",
    phone: "+1 555 0101",
    isPrimary: true,
  },
  {
    id: "3",
    name: "Sarah Johnson",
    role: "Chief Financial Officer",
    category: "billing",
    email: "sarah.j@acme.com",
    phone: "+1 555 0102",
    isPrimary: true,
  },
  {
    id: "4",
    name: "Mike Davis",
    role: "Support Manager",
    category: "support",
    email: "mike.davis@acme.com",
    phone: "+1 555 0103",
    isPrimary: true,
  },
]

/* ---------------------------------- */
/* Page                               */
/* ---------------------------------- */

export default function TenantContactsPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative space-y-10"
    >
      {/* Gradient Mesh Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.15),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(16,185,129,0.12),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(56,189,248,0.12),transparent_40%)]" />

      {/* HERO */}
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="rounded-[28px] border bg-white/70 p-8 shadow-xl backdrop-blur-xl"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-indigo-600/15 p-3 ring-1 ring-indigo-600/20">
              <User className="h-6 w-6 text-indigo-600" />
            </div>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Contacts
              </h1>
              <p className="text-sm text-muted-foreground">
                Key tenant stakeholders & communication owners
              </p>
            </div>
          </div>

          <Button className="rounded-xl bg-indigo-600 shadow-md hover:bg-indigo-700">
            <Plus className="mr-2 h-4 w-4" />
            New Contact
          </Button>
        </div>
      </motion.div>

      {/* TABS */}
      <Tabs defaultValue="technical" className="space-y-8">
        <TabsList className="mx-auto grid w-fit grid-cols-4 rounded-2xl bg-muted/70 p-1 shadow-inner">
           <TabsTrigger value="owner" className="rounded-xl gap-2">
    <User className="h-4 w-4" />
    Owner
  </TabsTrigger>
          
          <TabsTrigger value="technical" className="rounded-xl gap-2">
            <Wrench className="h-4 w-4" />
            Technical
          </TabsTrigger>
          <TabsTrigger value="billing" className="rounded-xl gap-2">
            <CreditCard className="h-4 w-4" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="support" className="rounded-xl gap-2">
            <LifeBuoy className="h-4 w-4" />
            Support
          </TabsTrigger>
        </TabsList>


<TabsContent value="owner">
  <ContactGrid
    data={contacts.filter(c => c.category === "owner")}
  />
</TabsContent>

        <TabsContent value="technical">
          <ContactGrid
            data={contacts.filter(c => c.category === "technical")}
          />
        </TabsContent>

        <TabsContent value="billing">
          <ContactGrid
            data={contacts.filter(c => c.category === "billing")}
          />
        </TabsContent>

        <TabsContent value="support">
          <ContactGrid
            data={contacts.filter(c => c.category === "support")}
          />
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}

/* ---------------------------------- */
/* Contact Grid                        */
/* ---------------------------------- */

function ContactGrid({ data }: { data: Contact[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {data.map((contact, i) => (
        <motion.div
          key={contact.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          whileHover={{ y: -6 }}
        >
          <Card className="group relative overflow-hidden rounded-3xl border bg-white/75 shadow-lg backdrop-blur-xl transition-all hover:shadow-2xl">
            {/* Accent Glow */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400" />

            <CardContent className="space-y-6 p-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-medium">
                    {contact.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {contact.role}
                  </p>
                </div>

                {contact.isPrimary && (
                  <Badge className="rounded-full bg-yellow-100 text-yellow-800">
                    Primary
                  </Badge>
                )}
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {contact.email}
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {contact.phone}
                </div>
              </div>

              {/* Actions */}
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
