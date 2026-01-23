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