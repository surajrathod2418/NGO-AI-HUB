from fastapi import APIRouter

router = APIRouter(
    prefix="/volunteers",
    tags=["Volunteers"]
)

# Sample volunteer data
volunteers = [
    {
        "id": 1,
        "name": "Rahul Sharma",
        "email": "rahul@example.com",
        "skills": "Teaching"
    },
    {
        "id": 2,
        "name": "Priya Singh",
        "email": "priya@example.com",
        "skills": "Medical"
    },
    {
        "id": 3,
        "name": "Arjun Kumar",
        "email": "arjun@example.com",
        "skills": "Fundraising"
    }
]


@router.get("/")
def get_all_volunteers():
    return {
        "count": len(volunteers),
        "volunteers": volunteers
    }


@router.get("/{volunteer_id}")
def get_volunteer(volunteer_id: int):
    for volunteer in volunteers:
        if volunteer["id"] == volunteer_id:
            return volunteer

    return {
        "message": "Volunteer not found"
    }


@router.post("/")
def create_volunteer(volunteer: dict):
    volunteer["id"] = len(volunteers) + 1
    volunteers.append(volunteer)

    return {
        "message": "Volunteer added successfully",
        "volunteer": volunteer
    }