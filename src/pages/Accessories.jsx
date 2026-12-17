import ProductLayout,{makeImages,range} from '../components/ProductLayout.jsx';
export default function Accessories(){return <ProductLayout title="Accessories" description="Metal and engineering accessories, as featured in our product-image collection." cover="/images/products/ex-div-acc-7.webp" images={makeImages('ex-div-acc',range(17),'Accessory')}/>;}
