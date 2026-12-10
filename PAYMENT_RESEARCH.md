# Payment gateway research for Heliant Hook

Researched 16 October 2026. This is a choice of provider, not the build. Fees and onboarding rules change, so the signed merchant agreement wins over any number below.

## What to use

Use **PayFast** ([gopayfast.com](https://gopayfast.com/)) as the one gateway for Pakistani customers.

One PayFast checkout can take the ways people in Pakistan already pay:

- JazzCash and Easypaisa
- Visa, Mastercard, UnionPay, and PayPak
- A bank account
- Raast, as a QR code or as a request sent to the customer’s banking app

Heliant Hook is a small made-to-order shop. Prices are in PKR, payment is in full before stitching starts, and the site is a custom React shop with a Django API. PayFast has a REST API for that kind of site. It is not limited to a Shopify or WooCommerce plugin.

Do not open a JazzCash merchant account and an Easypaisa merchant account as well. That is two contracts, two settlements, and two callbacks to keep correct. PayFast already sits in front of those wallets.

## Why not Stripe

The development plan says to charge cards with Stripe. That does not fit this shop.

Stripe’s own country list does not include Pakistan. A business registered in Pakistan cannot open a Stripe merchant account or settle into a Pakistani bank. A US company can sometimes get Stripe, but that still does not add JazzCash, Easypaisa, Raast, or PKR settlement. It solves a different problem.

PayPal is the same kind of mismatch. It is not a normal checkout for a Pakistan-registered shop taking PKR.

## The close second

**Safepay** ([safepay.com.pk](https://safepay.com.pk/)) is the other serious option. Its API, hosted checkout, and webhooks are the easiest to wire into Django. Published card pricing is simple, and Raast is documented.

Safepay’s own older help article lists Easypaisa and Abhi as wallets, and its current docs focus on cards and Raast. JazzCash coverage is claimed in outside write-ups, not in the pricing page used here. If the signed Safepay agreement includes JazzCash and Easypaisa, Safepay is a fair substitute. If it does not, stay with PayFast. Pakistani customers who live in those two wallets will abandon a card-only pay step.

## What the others are for

| Option | Use it when | Leave it for now |
| --- | --- | --- |
| PayFast | The website checkout | This is the one to integrate |
| Safepay | PayFast onboarding stalls, and their agreement includes the wallets your customers use | Second choice |
| JazzCash alone | You only want the JazzCash app, cards, and JazzCash shop tokens | Misses Easypaisa customers |
| Easypaisa alone | You only want the Easypaisa app and shop tokens | Their public gateway page does not list cards |
| Bank Alfalah Alfa | Volume is high enough to negotiate, or you want a payment link for an Instagram order | Heavier than this shop needs for the website |
| Stripe or PayPal | A foreign company selling in foreign currency | Wrong rails for this shop |

JazzCash publishes 2% inclusive of tax for a mobile account, a card, and an over-the-counter token, with no setup or annual fee. Easypaisa publishes 1% inclusive of tax for a mobile account and 2% for a shop token, with daily settlement on the mobile account. Those rates are attractive, and each brand is familiar. Together they are still more work than one PayFast checkout, and neither one covers the other brand’s wallet.

## What it costs

These are published rates, not a quote. PayFast says its rates exclude service tax. Ask them to write down the tax, the setup fee, and the settlement day before you sign. Their pricing page and an older FAQ do not use the same single percentage, and a third-party page mentions a PKR 20,000 setup fee that the official pricing page does not.

PayFast, from [gopayfast.com/pricing](https://gopayfast.com/pricing/):

| How the customer pays | Published fee |
| --- | --- |
| Raast QR | 0.60% |
| Raast request to pay | 0.95% |
| Bank account | 2.20% |
| JazzCash or Easypaisa wallet | 2.20% |
| Pakistani debit or credit card | 2.95% |
| International card | 3.50% |

Safepay, from [safepay.com.pk/pricing](https://safepay.com.pk/pricing):

| How the customer pays | Published fee |
| --- | --- |
| Pakistani card | 2.9% + PKR 30 |
| International card | that rate, plus 0.3% |
| Raast | 1.5% |

On a PKR 4,500 piece, before tax:

- PayFast Raast QR is about PKR 27
- PayFast wallet is about PKR 99
- PayFast local card is about PKR 133
- Safepay Raast is about PKR 68
- Safepay local card is about PKR 161

Settlement of two or three working days is enough. A piece already takes 10–15 working days to make, and stitching should not start until the payment is confirmed. Instant settlement is not worth a second gateway.

## How it should sit in this shop

Checkout today is a sample. The customer types a pretend card, Django saves the order with `sample` set, and the confirmation page says no payment was taken. A real gateway replaces that pretend card step. Card numbers never come to the Heliant server.

The safe shape is a hosted PayFast page:

1. The customer fills in name, address, and delivery on `/checkout`, as they do now.
2. Django saves an order that is not paid and not ready to stitch. Keep the making status separate from payment. `pending` today means “the order exists,” which is easy to confuse with “the money arrived.”
3. Django asks PayFast for a payment session for that order number and the amount in PKR. The secret key stays in the Railway backend environment.
4. The browser goes to PayFast. The customer pays there with a wallet, a card, a bank, or Raast.
5. PayFast calls a Django webhook. Django checks the signature, checks the amount matches the order, and only then marks the order paid.
6. The confirmation page reads that paid order. A browser redirect back to the shop is not proof of payment. A customer can be sent back after a failure, or the webhook can arrive a few seconds later.
7. A declined or abandoned payment stays on checkout with a short message. The order is not shown to the studio as something to stitch.
8. The same webhook received twice must not create a second paid order.

Amounts in the database are cents, so PKR 84 is stored as `8400`. Confirm whether PayFast wants rupees or paisa for that order, and convert in one place on the server.

The shop policy is full payment in advance, and that payment is not refunded as a change of mind. Keep that policy. Still leave the gateway’s refund action available for a double charge or an order the studio cannot make. Those are not the same as a customer cancelling a handmade piece.

The design notes already say not to restyle the payment provider’s own fields. A hosted PayFast page does that naturally. Small payment marks under the pay button can stay within the existing 28px height.

## What to gather before applying

PayFast’s public FAQ says an NTN is required, including for an individual. Have these ready:

- NTN
- CNIC
- The bank account that should receive settlements
- The live shop URL, `https://www.helianthook.store`
- A short description of handmade crochet, paid in full before making

Apply, use the sandbox keys on Railway, and place test orders before any live key is added. Do not put the merchant secret in the React app or in `frontend` environment variables.

## What not to build

- Do not connect the current card number, expiry, and security-code fields to a real processor. Those fields are a sample, and storing or relaying real card data is the wrong job for this app.
- Do not mark an order paid because the browser landed on `/checkout/confirmation`.
- Do not add cash on delivery. It fights the advance-payment policy.
- Do not add Stripe beside PayFast “for later.” It does not settle this shop’s PKR sales.
