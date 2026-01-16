export interface IRegister {
  firstName: string
  lastName: string
  email: string
  phoneNo: string
  company?: string | null
  password: string
  confirm: string
  terms: boolean
  file?: string
}
