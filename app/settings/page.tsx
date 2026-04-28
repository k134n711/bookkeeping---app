export default function SettingsPage() {
  return (
    <div className="container-page space-y-4">
      <h1 className="text-2xl font-bold">Business settings</h1>
      <form className="card grid gap-3 md:grid-cols-2">
        <div>
          <label className="label">Business name</label>
          <input className="input" placeholder="Your business name" />
        </div>
        <div>
          <label className="label">Business registration number</label>
          <input className="input" placeholder="Registration number" />
        </div>
        <div>
          <label className="label">VAT vendor status</label>
          <select className="input">
            <option>Not registered</option>
            <option>Registered</option>
          </select>
        </div>
        <div>
          <label className="label">VAT number</label>
          <input className="input" placeholder="VAT number" />
        </div>
        <div>
          <label className="label">Contact details</label>
          <input className="input" placeholder="Email and phone" />
        </div>
        <div>
          <label className="label">Logo upload</label>
          <input className="input" type="file" accept="image/*" />
        </div>
        <button className="btn-primary md:col-span-2" type="button">
          Save settings
        </button>
      </form>
    </div>
  );
}
