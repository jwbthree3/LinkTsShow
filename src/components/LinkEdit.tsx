import { useState, useEffect } from "react"
import type { ChangeEvent, SubmitEvent } from "react"
import type {
  CategoryType,
  MainCategory,
  SubCategory,
  UpdateLink,
} from "../types/Link"
import { getErrorMessage } from "../utils/commonUtils"
import { useParams, useNavigate } from "react-router"
import { Dropdown } from "./CategoryDropDown"
import {
  getCategories,
  deleteLinks,
  getLinkById,
  updateLinks,
} from "../services/linkService.js"

import "./LinkAdd.css"
import "./LinkEdit.css"

export default function LinkEdit() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [msg] = useState("")
  const [mainCategory, setMainCategory] = useState<MainCategory[]>([])
  const [subCategory, setsubCategory] = useState<SubCategory[]>([])
  const [formdata, setFormData] = useState({
    id: id,
    url: "",
    urlName: "",
    title: "",
    subject: "",
    mainCategory: "",
    subCategory: "",
    date_saved: "",
    mainCategoryNew: "",
    subCategoryNew: "",
  })
  const navigate = useNavigate()
  const NEW_OPTION = "__new__"
  const [isVisibleMain, setIsVisibleMain] = useState(false)
  const [isVisibleSub, setIsVisibleSub] = useState(false)

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const response = await getLinkById(id)
        const links = {
          id: response.data.id ?? "",
          url: response.data.url ?? "",
          urlName: response.data.urlName ?? "",
          title: response.data.title ?? "",
          subject: response.data.subject ?? "",
          mainCategory: response.data.mainCategory ?? "",
          subCategory: response.data.subCategory ?? "",
          date_saved: response.data.date_saved ?? "",
          mainCategoryNew: "",
          subCategoryNew: "",
        }

        setFormData(links)
      } catch (err) {
        setError("Error message LinkEdit.tsx:  " + getErrorMessage(err))
      } finally {
        setLoading(false)
      }
    }
    fetchLinks()
  }, [id])

  useEffect(() => {
    const fetchCategories = async (categoryType: CategoryType) => {
      try {
        const response = await getCategories(categoryType)
        if (categoryType === "mainCategory") {
          setMainCategory(response.data as MainCategory[])
        } else if (categoryType === "subCategory") {
          setsubCategory(response.data as SubCategory[])
        }
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        setLoading(false)
      }
    }

    fetchCategories("mainCategory")
    fetchCategories("subCategory")
  }, [])

  const updatedMainCategoryData = [
    { label: "All", value: "All", key: "all" },
    { label: "+ Add new...", value: NEW_OPTION, key: NEW_OPTION },
    ...mainCategory.map(({ mainCategory: label, ...rest }, index) => ({
      ...rest,
      label,
      value: label,
      key: index,
    })),
  ]

  const updatedSubCategoryData = [
    { label: "All", value: "All", key: "all" },
    { label: "+ Add new...", value: NEW_OPTION, key: NEW_OPTION },
    ...subCategory.map(({ subCategory: label, ...rest }, index) => ({
      ...rest,
      label,
      value: label,
      key: index,
    })),
  ]

  const onHandleDelete = async () => {
    const fetchLinks = async () => {
      try {
        await deleteLinks(id)
        navigate("/linklist", { state: { statusMsg: `Record Deleted: ${id}` } })
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        // setLoading(false)
        // navigate("/linklist", { state: { statusMsg: `Record Deleted: ${id}` } })
      }
    }

    fetchLinks()
  }

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelect = (e: ChangeEvent<HTMLSelectElement>) => {
    // console.log(e.target.name)
    //   console.log(e.target.value)

    if (e.target.name === "mainCategory") {
      if (e.target.value !== NEW_OPTION) {
        setFormData((prev) => ({ ...prev, mainCategory: e.target.value }))
        setIsVisibleMain(false)
      } else {
        setIsVisibleMain(true)
      }
    }

    if (e.target.name === "subCategory") {
      // console.log(e.target.value)
      if (e.target.value !== NEW_OPTION) {
        setFormData((prev) => ({ ...prev, subCategory: e.target.value }))
        setIsVisibleSub(false)
      } else {
        setIsVisibleSub(true)
      }
    }
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    // const formData = new FormData(e.currentTarget)
    // const payload = Object.fromEntries(formData.entries()) as Record<
    //   string,
    //   string
    // >

    // if (isVisibleMain && formdata.mainCategoryNew.trim()) {
    //   payload.mainCategory = formdata.mainCategoryNew.trim()
    // }

    // if (isVisibleSub && formdata.subCategoryNew.trim()) {
    //   payload.subCategory = formdata.subCategoryNew.trim()
    // }

    const payload: UpdateLink = {
      url: formdata.url,
      urlName: formdata.urlName,
      title: formdata.title,
      subject: formdata.subject,
      date_saved: formdata.date_saved,
      mainCategory:
        (isVisibleMain && formdata.mainCategoryNew.trim()) ||
        formdata.mainCategory,
      subCategory:
        (isVisibleSub && formdata.subCategoryNew.trim()) ||
        formdata.subCategory,
    }

    try {
      await updateLinks(id, payload)
      navigate("/linklist", { state: { statusMsg: `Record Updated: ${id}` } })
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div className="content link-add link-edit">
      <h1>Link Edit</h1>
      <p className="Msg">{msg}</p>
      <form id="frmEdit" onSubmit={handleSubmit}>
        <div className="add-grid">
          <label className="field">
            ID
            <input type="text" name="id" value={formdata.id} readOnly />
          </label>

          <label className="field">
            Date saved
            <input
              type="text"
              name="date_saved"
              value={formdata.date_saved}
              readOnly
            />
          </label>

          <label className="field field-wide">
            URL
            <input
              type="url"
              name="url"
              value={formdata.url}
              placeholder="https://"
              onChange={handleChange}
            />
          </label>

          <label className="field">
            URL name
            <input
              type="text"
              name="urlName"
              value={formdata.urlName}
              onChange={handleChange}
            />
          </label>

          <label className="field">
            Title
            <input
              type="text"
              name="title"
              value={formdata.title}
              onChange={handleChange}
            />
          </label>

          <label className="field field-wide">
            Subject
            <textarea
              name="subject"
              rows={3}
              value={formdata.subject}
              onChange={handleChange}
            ></textarea>
          </label>

          <div style={{ display: "block" }}>
            <label className="field" style={{ marginBottom: "5px" }}>
              Main category
              <Dropdown
                name="mainCategory"
                options={updatedMainCategoryData}
                value={formdata.mainCategory}
                onChange={handleSelect}
              />
            </label>

            <label className={` ${isVisibleMain ? "show" : "hide"}`}>
              <input
                type="text"
                name="mainCategoryNew"
                value={formdata.mainCategoryNew}
                onChange={handleChange}
                placeholder="New main category"
              />
            </label>
          </div>

          <div style={{ display: "block" }}>
            <label className="field" style={{ marginBottom: "5px" }}>
              Subcategory
              <Dropdown
                name="subCategory"
                options={updatedSubCategoryData}
                value={formdata.subCategory}
                onChange={handleSelect}
              />
            </label>

            <label className={` ${isVisibleSub ? "show" : "hide"}`}>
              <input
                type="text"
                name="subCategoryNew"
                value={formdata.subCategoryNew}
                onChange={handleChange}
                placeholder="New sub category"
              />
            </label>
          </div>
        </div>

        <div className="add-actions">
          <button id="btnUpdate" type="submit">
            Update
          </button>
          <button
            id="btnCancel"
            type="button"
            className="secondary"
            onClick={() => navigate("/linklist")}
          >
            Cancel
          </button>
          <button
            id="btnDelete"
            type="button"
            className="danger"
            onClick={onHandleDelete}
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  )
}
