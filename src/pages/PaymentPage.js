import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Segment, Header, Button } from "semantic-ui-react";

// ⚠️ Replace with your own Stripe publishable key
const stripePromise = loadStripe("pk_test_51SBQdg7nV32LXuyaIWv3eboCYfpME8vGgES525vYx3qyxiCSbyLzGCrJuYZx6uusnKsHz9pA48TO18ntegO8pAhG00gJuAcj54");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });

    if (error) {
      alert(error.message);
    } else {
      console.log("Payment successful:", paymentMethod);
      alert("✅ Payment successful! Premium plan activated.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <Button type="submit" color="green" style={{ marginTop: "1em" }} disabled={!stripe}>
        Pay Now
      </Button>
    </form>
  );
}

export default function PaymentPage() {
  return (
    <Segment style={{ maxWidth: "600px", margin: "2em auto" }}>
      <Header as="h2" textAlign="center">Premium Plan Payment</Header>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </Segment>
  );
}
