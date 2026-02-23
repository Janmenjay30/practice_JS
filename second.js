const roomsDB = [
  { id: 1, type: "Deluxe", price: 4000, available: 3 },
  { id: 2, type: "Suite", price: 7000, available: 2 },
  { id: 3, type: "Standard", price: 2500, available: 5 }
];


const getRoomByType=(roomType)=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const room=roomsDB.find(r=>r.type===roomType);
            if(room){
                resolve(room);
            }
            else{
                reject("No room found for this type");
            }
        },2000)
        
    });
}
const processPayment=(total)=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log(`Payment of ${total} is completed`);
            resolve("Success");
        },1000)   
    }
    )
}

class BookingSystem{
    constructor(){
        this.bookings=[];
    }
    
    async bookRoom(type, nights){
        try{
            const room=await getRoomByType(type);
            
            if(room.available==0){
                throw new Error("Rooms not available");
            }
            // if(room.available<nights){
            //     throw new Error("Not enough rooms are available");
            // }
            room.available-=1;
            this.bookings.push({
                room,nights
            });
            
            console.log("Room booked");
        }
        catch(error){
            console.log(error);
        }
    }
    async checkOut(){
        try{
            if(this.bookings.length==0){
                throw new Error("Nothing in the cart");
            }
            const total=this.bookings.reduce((total,bookings)=>{
               return total+bookings.room.price*bookings.nights;
            },0);
            console.log("Processing payment");
            const paymentStatus=await processPayment(total);
            console.log(paymentStatus);
            this.bookings=[];
            
        }
        catch(err){
            console.log(err);
        }
    }
}

async function main(){
    const bs=new BookingSystem();
    
    await bs.bookRoom("Deluxe",1);
    await bs.bookRoom("Standard",2);
    
    await bs.checkOut();
}
main();
