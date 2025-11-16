

export function middleware(req:any,res:any,next:any){
    const starttime=Date.now();

    next();

    const endtime=Date.now();
    console.log(endtime-starttime)

}