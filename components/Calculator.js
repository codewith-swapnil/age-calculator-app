import { useEffect, useRef, useState } from 'react';
import MessageBox from './MessageBox';
import { calculateAge, parseDate, todayString } from '../lib/age';

const number = (n) => n.toLocaleString('en-US');
const plural = (n, unit) => `${number(n)} ${unit}${n === 1 ? '' : 's'}`;
const longDate = (date) =>
  date.toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

const inputClass =
  'mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100';
const secondaryButton =
  'rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700';

export default function Calculator() {
  const [dob, setDob] = useState('');
  const [asOf, setAsOf] = useState('');
  const [today, setToday] = useState('');
  const [result, setResult] = useState(null);
  const [notice, setNotice] = useState(null);
  const resultRef = useRef(null);
  const timer = useRef(null);

  const notify = (message, type) => {
    clearTimeout(timer.current);
    setNotice({ message, type });
    timer.current = setTimeout(() => setNotice(null), 4000);
  };

  const run = (dobValue, asOfValue) => {
    const birth = parseDate(dobValue);
    const target = parseDate(asOfValue);
    setResult(null);
    if (!birth) return notify('Please enter a valid date of birth.', 'error');
    if (!target) return notify('Please enter a valid "age on" date.', 'error');
    const age = calculateAge(birth, target);
    if (!age) return notify('The date of birth must be on or before the "age on" date.', 'error');
    setResult({ ...age, birth, target, dobValue, asOfValue });
    if (typeof window.gtag !== 'undefined') {
      window.gtag('event', 'click', { event_category: 'Calculator', event_label: 'Calculate Button' });
    }
  };

  useEffect(() => {
    const now = todayString();
    setToday(now);
    // Shared links use the #fragment, which browsers do not send to the server.
    // The older ?dob= form still works.
    const shared = new URLSearchParams(window.location.hash.slice(1));
    const dobParam = shared.get('born') || new URLSearchParams(window.location.search).get('dob');
    const target = shared.get('on') || now;
    setAsOf(target);
    if (dobParam) {
      setDob(dobParam);
      run(dobParam, target);
    }
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [result]);

  const share = async () => {
    const on = result.asOfValue === today ? '' : `&on=${result.asOfValue}`;
    const url = `${window.location.origin}${window.location.pathname}#born=${result.dobValue}${on}`;
    try {
      await navigator.clipboard.writeText(url);
      notify('Link copied. It includes the date of birth.', 'success');
    } catch {
      notify('Your browser blocked copying the link.', 'error');
    }
  };

  const edit = (setter) => (e) => {
    setter(e.target.value);
    setResult(null);
  };

  return (
    <section aria-label="Age calculator" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
      <MessageBox message={notice?.message} type={notice?.type} show={Boolean(notice)} />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          run(dob, asOf);
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor="dob" className="font-semibold text-slate-900">Date of birth</label>
            <input id="dob" type="date" autoComplete="bday" max={asOf || today} value={dob} onChange={edit(setDob)} className={`${inputClass} scroll-mt-32`} />
          </div>
          <div className="min-w-0">
            <label htmlFor="as-of" className="font-semibold text-slate-900">Age on this date</label>
            <input id="as-of" type="date" value={asOf} onChange={edit(setAsOf)} className={inputClass} />
          </div>
        </div>
        <button type="submit" className="mt-6 w-full rounded-xl bg-blue-700 py-3.5 text-lg font-bold text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200">
          Calculate age
        </button>
        <p className="mt-3 text-center text-sm text-slate-500">Calculated in your browser. We never store your date of birth.</p>
      </form>

      <div ref={resultRef} aria-live="polite" className="scroll-mt-24">
        {result && (
          <div id="result" className="mt-8 border-t border-slate-200 pt-8">
            <p className="text-center font-medium text-slate-600">
              {result.isBirthday ? '🎉 Happy birthday! Exact age' : 'Exact age'} on {longDate(result.target)}
            </p>
            <p id="ageDisplay" className="mt-2 text-center text-2xl font-extrabold text-blue-700 sm:text-4xl">
              {plural(result.years, 'year')}, {plural(result.months, 'month')}, {plural(result.days, 'day')}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
              {[
                ['Months', result.totalMonths],
                ['Weeks', result.totalWeeks],
                ['Days', result.totalDays],
                ['Hours', result.totalHours],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse rounded-xl bg-slate-50 p-4">
                  <dt className="text-sm text-slate-600">Total {label.toLowerCase()}</dt>
                  <dd className="text-xl font-bold text-slate-900">{number(value)}</dd>
                </div>
              ))}
            </dl>

            <dl className="mt-6 divide-y divide-slate-200 text-sm sm:text-base">
              {[
                ['Born on', longDate(result.birth)],
                ['Next birthday', `${longDate(result.nextBirthday)} (turning ${result.turning}, in ${plural(result.daysToBirthday, 'day')})`],
                [`${number(result.milestoneDays)} days old`, longDate(result.milestoneDate)],
                ['Zodiac sign', result.zodiac],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="font-medium text-slate-600">{label}</dt>
                  <dd className="font-semibold text-slate-900 sm:text-right">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="no-print mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={share} className={secondaryButton}>Copy link to result</button>
              <button type="button" onClick={() => window.print()} className={secondaryButton}>Print result</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
