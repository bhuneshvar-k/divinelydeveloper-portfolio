"use client";

import { useOs } from "@/components/os/os-context";
import { APPS } from "@/components/os/apps";

export function ApplicationsApp() {
  const { open } = useOs();
  return (
    <div className="p-8">
      <p className="label">Applications</p>
      <ul className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-4">
        {APPS.filter((app) => app.id !== "apps").map(({ id, title, icon: Icon, tile }) => (
          <li key={id}>
            <button type="button" onClick={() => open(id)} className="group flex w-full flex-col items-center gap-2 rounded-xl p-3 hover:bg-text/5">
              <span className={`flex size-14 items-center justify-center rounded-2xl border border-black/10 ${tile}`}>
                <Icon className="size-6" strokeWidth={1.5} />
              </span>
              <span className="text-center text-xs">{title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
