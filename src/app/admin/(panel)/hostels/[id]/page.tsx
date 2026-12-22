"use client";

import React, { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHostelStore } from "@/store/useHostelStore";
import type { SafeHostel } from "@/types/hostel.types";
import HostelDetails from "@/components/admin/hostel/HostelDetails";
import DeleteHostel from "@/components/admin/hostel/DeleteHostel";
import { Btn, Card } from "@/components/admin/ui/AdminUI";
import Icon from "@/components/admin/ui/AdminIcons";

export default function AdminHostelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getHostelById } = useHostelStore();

  const [hostel, setHostel] = useState<SafeHostel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadHostel = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await getHostelById(id);
    if (res.success && res.data) {
      setHostel(res.data);
    } else {
      setError(res.message || "Hostel not found.");
    }
    setLoading(false);
  }, [id, getHostelById]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void loadHostel();
    });
    return () => cancelAnimationFrame(rafId);
  }, [loadHostel]);

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
        <span className="inline-block animate-spin text-amber-500">
          <Icon name="refresh" size={24} />
        </span>
        <span className="text-xs font-semibold">Loading hostel details…</span>
      </div>
    );
  }

  if (error || !hostel) {
    return (
      <div className="max-w-xl mx-auto py-12">
        <Card className="text-center p-8 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Hostel Not Found
          </h3>
          <p className="text-xs text-slate-500">
            {error || "The requested hostel could not be loaded."}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link href="/admin/hostels">
              <Btn variant="ghost" size="sm">
                Back to Hostels
              </Btn>
            </Link>
            <Btn variant="brand" size="sm" onClick={loadHostel}>
              Retry
            </Btn>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <>
      <HostelDetails
        open={true}
        mode="page"
        hostel={hostel}
        onClose={() => router.push("/admin/hostels")}
        onEdit={() => router.push(`/admin/hostels/${id}/edit`)}
        onDelete={() => setDeleting(true)}
      />
      <DeleteHostel
        open={deleting}
        hostel={hostel}
        onClose={() => setDeleting(false)}
        onSuccess={() => router.push("/admin/hostels")}
      />
    </>
  );
}
