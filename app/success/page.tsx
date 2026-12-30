export default function Success() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center max-w-md px-6">
        <div className="text-6xl mb-6">✓</div>
        <h1 className="text-4xl font-light mb-4">Thank you!</h1>
        <p className="text-lg text-neutral-600 mb-8">Your order has been placed. You'll receive a confirmation email shortly.</p>
        <a href="/" className="inline-block bg-black text-white px-8 py-3 rounded-full hover:bg-neutral-800 transition">
          Back to store
        </a>
      </div>
    </main>
  )
}