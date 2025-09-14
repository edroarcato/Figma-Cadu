// src/utils/jobs.js

export function getJobs() {
  return JSON.parse(localStorage.getItem("jobs") || "[]")
}

export function addJob(job) {
  const jobs = getJobs()
  localStorage.setItem("jobs", JSON.stringify([...jobs, job]))
}

export function removeJob(id) {
  const jobs = getJobs().filter((j) => j.id !== id)
  localStorage.setItem("jobs", JSON.stringify(jobs))
}

export function getJobsByUser(email) {
  return getJobs().filter((j) => j.createdBy === email)
}
