from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="ProposalPilot API", version="0.1.0")

# Allow requests from the frontend (adjust origins as needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ProposalRequest(BaseModel):
    text: str


class ProposalResponse(BaseModel):
    status: str
    proposal: str
    input_received: str


@app.get("/")
def root():
    return {"message": "ProposalPilot API is running 🚀"}


@app.post("/api/generate-proposal", response_model=ProposalResponse)
def generate_proposal(request: ProposalRequest):
    """
    Accepts a text string describing the proposal context and returns
    a generated proposal. Currently returns a dummy response.
    Replace the body of this function with LangChain/OpenAI logic later.
    """
    dummy_proposal = (
        f"Dear Client,\n\n"
        f"Thank you for reaching out. Based on your requirements, "
        f"we propose a tailored solution that addresses your core needs. "
        f"Our team will deliver high-quality results on time and within budget.\n\n"
        f"We look forward to working with you.\n\n"
        f"Best regards,\nProposalPilot"
    )

    return ProposalResponse(
        status="success",
        proposal=dummy_proposal,
        input_received=request.text,
    )
