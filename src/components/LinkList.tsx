import { useState, useEffect, memo } from "react"
import {
  getLinksParam,
  deleteLinks,
} from "../services/linkService.js"
import type {
  Link,
  LinkFilter
 
} from "../types/Link"
import { isEmpty, getErrorMessage } from "../utils/commonUtils.js"
import type { Dispatch, SetStateAction } from "react"
import "./LinkList.css"
import { useNavigate } from "react-router"

interface LinksFilterProps {
  filter: LinkFilter
  setFilter: Dispatch<SetStateAction<LinkFilter>>
  setStatusMsg: Dispatch<SetStateAction<string>>
}

function LinkList({ filter, setFilter, setStatusMsg }: LinksFilterProps) {
  const [links, setLinks] = useState<Link[]>([])
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [refreshTrigger, setRefreshTrigger] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        if (filter.mainCategory.toLowerCase() === "all") {
          setFilter((prev) => ({ ...prev, mainCategory: "" }))
        }
        const response = await getLinksParam(filter)
        setLinks(response)
        setRefreshTrigger(false)
        setIsLoading(false)
        setError(null)
      } catch {
        console.log("error")
      }
    }

    fetchLinks()
  }, [filter, refreshTrigger])

  const filteredLinks = links
    .filter((link) => {
      const matchTitle = link.title
        .toLowerCase()
        .includes(filter.title.toLowerCase())
      const matchSubject = link.subject
        .toLowerCase()
        .includes(filter.subject.toLowerCase())
      const matchMainCategory =
        filter.mainCategory === "All" ||
        filter.mainCategory === "" ||
        link.mainCategory === filter.mainCategory
      const matchSubCategory =
        filter.subCategory === "All" ||
        filter.subCategory === "" ||
        link.subCategory === filter.subCategory
      return matchTitle && matchSubject && matchMainCategory && matchSubCategory
    })
    .sort((a, b) => {
      const result = Number(a.id) - Number(b.id)
      return filter.sortOrder === "DESC" ? -result : result
    })

  const handleEdit = (id: Link["id"]) => {
    navigate(`/linkedit/${id}`)
  }

  const handleDelete = (id: Link["id"]) => {
    const deleteLink = async () => {
      try {
        await deleteLinks(id)
        setRefreshTrigger(true)
        setStatusMsg(`Record Deleted: ${id}`)
      } catch (err) {
        console.log(getErrorMessage(err))
      }
    }

    deleteLink()
  }

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>


  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th colSpan={8} style={{ textAlign: "right" }}>
              <span>{`${filteredLinks.length}  record returned `}</span>
            </th>
          </tr>
          <tr>
            <th>ID</th>
            <th>URL</th>
            <th>Title</th>
            <th>Subject</th>
            <th>Main category</th>
            <th>Subcategory</th>
            <th>Date saved</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredLinks.map((link) => (
            <tr key={link.id}>
              <td>{link.id}</td>
              <td>
                <a href={link.url} target="_blank">
                  {isEmpty(link.urlName) ? link.url : link.urlName}
                </a>
              </td>
              <td>{link.title}</td>
              <td>{link.subject}</td>
              <td>{link.mainCategory}</td>
              <td>{link.subCategory}</td>
              <td>{link.date_saved}</td>
              <td>
                <button
                  className="btnLinkEdit"
                  onClick={() => handleEdit(link.id)}
                >
                  Edit
                </button>
                <button
                  className="btnLinkDelete"
                  onClick={() => handleDelete(link.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default memo(LinkList)
