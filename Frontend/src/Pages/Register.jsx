import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthShell, Field, buttonClass } from './Login';

// onRegister: async ({ name, mobile, village, password }) => {}  Throw an Error to show its message.
const Register = ({ lang = 'en', onRegister }) => {
  const t = (en, hi) => (lang === 'hi' ? hi : en);
  const [form, setForm] = useState({ name: '', mobile: '', village: '', password: '', confirm: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (form.password !== form.confirm) return setMessage(t('Passwords do not match.', 'पासवर्ड मेल नहीं खाते।'));
    if (!onRegister) return setMessage(t('Registration is not connected yet.', 'रजिस्ट्रेशन अभी जुड़ा नहीं है।'));
    setBusy(true);
    try {
      const { confirm, ...user } = form;
      await onRegister(user);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title={t('Create your account', 'अपना खाता बनाएं')} subtitle={t('Book transport, workers and rides from your village.', 'अपने गाँव से वाहन, कारीगर और सवारी बुक करें।')}>
      <form onSubmit={submit} className="space-y-4">
        <Field label={t('Full name', 'पूरा नाम')} autoComplete="name" value={form.name} onChange={set('name')} />
        <Field label={t('Mobile number', 'मोबाइल नंबर')} type="tel" autoComplete="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" title={t('Enter a 10-digit mobile number', '10 अंकों का मोबाइल नंबर लिखें')} value={form.mobile} onChange={set('mobile')} />
        <Field label={t('Village or town', 'गाँव या शहर')} value={form.village} onChange={set('village')} />
        <Field label={t('Password (at least 8 characters)', 'पासवर्ड (कम से कम 8 अक्षर)')} type="password" autoComplete="new-password" minLength={8} value={form.password} onChange={set('password')} />
        <Field label={t('Confirm password', 'पासवर्ड दोबारा लिखें')} type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
        {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
        <button type="submit" disabled={busy} className={buttonClass}>
          {busy ? t('Creating account…', 'खाता बन रहा है…') : t('Create account', 'खाता बनाएं')}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">
        {t('Already have an account?', 'पहले से खाता है?')}{' '}
        <Link to="/login" className="font-bold text-[#1d6f3d] underline">{t('Log in', 'लॉगिन करें')}</Link>
      </p>
    </AuthShell>
  );
};

export default Register;