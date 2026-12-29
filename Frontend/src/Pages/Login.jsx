import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

// Shared with Register.jsx
export const AuthShell = ({ title, subtitle, children }) => (
  <section className="min-h-[calc(100vh-5rem)] bg-[#f2f5ee] px-5 py-12 flex items-center justify-center">
    <div className="w-full max-w-md overflow-hidden bg-white rounded-[28px] border border-[#e3e8dc] shadow-xl">
      <div className="bg-gradient-to-br from-[#0e2d1e] to-[#235c3e] px-7 py-8 text-white">
        <h1 className="font-display text-3xl font-extrabold">{title}</h1>
        <p className="mt-1 text-sm text-white/80">{subtitle}</p>
      </div>
      <div className="h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
      <div className="p-7">{children}</div>
    </div>
  </section>
);

export const Field = ({ label, type = 'text', ...props }) => {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <label className="block text-xs font-bold text-[#141c17]">
      {label}
      <span className="relative mt-1.5 block">
        <input
          {...props}
          required
          type={isPassword && show ? 'text' : type}
          className="w-full rounded-xl border border-[#d7ddd2] px-3.5 py-3 pr-11 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </span>
    </label>
  );
};

export const buttonClass = 'w-full rounded-full bg-amber-500 hover:bg-amber-600 disabled:opacity-60 py-3 font-bold text-[#141c17]';

// onLogin: async ({ mobile, password }) => {}  Throw an Error to show its message.
const Login = ({ lang = 'en', onLogin }) => {
  const t = (en, hi) => (lang === 'hi' ? hi : en);
  const [form, setForm] = useState({ mobile: '', password: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!onLogin) return setMessage(t('Login is not connected yet.', 'लॉगिन अभी जुड़ा नहीं है।'));
    setBusy(true);
    try {
      await onLogin(form);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title={t('Welcome back', 'वापसी पर स्वागत है')} subtitle={t('Log in to book and track your trips.', 'बुकिंग और ट्रैकिंग के लिए लॉगिन करें।')}>
      <form onSubmit={submit} className="space-y-4">
        <Field label={t('Mobile number', 'मोबाइल नंबर')} type="tel" autoComplete="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" title={t('Enter a 10-digit mobile number', '10 अंकों का मोबाइल नंबर लिखें')} value={form.mobile} onChange={set('mobile')} />
        <Field label={t('Password', 'पासवर्ड')} type="password" autoComplete="current-password" value={form.password} onChange={set('password')} />
        {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
        <button type="submit" disabled={busy} className={buttonClass}>
          {busy ? t('Logging in…', 'लॉगिन हो रहा है…') : t('Log in', 'लॉगिन करें')}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">
        {t('New here?', 'नए हैं?')}{' '}
        <Link to="/register" className="font-bold text-[#1d6f3d] underline">{t('Create an account', 'खाता बनाएं')}</Link>
      </p>
    </AuthShell>
  );
};

export default Login;