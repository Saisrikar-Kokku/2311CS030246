# Notification System Design

## Stage 1: Priority Inbox Sorting Algorithm

The Priority Inbox algorithm is designed to surface the top 10 most critical notifications to the user based on a dual-criteria sorting approach.

### Sorting Approach
1. **Primary Sort (Weight-based):** We categorize notifications by their `Type` and assign numerical weights to determine priority.
   - `Placement`: Weight 3 (Highest Priority)
   - `Result`: Weight 2
   - `Event`: Weight 1 (Lowest Priority)
   The algorithm first compares these weights in descending order to ensure the most critical types appear at the top.

2. **Secondary Sort (Recency-based):** If two notifications share the same weight (e.g., both are `Placement` notifications), the algorithm defaults to a recency-based tiebreaker.
   - It parses the `Timestamp` field into an epoch timestamp and compares them in descending order.
   - This ensures that the newest notifications of a specific type are shown before older ones of the same type.

Finally, the sorted array is sliced to return a maximum of 10 notifications for the Priority Inbox view.
