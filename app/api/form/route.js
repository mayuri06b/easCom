const cart =[]

export async function POST(request){
    const data = await request.json();
    data.id = data.title.toLowerCase().replace(/\s+/g, '-');
    data.rating = {rate: 4.5, count: 10};
    cart.push(data);
    console.log(data);
    
    return Response.json({success: true});
}

export async function GET() {
    return Response.json(cart);
}

export async function DELETE(request){
    const {id} = await request.json();
    const index = cart.findIndex(item => item.id === id);
    if(index !== -1){
        cart.splice(index, 1);
        return Response.json({success: true});
    } else {
        return Response.json({success: false, message: "Item not found"});
    }
}