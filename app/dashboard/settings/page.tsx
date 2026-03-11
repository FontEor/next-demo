import Link from 'next/link';

export default function Settings() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
          >
            ← Back
          </Link>
          <h1 className="text-4xl font-bold text-black dark:text-white">
            Settings
          </h1>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Account Settings */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-2xl font-semibold text-black dark:text-white">
              Account Settings
            </h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-black placeholder-zinc-400 focus:border-black focus:outline-none dark:border-zinc-600 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-500 dark:focus:border-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-black placeholder-zinc-400 focus:border-black focus:outline-none dark:border-zinc-600 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-500 dark:focus:border-white"
                />
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-2xl font-semibold text-black dark:text-white">
              Notifications
            </h2>
            <div className="mt-6 space-y-4">
              {[
                { id: 'email', label: 'Email Notifications', checked: true },
                { id: 'push', label: 'Push Notifications', checked: false },
                { id: 'sms', label: 'SMS Notifications', checked: false },
              ].map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={item.id}
                    defaultChecked={item.checked}
                    className="h-4 w-4 cursor-pointer rounded border-zinc-300 text-black focus:ring-2 focus:ring-black dark:border-zinc-600 dark:bg-zinc-900 dark:text-white"
                  />
                  <label
                    htmlFor={item.id}
                    className="cursor-pointer text-sm font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    {item.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-2xl font-semibold text-black dark:text-white">
              Privacy & Security
            </h2>
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Profile Visibility
                </label>
                <select className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-black dark:border-zinc-600 dark:bg-zinc-900 dark:text-white">
                  <option>Public</option>
                  <option>Private</option>
                  <option>Friends Only</option>
                </select>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex gap-4">
            <button className="inline-flex items-center gap-2 rounded-lg bg-black px-6 py-2 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
              Save Changes
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-6 py-2 text-black hover:bg-zinc-50 dark:border-zinc-800 dark:text-white dark:hover:bg-zinc-900">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
