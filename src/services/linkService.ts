import axios from "axios"
import type { Link, LinkFilter, NewLink, UpdateLink } from "../types/Link"

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
})

async function getLinkById(id: number) {
  const params = new URLSearchParams({
    id: id.toString(),
  })

  try {
    const response = await api.get("/api/links", { params })
    return response
  } catch (error) {
    console.error("Error fetching categories:", error)
    throw error
  }
}

async function getLinksParam(filters: LinkFilter) {
  const cleanParams = Object.fromEntries(
    Object.entries(filters).filter(
      ([value]) => value !== "" && value !== null && value !== undefined,
    ),
  )

  try {
    const response = await api.get<Link[]>("api/links", { params: cleanParams })
    return response.data
  } catch (error) {
    console.error("Error fetching links:", error)
    throw error
  }
}

//Categories
async function getCategories(type: string) {
  const params = new URLSearchParams({
    catType: type,
  })

  try {
    const response = await api.get("/api/links", { params })
    //console.log(response.data)
    return response
  } catch (error) {
    console.error("Error fetching categories:  ", error)
    throw error
  }
}

async function createLinks(data: NewLink) {
  try {
     await api.post("/api/links", {
      url: data.url,
      urlName: data.urlName,
      title: data.title,
      subject: JSON.stringify(data.subject),
      mainCategory: data.mainCategory,
      subCategory: data.subCategory,
    })
  } catch (error) {
    console.error("Error adding record: ", error)
    throw error
  }
}

const deleteLinks = (id: number) => api.delete(`/api/links?id=${id}`)
// const updateLinks = (id, post) =>  api.put(`/api/links/${id}`, JSON.stringify(post))

const updateLinks = (id: number, post: UpdateLink) =>
  api.patch("/api/links", { ...post, id })

//const updateLinks = (id: Link["id"], post: Record<string, string>) =>  api.patch("/api/links", { ...post, id })

export {
  getLinkById,
  getLinksParam,
  getCategories,
  deleteLinks,
  createLinks,
  updateLinks,
}
