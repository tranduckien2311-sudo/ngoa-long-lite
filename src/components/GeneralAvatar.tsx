import React, { useState } from 'react';

const AVAILABLE_PORTRAITS = new Set([
  'cao_cao',
  'xiahou_dun',
  'zhang_liao',
  'guo_jia',
  'liu_bei',
  'guan_yu',
  'zhang_fei',
  'zhao_yun',
  'zhuge_liang',
  'sun_quan',
  'zhou_yu',
  'gan_ning',
  'xiao_qiao',
  'lu_bu',
  'diao_chan',
  'hua_tuo',
  'zhang_jiao',
  'pei_yuanshao',
  'xiahou_yuan',
  'xu_chu',
  'dian_wei',
  'sima_yi',
  'zhen_ji',
  'huang_zhong',
  'ma_chao',
  'jiang_wei',
  'yue_ying',
  'lu_xun',
  'taishi_ci',
  'lu_meng',
  'da_qiao',
  'sun_ce',
  'yuan_shao',
  'gongsun_zan',
  'jia_xu',
  'lu_zhi',
]);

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
  const hasPortrait = AVAILABLE_PORTRAITS.has(generalId) && !imgFailed;

  if (hasPortrait) {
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
