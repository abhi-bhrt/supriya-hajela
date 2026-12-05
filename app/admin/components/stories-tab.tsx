"use client";

import type { ManagedRecord, StoryRecord } from "../types";
import { displayDate } from "../admin-utils";
import { RecordCard } from "./record-card";

export function StoriesTab({
  records,
  onEdit,
  onDelete,
  disabled,
}: {
  records: StoryRecord[];
  onEdit: (record: ManagedRecord) => void;
  onDelete: (id: string) => void;
  disabled: boolean;
}) {
  return (
    <div className="space-y-3">
      {records.map((record) => (
        <RecordCard
          key={record._id}
          title={record.caption || "Story"}
          imageUrl={record.resource_type === "image" ? record.url : undefined}
          details={[`${record.resource_type} · expires ${displayDate(record.expireAt)}`]}
          onEdit={() => onEdit(record)}
          onDelete={() => onDelete(record._id)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
