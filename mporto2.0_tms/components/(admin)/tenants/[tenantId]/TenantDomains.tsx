// "use client";

// import { motion } from "framer-motion";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Globe,
//   Plus,
//   CheckCircle,
//   Clock,
//   Trash2,
//   ShieldCheck,
//   Copy,
// } from "lucide-react";

// export default function TenantDomainsPage() {
//   return (
//     <div className="space-y-6">
//       {/* Page Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h2 className="text-lg font-semibold">Domain Management</h2>
//           <p className="text-sm text-muted-foreground">
//             Manage domains linked to this tenant
//           </p>
//         </div>

//         <Button>
//           <Plus className="mr-2 h-4 w-4" />
//           Add Domain
//         </Button>
//       </div>

//       {/* Domain List */}
//       <div className="space-y-4">
//         {/* VERIFIED DOMAIN */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//         >
//           <Card className="border-green-200 bg-green-50/40">
//             <CardHeader className="flex flex-row items-center justify-between pb-3">
//               <div className="flex items-center gap-3">
//                 <Globe className="h-5 w-5 text-green-600" />
//                 <div>
//                   <CardTitle className="text-base">
//                     acme.com
//                   </CardTitle>
//                   <p className="text-xs text-muted-foreground">
//                     Added on 15/01/2024
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center gap-2">
//                 <Badge variant="default">Primary</Badge>
//                 <Badge className="bg-green-100 text-green-700">
//                   Verified
//                 </Badge>
//               </div>
//             </CardHeader>

//             <CardContent className="space-y-3">
//               <div className="flex items-center gap-2 text-sm text-green-700">
//                 <CheckCircle className="h-4 w-4" />
//                 Domain verified and active
//               </div>

//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                   <ShieldCheck className="h-4 w-4" />
//                   SSL Enabled
//                 </div>

//                 <div className="flex gap-2">
//                   <Button variant="ghost" size="icon">
//                     <Trash2 className="h-4 w-4 text-red-500" />
//                   </Button>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* VERIFIED SECONDARY DOMAIN */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.05 }}
//         >
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between pb-3">
//               <div className="flex items-center gap-3">
//                 <Globe className="h-5 w-5 text-blue-600" />
//                 <div>
//                   <CardTitle className="text-base">
//                     acmecorp.com
//                   </CardTitle>
//                   <p className="text-xs text-muted-foreground">
//                     Added on 10/02/2024
//                   </p>
//                 </div>
//               </div>

//               <Badge className="bg-green-100 text-green-700">
//                 Verified
//               </Badge>
//             </CardHeader>

//             <CardContent>
//               <div className="flex items-center gap-2 text-sm text-green-600">
//                 <CheckCircle className="h-4 w-4" />
//                 Domain verified and active
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* PENDING DOMAIN */}
//         <motion.div
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//         >
//           <Card className="border-yellow-200 bg-yellow-50/40">
//             <CardHeader className="flex flex-row items-center justify-between pb-3">
//               <div className="flex items-center gap-3">
//                 <Globe className="h-5 w-5 text-yellow-600" />
//                 <div>
//                   <CardTitle className="text-base">
//                     acme.io
//                   </CardTitle>
//                   <p className="text-xs text-muted-foreground">
//                     Added on 05/03/2024
//                   </p>
//                 </div>
//               </div>

//               <Badge className="bg-yellow-100 text-yellow-700">
//                 Pending
//               </Badge>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <div className="flex items-center gap-2 text-sm text-yellow-700">
//                 <Clock className="h-4 w-4" />
//                 DNS Verification Required
//               </div>

//               <div className="rounded-lg border bg-white p-3 text-sm font-mono flex items-center justify-between">
//                 <span>
//                   v=acme1_txt_verification_jk1345mno678
//                 </span>
//                 <Button size="icon" variant="ghost">
//                   <Copy className="h-4 w-4" />
//                 </Button>
//               </div>

//               <div className="flex gap-2">
//                 <Button size="sm">Verify DNS</Button>
//                 <Button size="sm" variant="ghost">
//                   Cancel
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </div>
//     </div>
//   );
// }
