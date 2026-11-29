import React from 'react';
import { MapPin } from 'lucide-react';
import { divisions, districts, upazilas, markets } from '../../data/locations';
import { useApp } from '../../context/AppContext';

export interface LocationFilter {
  divisionId: string;
  districtId: string;
  upazilaId: string;
  marketId: string;
}

interface LocationSelectorProps {
  value: LocationFilter;
  onChange: (next: LocationFilter) => void;
  compact?: boolean;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({ value, onChange }) => {
  const { lang, t } = useApp();

  const filteredDistricts = value.divisionId
    ? districts.filter((d) => d.divisionId === value.divisionId)
    : districts;

  const filteredUpazilas = value.districtId
    ? upazilas.filter((u) => u.districtId === value.districtId)
    : upazilas;

  const filteredMarkets = markets.filter((m) => {
    if (value.upazilaId && m.upazilaId !== value.upazilaId) return false;
    if (value.districtId && m.districtId !== value.districtId) return false;
    if (value.divisionId && m.divisionId !== value.divisionId) return false;
    return true;
  });

  const selectCls =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white px-3.5 py-2.5 text-sm text-slate-800 font-medium transition focus:bg-white focus:border-gov-700 focus:outline-none focus:ring-4 focus:ring-gov-700/10';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div>
        <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-gov-700" />
          {t('division')}
        </label>
        <select
          aria-label={t('division')}
          className={selectCls}
          value={value.divisionId}
          onChange={(e) =>
            onChange({
              divisionId: e.target.value,
              districtId: '',
              upazilaId: '',
              marketId: '',
            })
          }
        >
          <option value="">{t('allDivisions')}</option>
          {divisions.map((div) => (
            <option key={div.id} value={div.id}>
              {lang === 'bn' ? div.nameBn : div.nameEn}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          {t('district')}
        </label>
        <select
          aria-label={t('district')}
          className={selectCls}
          value={value.districtId}
          onChange={(e) =>
            onChange({
              ...value,
              districtId: e.target.value,
              upazilaId: '',
              marketId: '',
            })
          }
        >
          <option value="">{t('allDistricts')}</option>
          {filteredDistricts.map((dist) => (
            <option key={dist.id} value={dist.id}>
              {lang === 'bn' ? dist.nameBn : dist.nameEn}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          {t('upazila')}
        </label>
        <select
          aria-label={t('upazila')}
          className={selectCls}
          value={value.upazilaId}
          onChange={(e) =>
            onChange({
              ...value,
              upazilaId: e.target.value,
              marketId: '',
            })
          }
        >
          <option value="">{t('allUpazilas')}</option>
          {filteredUpazilas.map((upz) => (
            <option key={upz.id} value={upz.id}>
              {lang === 'bn' ? upz.nameBn : upz.nameEn}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
          {t('market')}
        </label>
        <select
          aria-label={t('market')}
          className={selectCls}
          value={value.marketId}
          onChange={(e) =>
            onChange({
              ...value,
              marketId: e.target.value,
            })
          }
        >
          <option value="">{t('allMarkets')}</option>
          {filteredMarkets.map((mkt) => (
            <option key={mkt.id} value={mkt.id}>
              {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
