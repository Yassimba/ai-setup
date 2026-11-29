# When to mock

Mock or fake only at **system boundaries**:

- External APIs (payment, email)
- Time and randomness
- The database and the file system, in unit tests. Integration tests run on the real ones (a test database, a temporary directory): that wiring is what they prove.

Everything you control runs as the real thing: your own modules and their internal collaborators.

## Designing for mockability

Give each system boundary an interface that is easy to fake.

**1. Use dependency injection**

Pass external dependencies in rather than creating them internally:

```typescript
// Easy to mock
function processPayment(order, paymentClient) {
  return paymentClient.charge(order.total);
}

// Hard to mock
function processPayment(order) {
  const client = new StripeClient(process.env.STRIPE_KEY);
  return client.charge(order.total);
}
```

**2. Prefer SDK-style interfaces over generic fetchers**

Create one function per external operation, so each fake returns one shape and the test shows which operations it exercises:

```typescript
// GOOD: Each function is independently mockable
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch('/orders', { method: 'POST', body: data }),
};

// BAD: Mocking requires conditional logic inside the mock
const api = {
  fetch: (endpoint, options) => fetch(endpoint, options),
};
```
