# DirectImpact Platform - MVP Demo Script

This script walks through the end-to-end flow of the DirectImpact platform, from a creator's perspective and a buyer's perspective.

## Part 1: Creator Onboarding & Product Creation

**Goal:** Demonstrate how a new creator or organization can sign up, get fully onboarded, and list their first product.

**Steps:**

1.  **Navigate to the app and Sign Up:**
    *   Open the application in a browser.
    *   Click "Sign Up" and create a new account with an email and password.

2.  **Onboarding - Step 1: Create Organization:**
    *   You will be redirected to the onboarding flow.
    *   Fill in the organization's details: Name, Country, Description, and Website.
    *   Click "Create Organization & Continue".

3.  **Onboarding - Step 2: KYC Verification:**
    *   Fill in the KYC form with details for the organization and its representative.
    *   Upload the required (mock) documents.
    *   Click "Submit for Verification". A toast notification will confirm the submission.

4.  **Onboarding - Step 3: Connect Payout Method:**
    *   Choose either "Crypto Wallet" or "Bank Account".
    *   **Crypto:** Enter a wallet address and network.
    *   **Bank:** (This is simulated) Click "Connect with Stripe".
    *   Click "Connect". A toast notification will confirm success.

5.  **Onboarding - Step 4: Create Shipping Profile:**
    *   The form is pre-filled with a default "Domestic" profile.
    *   Review the default settings or customize them:
        *   Change the zone name.
        *   Add or remove countries from the zone.
        *   Add a new shipping rate (e.g., "Expedited").
    *   Click "Save Shipping Profile & Continue". A toast notification will confirm success.

6.  **Onboarding - Step 5: Asset Registry:**
    *   Drag and drop or click to upload one or more design images.
    *   For each image, provide a descriptive "Asset Name" and select a "License Type".
    *   Click "Save Assets & Complete Onboarding".

7.  **Dashboard - First Look:**
    *   You are now on the main dashboard.
    *   Notice the stats at the top are all at zero.
    *   The "My Products" section is empty.

8.  **Create a New Product:**
    *   Click the "Create New Product" button.
    *   In the dialog, select one of the assets you just uploaded.
    *   Fill in the product details: Name, Description, Type (e.g., T-Shirt), and Price.
    *   Click "Create Product".

9.  **View Product on Dashboard:**
    *   The dialog will close, and the dashboard will refresh.
    *   Your new product is now visible in the "My Products" section.

10. **View the Public Product Page:**
    *   Click on the newly created product card.
    *   This will navigate you to the public-facing product page.

---

## Part 2: Buyer Checkout Flow

**Goal:** Demonstrate how a fan or supporter can purchase a product.

**Steps:**

1.  **Navigate to the Product Page:**
    *   (You should already be on this page from the last step of Part 1).

2.  **Add to Cart:**
    *   Review the product details.
    *   Click the "Add to Cart" button.
    *   A toast notification will confirm the item was added.
    *   Notice the "Go to Checkout" button appears.

3.  **Proceed to Checkout:**
    *   Click the "Go to Checkout" button.

4.  **Complete the Checkout Form:**
    *   On the checkout page, review the order summary on the right.
    *   Fill in the "Shipping Information" form on the left.
    *   The payment section is a placeholder for the MVP, so no input is needed.

5.  **Place the Order:**
    *   Click the "Place Order" button.
    *   A toast notification will confirm the order was successful.
    *   You will be redirected back to the home page, and the cart will be empty.

---

## Part 3: (Optional) Verify Order in Dashboard

**Goal:** Show that the new order is reflected in the creator's dashboard.

**Steps:**

1.  **Log Out and Log Back In:**
    *   (If you are on a different browser/session, you may need to log back in as the creator).

2.  **Navigate to the Dashboard:**
    *   Go to the `/dashboard` page.

3.  **Check for New Order:**
    *   *Note: In the current MVP, the dashboard does not yet show orders. This is a next step for implementation.*
    *   The "Total Raised" and "Orders" stats will still be at zero. Explain that the order *was* created in the database and the next feature would be to display it here.

This concludes the MVP demo.
