"""A shop agent that asks before it refunds.
Keys: NODNAY_CLIENT_ID, NODNAY_CLIENT_SECRET. Person: NODNAY_PERSON, the email of your own NodNay account."""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "sdk", "python"))  # in your project: pip install
from nodnay import NodNay  # noqa: E402

nodnay = NodNay(client_id=os.environ["NODNAY_CLIENT_ID"], client_secret=os.environ["NODNAY_CLIENT_SECRET"],
                api_base=os.environ.get("NODNAY_API", "https://api.nodnay.ai"))

nodnay.declare_agent("clerk", display_name="Shop clerk", description="Looks after orders", abilities=[
    {"key": "order.read", "description": "Read an order", "severity": "LOW"},
    {"key": "order.refund", "description": "Refund an order", "severity": "HIGH"}])

user = nodnay.resolve_user("email", os.environ["NODNAY_PERSON"])
if not user:
    sys.exit("Open NodNay and say yes to connecting this product, then run this again.")

answer = nodnay.guard(user, "clerk", "order.refund", summary="Refund 40 USD to Sam for order 1182",
                      if_blocked="Sam is told a person will look at it.",
                      details={"amount": 40, "order": "1182"}, wait_ms=120000)

print(f"Refunding {answer.details['amount']} USD." if answer.allowed else f"Not refunding: {answer.state}.")
