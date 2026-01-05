export default function CheckoutPlaceholder() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <p className="text-sm text-muted-foreground mt-2">
        This is a placeholder. On request, I can connect Stripe Checkout or Payments and enable real upgrades.
      </p>
      <a href="/pricing" className="mt-6 inline-flex text-sm text-blue-600 hover:underline">
        Back to Pricing
      </a>
    </main>
  )
}
