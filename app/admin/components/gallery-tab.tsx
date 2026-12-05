"use client";

import type { GalleryRecord, ManagedRecord } from "../types";
import { RecordCard } from "./record-card";

export function GalleryTab({
  records,
  onEdit,
  onDelete,
  disabled,
}: {
  records: GalleryRecord[];
  onEdit: (record: ManagedRecord) => void;
  onDelete: (id: string) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-3">
      {records.map((record) => (
        <RecordCard
          key={record._id}
          title={record.caption || record.category || "Gallery item"}
          imageUrl={record.url}
          details={[record.category ?? "", record.description ?? ""].filter(Boolean)}
          onEdit={() => onEdit(record)}
          onDelete={() => onDelete(record._id)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
