
import json
import uuid
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from threading import Barrier

URL = "http://localhost:8080/api/tickets"
QUEUE_ID = 1
TOTAL = 10

barrier = Barrier(TOTAL)

def create_ticket(i):
    payload = json.dumps({
        "queueId": QUEUE_ID,
        "visitorIdentifier": f"same-visitor-concurrency-test"
        # "visitorIdentifier": f"concurrent-{uuid.uuid4()}"
    }).encode()

    request = Request(
        URL,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    barrier.wait()

    try:
        with urlopen(request, timeout=30) as response:
            return response.status, json.load(response)
    except HTTPError as e:
        return e.code, e.read().decode()

with ThreadPoolExecutor(max_workers=TOTAL) as executor:
    results = list(executor.map(create_ticket, range(TOTAL)))

successful = [
    body for status, body in results if status == 201
]
numbers = [ticket["ticketNumber"] for ticket in successful]

print("HTTP statuses:", [status for status, _ in results])
print("Successful requests:", len(successful))
print("Ticket numbers:", sorted(numbers))
print("Unique numbers:", len(set(numbers)))
print("PASSED:", len(successful) == TOTAL and len(set(numbers)) == TOTAL)
