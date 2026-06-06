@app.post("/job-links")
async def job_links(data: dict):
    keyword = data["keyword"].replace(" ", "+")
    location = data["location"].replace(" ", "+")
    kw_dash = data["keyword"].replace(" ", "-")
    loc_raw = data["location"]
    
    return {
        "LinkedIn": f"https://www.linkedin.com/jobs/search/?keywords={keyword}&location={location}",
        "Indeed DE": f"https://de.indeed.com/jobs?q={keyword}&l={location}",
        "Stepstone": f"https://www.stepstone.de/jobs/{kw_dash}/in-{loc_raw}",
        "JobTeaser": f"https://www.jobteaser.com/en/job-offers?search={keyword}",
        "Arbeitsagentur": f"https://www.arbeitsagentur.de/jobsuche/suche?was={keyword}&wo={location}"
    }