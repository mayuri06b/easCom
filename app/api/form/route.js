import { requestedProducts } from "@/app/lib/requestedProducts";

export async function POST(request) {
    const data = await request.json();
    data.id = data.title.toLowerCase().replace(/\s+/g, '-');
    data.rating = {rate: 4.5, count: 10};
    requestedProducts.push(data);
    console.log(data);

    return Response.json({success: true});
}

export async function GET() {
    return Response.json(requestedProducts);
}

export async function DELETE(request){
    const {id} = await request.json();
    const index = requestedProducts.findIndex(item => item.id === id);
    if(index !== -1){
        requestedProducts.splice(index, 1);
        return Response.json({success: true});
    } else {
        return Response.json({success: false, message: "Item not found"});
    }
}
