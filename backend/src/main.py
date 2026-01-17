from fastapi import FastAPI
from src import lib, config
# from config import APPLICATIONS, tutor_df, student_df

app = FastAPI()

@app.get("/")
async def root():
    return {"message": f"{lib.util_func()}"}

@app.get("/grade")
async def root():
    return {"message": "Grade"}

@app.get("/subjects-of-interest")
async def processSubjectsOfInterest():
    return {"subjectsOfInterest" : "Math"}

@app.get("/number-of-tutor-applications-over-time")
async def processNumberOfTutorApplicationsOverTime():
    return {
        "numberOfTutorApplicationsOverTime": "10000"
    }
