import commonAPI from "./commonApi"

const baseURL = "http://localhost:4000"

export const signup = async()=> {
    return commonAPI('post',`${baseURL}/api/register`)
}
export const login = async(data:any)=> {
    return commonAPI('post',`${baseURL}/api/login`,data)
}
export const fetchAllProducts = async()=>{
    return commonAPI('get',`${baseURL}/api/getAllProduct`)
}

export const fetchRecentHistory = async()=>{
    return commonAPI('get',`${baseURL}/api/getStockHistory`)
}

export const addProduct = async(data:any)=>{
    return commonAPI('post',`${baseURL}/api/addProduct`,data)
}

export const editProduct = async(id:number,data:any)=>{
    return commonAPI('patch',`${baseURL}/api/${id}/updateProduct`,data)
}

export const deleteProduct = async(id:number)=>{
    return commonAPI('delete',`${baseURL}/api/${id}/deleteProduct`)
}

export const fetchAllSuppliers = async()=>{
    return commonAPI('get',`${baseURL}/api/getAllSupplier`)
}

export const addStockHistory = async(data:any)=>{
    return commonAPI('post',`${baseURL}/api/addstockHistory`,data)
}

export const fetchStockHistory = async()=>{
    return commonAPI('get',`${baseURL}/api/getStockHistory`)
}

export const addStockEntry = async(data:any)=>{
    return commonAPI('post',`${baseURL}/api/addEntry`,data)
}

export const addSupplier = async(data:any)=>{
    return commonAPI('post',`${baseURL}/api/addSupplier`,data)
}

export const updateSupplier = async(id:number,data:any)=>{
    return commonAPI('post',`${baseURL}/api/${id}/updateSupplier`,data)
}

export const deleteSupplier = async(id:number)=>{
    return commonAPI('post',`${baseURL}/api/${id}/deleteSupplier`)
}
