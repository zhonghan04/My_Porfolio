export default function Loading() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-32 flex justify-center">
      <div
        className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
        style={{ borderColor: "var(--color-primary)", borderTopColor: "transparent" }}
      />
    </div>
  );
}
