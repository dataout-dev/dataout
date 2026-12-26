function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-cream px-8 py-20">
      <span className="flex h-10 w-10 animate-pulse items-center justify-center rounded-full bg-heading text-cream text-sm font-semibold font-display">
        do
      </span>
      <div className="flex gap-1.5">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-heading/30 [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-heading/30 [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-heading/30" />
      </div>
    </div>
  )
}

export default RouteLoader
