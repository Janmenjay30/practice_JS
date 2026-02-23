
const database=[
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Headphones", price: 2000 },
    { id: 3, name: "Keyboard", price: 1500 }
    ]


function processPayment(total){
    const val=total;
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log(`Payment of ${val} done`);
            resolve("success");
        },1000);
    });
}

function getProductById(productId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const product=database.find(p=>p.id===productId);
            
            if(product){
                resolve(product);
            }
            else{
                reject("No product with this id found");
            }
        },1000);
    });
}

class Cart{
   
    constructor(){
        this.item=[];
    }
    async addToCart(productId,qty){
        try{
            const product=await getProductById(productId);
            
            this.item.push({
                product,qty
            });
            console.log(`${product.name} added to cart`);
            
        }
        catch(error){
            console.error(error);
        }
    }
    async checkOut(){
        try{
           if(this.item.length==0){
               throw new Error("Cart is Empty");
           } 
           
           const total=this.item.reduce((sum,item)=>{
           return sum+item.product.price*this.item.qty;
           },0);
           
           console.log("processing payment");
           const paymentStatus=await processPayment(total);
           
           console.log(paymentStatus);
           console.log("Order placed ");
           this.item=[];
        }
        catch(error){
            console.log(error);
        }
    }
}
async function main(){
    const cart=new Cart();
    
    await cart.addToCart(1,1);
    await cart.addToCart(2,3);
    
    await cart.checkOut();
}

main();