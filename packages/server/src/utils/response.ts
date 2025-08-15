import { Response as ExpressResponse } from 'express'

interface Response<T = any> {
  success: boolean
  message?: string
  data?: T
  meta?: any
  error?: Error
  location?: string
  httpCode?: number
}

export class ApiResponse<T = any> {
    private response: Partial<Response<T>> = {
        success: true,
    }

  withHttpCode(code: number): this {
    this.response.httpCode = code
    return this
  }

  withMessage(message: string): this {
    this.response.message = message
    return this
  }

  withData(data: T): this {
    this.response.data = data
    return this
  }

  withMeta(meta: any): this {
    this.response.meta = meta
    return this
  }

  withLocation(location: string): this {
    this.response.location = location
    return this
  }


  send(res: ExpressResponse) {
    res.status(this.response.httpCode ?? 200).json(this.response)
  }

  redirect(res: ExpressResponse) {
    res.redirect(this.response.httpCode ?? 302, this.response.location ?? '/')
  }
}
