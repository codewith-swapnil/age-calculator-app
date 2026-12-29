import Script from 'next/script';

export default function AdUnit({ id, slot, style, ...rest }) {
  return (
    <div className="no-print my-10 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
      <p className="mb-2 text-xs text-slate-500">Advertisement</p>
      <ins className="adsbygoogle" style={style} data-ad-client="ca-pub-4062060956100997" data-ad-slot={slot} {...rest}></ins>
      <Script id={id}>{`(adsbygoogle = window.adsbygoogle || []).push({});`}</Script>
    </div>
  );
}
