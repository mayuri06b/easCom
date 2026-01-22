const cart =[]

export async function POST(request){
    console.log('hello');
    const data = await request.json();
    cart.push(data);
    console.log(data);
    
    return Response.json({success: true});
}

export async function GET() {
    return Response.json(cart);
}