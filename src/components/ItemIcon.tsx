import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { EQUIPMENTS } from '../data/equipment';

interface ItemIconProps {
  defId: string;
  name: string;
  borderClass?: string;
  sizeClass?: string;
  imageId?: string;
}

export const ItemIcon: React.FC<ItemIconProps> = ({
  defId,
  name,
  borderClass = 'border-stone-700',
  sizeClass = 'w-10 h-10',
  imageId,
}) => {
  const [failed, setFailed] = useState(false);
  const resolvedImageId = imageId ?? EQUIPMENTS[defId]?.imageId ?? defId;

  if (failed) {
    return (
      <div
        className={`${sizeClass} rounded-lg bg-stone-950 border ${borderClass} flex items-center justify-center shrink-0 text-amber-400`}
      >
        <Package className="w-4 h-4" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-lg overflow-hidden border bg-stone-950 shrink-0 shadow-sm ${borderClass}`}
    >
      <img
        src={`./assets/items/${resolvedImageId}.webp`}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
