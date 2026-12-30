export interface Link{
  id: number
  url: string
  urlName: string
  title: string
  subject: string
  mainCategory: string
  subCategory: string
  date_saved: string
}


export interface LinkFilter {
  title: string
  subject: string
  mainCategory: string
  subCategory: string
  sortOrder: string
}

export type NewLink = Omit<Link, "id" | "date_saved">
export type UpdateLink = Omit<Link,"id">

export type CategoryType = "mainCategory" | "subCategory"

export type MainCategory = { mainCategory: string }
export type SubCategory = { subCategory: string }


export interface LocationState {
  statusMsg?: string
}

export interface LinkFilter {
  title: string
  subject: string
  mainCategory: string
  subCategory: string
  sortOrder: string
}



export type SortOrder = "ASC" | "DESC"