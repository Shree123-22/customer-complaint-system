from groq import Groq
from dotenv import load_dotenv
import os
import json

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

MODEL = os.getenv("MODEL_NAME", "llama-3.3-70b-versatile")


def extract_complaint(text):

    prompt = f"""
You are an expert Pharmaceutical Quality Management System (QMS) AI Assistant.

Analyze the customer complaint carefully.

Extract the following fields from the complaint.

If any field is not explicitly mentioned, infer it whenever it is reasonable.

For the last three fields (severity, suggested_action, risk_assessment), DO NOT leave them blank.
Generate them professionally based on pharmaceutical GMP, Quality Assurance (QA), and Quality Management System (QMS) practices.

Return ONLY valid JSON.

JSON Format:

{{
    "customer_name": "",
    "product_name": "",
    "strength": "",
    "batch_number": "",
    "affected_quantity": "",
    "manufacturing_date": "",
    "expiry_date": "",
    "complaint_category": "",
    "complaint_description": "",
    "severity": "",
    "suggested_action": "",
    "risk_assessment": ""
}}

Severity Guidelines:

- Critical:
  Patient safety risk, contamination, sterility failure, wrong product, incorrect labeling.

- Major:
  Product quality issue affecting usability or compliance but not immediately life-threatening.

- Minor:
  Cosmetic defects or documentation issues.

Suggested Action should include appropriate CAPA recommendations such as:
- Quarantine affected batch
- Perform Root Cause Analysis
- Review Batch Manufacturing Record
- Conduct Laboratory Investigation
- Notify Quality Assurance
- Replace affected product if required
- Monitor similar batches

Risk Assessment should briefly explain:
- Possible impact on product quality
- Possible patient safety impact
- Regulatory impact
- Business impact

Complaint:

{text}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0
    )

    answer = response.choices[0].message.content.strip()

    # Remove markdown if present
    answer = answer.replace("```json", "")
    answer = answer.replace("```", "")
    answer = answer.strip()

    return json.loads(answer)