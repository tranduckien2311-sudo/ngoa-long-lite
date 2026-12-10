import React, { useEffect, useState } from 'react';

interface GeneralAvatarProps {
  generalId: string;
  name: string;
  avatarChar: string;
  accentColor: string;
  borderClass?: string;
  sizeClass?: string;
  textClass?: string;
}

export const GeneralAvatar: React.FC<GeneralAvatarProps> = ({
  generalId,
  name,
  avatarChar,
  accentColor,
  borderClass = 'border-amber-500/60',
  sizeClass = 'w-11 h-11',
  textClass = 'text-xl',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [generalId]);

  if (!imgFailed) {
    return (
      <div
        className={`${sizeClass} rounded-lg overflow-hidden border-2 shrink-0 bg-stone-900 shadow-md ${borderClass}`}
      >
        <img
          src={`./assets/portrait_${generalId}.webp`}
          alt={name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-lg flex items-center justify-center font-serif font-bold border-2 shrink-0 ${textClass} ${borderClass}`}
      style={{ backgroundColor: `${accentColor}30`, color: '#fef3c7' }}
    >
      {avatarChar}
    </div>
  );
};
