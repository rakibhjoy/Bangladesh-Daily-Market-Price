import React, { useMemo, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { MapPin, CheckCircle2, Navigation } from 'lucide-react';
import { divisions, districts, markets } from '../../data/locations';
import { products } from '../../data/products';
import { useApp } from '../../context/AppContext';
import { formatCurrency, toBanglaDigits } from '../../data/i18n';

interface BangladeshMapProps {
  heightClass?: string;
}

export const BangladeshMap: React.FC<BangladeshMapProps> = ({ heightClass = 'h-[420px]' }) => {
  const { lang, marketRecords } = useApp();
  const [selectedDivisionId, setSelectedDivisionId] = useState<string>('');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('');

  const filteredDistricts = useMemo(
    () => (selectedDivisionId ? districts.filter((d) => d.divisionId === selectedDivisionId) : districts),
    [selectedDivisionId]
  );

  const visibleMarkets = useMemo(() => {
    return markets.filter((m) => {
      if (selectedDivisionId && m.divisionId !== selectedDivisionId) return false;
      if (selectedDistrictId && m.districtId !== selectedDistrictId) return false;
      return true;
    });
  }, [selectedDivisionId, selectedDistrictId]);

  const getMarketSamplePrices = (marketId: string) => {
    const sampleIds = ['potato', 'onion_local', 'miniket_rice', 'soybean_oil'];
    return sampleIds
      .map((pid) => {
        const rec = marketRecords.find(
          (r) => r.marketId === marketId && r.productId === pid && r.priceType === 'retail'
        );
        const prod = products.find((p) => p.id === pid);
        if (!rec || !prod) return null;
        return {
          name: lang === 'bn' ? prod.nameBn : prod.nameEn,
          price: rec.avgPrice,
        };
      })
      .filter(Boolean) as { name: string; price: number }[];
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Division & District Controls + Coverage List */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <div>
          <h3 className="font-bold text-ink-950 text-xs uppercase tracking-wider flex items-center gap-1.5 mb-3">
            <Navigation className="w-3.5 h-3.5 text-gov-700" />
            {lang === 'bn' ? 'বিভাগ ও জেলা নির্বাচন' : 'Division & District Filter'}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedDivisionId('');
                setSelectedDistrictId('');
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition ${
                selectedDivisionId === ''
                  ? 'bg-gov-700 text-white border-gov-700'
                  : 'bg-white text-ink-700 border-slate-300 hover:border-ink-950'
              }`}
            >
              {lang === 'bn' ? 'সব বিভাগ' : 'All'}
            </button>
            {divisions.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => {
                  setSelectedDivisionId(div.id);
                  setSelectedDistrictId('');
                }}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition ${
                  selectedDivisionId === div.id
                    ? 'bg-gov-700 text-white border-gov-700'
                    : 'bg-white text-ink-700 border-slate-300 hover:border-ink-950'
                }`}
              >
                {lang === 'bn' ? div.nameBn : div.nameEn}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-1">
            {lang === 'bn' ? 'জেলা' : 'District'}
          </label>
          <select
            value={selectedDistrictId}
            onChange={(e) => setSelectedDistrictId(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-ink-900 focus:border-gov-700 focus:outline-none focus:ring-2 focus:ring-gov-700/15"
          >
            <option value="">{lang === 'bn' ? 'সকল জেলা' : 'All Districts'}</option>
            {filteredDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {lang === 'bn' ? d.nameBn : d.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Monitored Markets List */}
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          <div className="text-[11px] font-bold text-ink-500 uppercase tracking-wider">
            {lang === 'bn'
              ? `পর্যবেক্ষিত বাজার (${toBanglaDigits(visibleMarkets.length)})`
              : `Monitored Markets (${visibleMarkets.length})`}
          </div>
          {visibleMarkets.map((mkt) => (
            <div
              key={mkt.id}
              className="p-2.5 rounded-lg border border-slate-200 bg-[#f8faf9] hover:border-gov-700/50 transition"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-bold text-xs text-ink-950 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gov-700 shrink-0" />
                    {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
                  </div>
                  <div className="text-[11px] text-ink-500 mt-0.5 pl-5">
                    {lang === 'bn' ? mkt.addressBn : mkt.addressEn}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gov-700 bg-gov-50 px-2 py-0.5 rounded tabular-nums shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  {lang === 'bn' ? toBanglaDigits(mkt.coveragePercent) : mkt.coveragePercent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaflet Map */}
      <div className="lg:col-span-2 rounded-xl overflow-hidden border border-slate-200 bg-white">
        <MapContainer
          center={[23.78, 90.35]}
          zoom={7}
          scrollWheelZoom={false}
          className={`w-full ${heightClass}`}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {visibleMarkets.map((mkt) => {
            const samples = getMarketSamplePrices(mkt.id);
            return (
              <CircleMarker
                key={mkt.id}
                center={[mkt.lat, mkt.lng]}
                radius={8}
                pathOptions={{
                  color: '#00533d',
                  fillColor: '#006a4e',
                  fillOpacity: 0.9,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="min-w-[200px] space-y-1.5">
                    <div className="font-bold text-sm text-gov-800">
                      {lang === 'bn' ? mkt.nameBn : mkt.nameEn}
                    </div>
                    <div className="text-xs text-ink-500">
                      {lang === 'bn' ? mkt.addressBn : mkt.addressEn}
                    </div>
                    <div className="text-[11px] text-gov-700 font-semibold">
                      {lang === 'bn' ? 'তদারকি কাভারেজ:' : 'Monitoring Coverage:'} {mkt.coveragePercent}%
                    </div>
                    <div className="border-t border-slate-200 pt-1.5 space-y-1">
                      {samples.map((s) => (
                        <div key={s.name} className="flex justify-between text-xs">
                          <span className="text-ink-700">{s.name}</span>
                          <span className="font-semibold text-ink-950 tabular-nums">
                            {formatCurrency(s.price, lang)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
};
