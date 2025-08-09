import { ServiceBase } from "./serviceBase";

export class productServices extends ServiceBase{
    static getProducts = async () => {
        const productResponse = await fetch(this.getUrl('/products?limit=190'),{
             cache:'no-store'
        });
        const products = await productResponse.json()
        return products
    }

    static getProductCategory = async (category:string) => {
       const res = await fetch(this.getUrl(`/products/category/${category}`));
    if (!res.ok) {
      throw new Error(`Failed to fetch category: ${category} (status: ${res.status})`);
    }
    return res.json();
    }


   static getProductId = async (id:number) => {
        const productResponse = await fetch(this.getUrl('/products/'+ id));
        const product = await productResponse.json()
        return product
    }
}

