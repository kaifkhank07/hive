"use client";

import React from "react";
import { useRouter } from "next/navigation";
import CreateHostel from "@/components/admin/hostel/CreateHostel";

export default function AdminHostelCreatePage() {
  const router = useRouter();

  return (
    <div className="py-2">
      <CreateHostel
        open={true}
        mode="page"
        onClose={() => router.push("/admin/hostels")}
        onSuccess={() => router.push("/admin/hostels")}
      />
    </div>
  );
}
