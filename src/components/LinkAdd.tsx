import { useState, useEffect } from "react"
import type { ChangeEvent, SubmitEvent } from "react"
import type { CategoryType, MainCategory, SubCategory } from "../types/Link.js"
import { getErrorMessage } from "../utils/commonUtils"
import { Dropdown } from "./CategoryDropDown"
import { createLinks, getCategories } from "../services/linkService.js"
import { useNavigate } from "react-router"
import "./LinkAdd.css"




export default function LinkAdd(){
 const [formdata, setFormData] = useState({
    url: "",
    urlName: "",
    title: "",
    subject: "",
    mainCategory: "",
    subCategory: "",
    mainCategoryNew: "",
    subCategoryNew: "",
  })

  const [mainCategory, setMainCategory] = useState<MainCategory[]>([])
  const [subCategory, setsubCategory] = useState<SubCategory[]>([])
  const [msg, setMsg] = useState("")
  const [, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const NEW_OPTION = "__new__"
  const [isVisibleMain, setIsVisibleMain] = useState(false)
  const [isVisibleSub, setIsVisibleSub] = useState(false)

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

    const payload = { ...formdata }

    if (isVisibleMain && formdata.mainCategoryNew.trim()) {
      payload.mainCategory = formdata.mainCategoryNew.trim()
    }

    if (isVisibleSub && formdata.subCategoryNew.trim()) {
      payload.subCategory = formdata.subCategoryNew.trim()
    }

    try {
      await createLinks(payload)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setMsg("Record Added")
      navigate("/linklist", { state: { statusMsg: "Record Added" } })
    }
  }

  return (
    <div className="content link-add">
      <h1>Link Add</h1>
      <p className="Msg">{msg}</p>
      <form id="frmAdd" onSubmit={handleSubmit}>
        <div className="add-grid">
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
          <button id="btnSave" type="submit">
            Save
          </button>
          <button
            id="btnCancel"
            type="button"
            className="secondary"
            onClick={() => navigate("/linklist")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}