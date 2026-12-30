import { useRef, useState, useEffect } from "react"
import type {ChangeEvent, SubmitEvent } from "react"
//import type { Dispatch, SetStateAction, ChangeEvent, SubmitEvent } from "react"
import type {
  CategoryType,
  LocationState,
  MainCategory,
  SubCategory,
  Link,
  LinkFilter,
  SortOrder

} from "../types/Link"
import { getCategories } from "../services/linkService"
import { getErrorMessage } from "../utils/commonUtils"
import LinkList from "./LinkList"
import { Dropdown } from "./CategoryDropDown"
import { useLocation } from "react-router"
import "./Link.css"

// interface LinksFilterProps {
//   mainCategory: MainCategory[]
//   srtOrder: SortOrder
//   setSrtOrder: Dispatch<SetStateAction<SortOrder>>
// }

export default function Link() {
  const formRef = useRef<HTMLFormElement>(null)
  const initialState = {
    title: "",
    subject: "",
    mainCategory: "",
    subCategory: "",
    sortOrder: "",
    numRows: "10000",
  }

  const [filter, setFilter] = useState<LinkFilter>({
    title: "",
    subject: "",
    mainCategory: "",
    subCategory: "",
    sortOrder: "DESC",
  })

  const [formdata, setFormData] = useState(initialState)
  const [mainCategory, setMainCategory] = useState<MainCategory[]>([])
  const [subCategory, setsubCategory] = useState<SubCategory[]>([])
  const [error, setError] = useState<string | null>(null)
  const [selectedMainCategory, setSelectedMainCategory] = useState("")
  const [selectedSubCategory, setSelectedSubCategory] = useState("")
  const location = useLocation()
  const [srtOrder, setSrtOrder] = useState<SortOrder>("DESC")


  const [statusMsg, setStatusMsg] = useState(
    () => (location.state as LocationState | null)?.statusMsg ?? "",
  )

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
    ...mainCategory.map(({ mainCategory: label, ...rest }, index) => ({
      ...rest,
      label,
      value: label,
      key: index,
    })),
  ]

  const updatedSubCategoryData = [
    { label: "All", value: "All", key: "all" },
    ...subCategory.map(({ subCategory: label, ...rest }, index) => ({
      ...rest,
      label,
      value: label,
      key: index,
    })),
  ]

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSortClick = () => {
    setStatusMsg("")
    const next = srtOrder === "DESC" ? "ASC" : "DESC"
    setSrtOrder(next)
    setFilter((prev) => ({ ...prev, sortOrder: next }))
  }

  const handleClear = () => {
    setStatusMsg("")
    setFormData(initialState)
    setSelectedMainCategory("")
    setSelectedSubCategory("")
    setTimeout(() => {
      formRef.current?.requestSubmit()
    }, 0)
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const { elements } = e.currentTarget
    const fieldValue = (name: string) =>
      (elements.namedItem(name) as HTMLInputElement).value
    setStatusMsg("")
    setFilter((prev) => ({
      ...prev,
      title: fieldValue("title"),
      subject: fieldValue("subject"),
      mainCategory: selectedMainCategory,
      subCategory: selectedSubCategory,
      sortOrder: fieldValue("sortOrder"),
    }))
  }

  if (error) return <p>Error: {error}</p>

  return (
    <>
      <div className="content">
        <h1>Links</h1>
        <p className="Msg">{statusMsg}</p>
        <div>
          <form id="frmFilter" ref={formRef} onSubmit={handleSubmit}>
            <div>
              <label>
                Title
                <input
                  type="search"
                  name="title"
                  value={formdata.title}
                  onChange={handleChange}
                />
              </label>
              <label>
                Subject
                <input
                  type="search"
                  name="subject"
                  value={formdata.subject}
                  onChange={handleChange}
                />
              </label>
              <label className="ddlselect">
                Main category
                <Dropdown
                  name="mainCategory"
                  options={updatedMainCategoryData}
                  value={selectedMainCategory}
                  onChange={(e) => setSelectedMainCategory(e.target.value)}
                />
              </label>
              <label className="ddlselect">
                Subcategory
                <Dropdown
                  name="subCategory"
                  options={updatedSubCategoryData}
                  value={selectedSubCategory}
                  onChange={(e) => setSelectedSubCategory(e.target.value)}
                />
              </label>
              <label>
                Sort
                <button
                  type="button"
                  name="sortOrder"
                  value={srtOrder}
                  onClick={handleSortClick}
                >
                  {srtOrder}
                </button>
              </label>
            </div>

            <div className="actions">
              <button id="btnSubmit" type="submit">
                Search
              </button>
              <button id="btnClear" type="button" onClick={handleClear}>
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
      <LinkList filter={filter} setFilter={setFilter} setStatusMsg={setStatusMsg}  />
    </>
  )
}
