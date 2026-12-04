export default function Toast({ toast }) {
  if (!toast) return null
  return (
    <div key={toast.id} className="toast pointer-events-none absolute bottom-4 left-1/2 whitespace-nowrap rounded-md bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-950 shadow-lg">
      {toast.text}
    </div>
  )
}
