export interface Product{
    id:number;
    soldPrice:number;
    name:string;
    description:string;
    imageUrl:string;
    regularPrice: number;
    createAt:Date;
    updateAt?:Date;
    categories:string[];
}