export interface Products {
    _id : string;
    title : string;
    _type : "products";
    image? : {
        aset : {
            _ref : string;
            _type : "image";
        }
    };
    price : number;
    description : string;
}