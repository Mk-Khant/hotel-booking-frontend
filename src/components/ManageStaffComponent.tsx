import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { isAdmin } from "../service/AuthService";
import { createStaffApiCall, getStaffApiCall, setStaffEnabledApiCall } from "../service/StaffService";
import { getErrorMessage } from "../service/ErrorUtil";
import type { StaffDto } from "../model/staff.dto";
import ConfirmDialog from "./ConfirmDialog";
import ErrorBanner from "./ErrorBanner";

const emptyForm = { username: "", password: "", email: "", phoneNumber: "" };

export default function ManageStaffComponent() {
  const [staff, setStaff] = useState<StaffDto[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [toDisable, setToDisable] = useState<StaffDto | null>(null);

  const loadStaff = () =>
    getStaffApiCall()
      .then((res) => setStaff(res.data))
      .catch((err) => setError(getErrorMessage(err, "Failed to load receptionists.")));

  useEffect(() => {
    if (isAdmin()) loadStaff();
  }, []);

  // Password rule (backend မှာလည်း တူညီစွာ စစ်သည်)
  const rules = [
    { ok: form.password.length >= 8, text: "At least 8 characters" },
    { ok: /[A-Z]/.test(form.password), text: "One uppercase letter (A-Z)" },
    { ok: /[a-z]/.test(form.password), text: "One lowercase letter (a-z)" },
    { ok: /\d/.test(form.password), text: "One number (0-9)" },
    { ok: /[^A-Za-z0-9]/.test(form.password), text: "One special character (! @ # $ & ...)" },
  ];
  const passwordOk = rules.every((r) => r.ok);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const createHandler = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!passwordOk) {
      setError("Password does not meet all the rules below the password box.");
      return;
    }
    createStaffApiCall(form)
      .then((res) => {
        setSuccess(`Receptionist "${res.data.username}" was created. They can log in now.`);
        setForm(emptyForm);
        loadStaff();
      })
      .catch((err) => setError(getErrorMessage(err, "Failed to create the receptionist.")));
  };

  const setEnabled = (member: StaffDto, value: boolean) => {
    setError(null);
    setSuccess(null);
    setStaffEnabledApiCall(member.id, value)
      .then(() => loadStaff())
      .catch((err) => setError(getErrorMessage(err, "Failed to update the account.")));
  };

  if (!isAdmin()) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h2 className="font-display text-3xl font-semibold text-primary">Admins only</h2>
        <p className="mt-3 text-base-content/70">You do not have permission to manage receptionists.</p>
      </div>
    );
  }

  const labelClass = "mb-2 block text-sm font-medium text-base-content/70";
  const inputClass =
    "input input-bordered w-full bg-base-100 border-white/15 focus:border-primary focus:outline-primary";

  return (
    <div className="container mx-auto px-4 py-10">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Administration</p>
      <h2 className="mb-8 mt-2 font-display text-4xl font-semibold">Manage Receptionists</h2>

      <div className="mb-4">
        <ErrorBanner message={error} onClose={() => setError(null)} />
        {success && (
          <div role="alert" className="alert alert-success alert-soft flex items-start gap-3 rounded-xl border border-success/40">
            <span className="mt-0.5 text-lg">✓</span>
            <p className="flex-1 text-sm">{success}</p>
            <button type="button" className="btn btn-ghost btn-xs" onClick={() => setSuccess(null)}>
              ✕
            </button>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={toDisable !== null}
        title="Disable this account?"
        message={`"${toDisable?.username ?? ""}" will no longer be able to log in. You can enable the account again at any time.`}
        confirmText="Disable account"
        tone="warning"
        onCancel={() => setToDisable(null)}
        onConfirm={() => {
          const member = toDisable;
          setToDisable(null);
          if (member) setEnabled(member, false);
        }}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form onSubmit={createHandler} className="rounded-2xl border border-white/10 bg-base-200 p-6">
          <h3 className="mb-5 font-display text-2xl font-semibold text-primary">New receptionist</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="username" className={labelClass}>Username</label>
              <input id="username" name="username" value={form.username} onChange={handleChange}
                placeholder="e.g. reception2" className={inputClass} required minLength={3} />
            </div>
            <div>
              <label htmlFor="password" className={labelClass}>Password</label>
              <input id="password" name="password" type="password" value={form.password}
                onChange={handleChange} placeholder="Temporary password" className={inputClass} required />
              <ul className="mt-2 space-y-1 text-xs">
                {rules.map((r) => (
                  <li key={r.text} className={r.ok ? "text-success" : "text-base-content/50"}>
                    {r.ok ? "✓" : "○"} {r.text}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="name@hotel.com" className={inputClass} required />
            </div>
            <div>
              <label htmlFor="phoneNumber" className={labelClass}>Phone number</label>
              <input id="phoneNumber" name="phoneNumber" type="tel" value={form.phoneNumber}
                onChange={handleChange} placeholder="Phone number" className={inputClass} required />
            </div>
            <button type="submit" className="btn btn-primary mt-2 w-full rounded-full">
              Create account
            </button>
          </div>
        </form>

        <div className="rounded-2xl border border-white/10 bg-base-200 p-6 lg:col-span-2">
          <h3 className="mb-5 font-display text-2xl font-semibold text-primary">Receptionists</h3>
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="text-primary">
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {staff.length > 0 ? (
                  staff.map((member) => (
                    <tr key={member.id} className="hover:bg-base-300/40">
                      <td className="font-medium">{member.username}</td>
                      <td>{member.email}</td>
                      <td>{member.phoneNumber}</td>
                      <td>
                        <span className={`badge badge-sm ${member.enabled ? "badge-success" : "badge-error"}`}>
                          {member.enabled ? "Active" : "Disabled"}
                        </span>
                      </td>
                      <td>
                        {member.enabled ? (
                          <button className="btn btn-sm btn-outline btn-warning" onClick={() => setToDisable(member)}>
                            Disable
                          </button>
                        ) : (
                          <button className="btn btn-sm btn-outline btn-success" onClick={() => setEnabled(member, true)}>
                            Enable
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center text-base-content/60">
                      No receptionists yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
