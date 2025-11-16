
import { activeGuageRequest, httpRequestDurationMicroseconds, requestCounter } from "./metrics/requestMetric"



export const metricsMiddleware=(req:any,res:any,next:any)=>{

    activeGuageRequest.inc({
        method:req.method,
        route:req.path
    })

    const startTime=Date.now();

    res.on('finish',()=>{

        const endtime=Date.now();
        const duration=endtime-startTime

        requestCounter.inc({
            method: req.method,
            route: req.path,
            status_code: res.statusCode
        });


        activeGuageRequest.dec({
            method:req.method,
            route:req.path
        })

        httpRequestDurationMicroseconds.observe({
            method:req.method,
            route:req.path,
            status_code: res.statusCode
        },duration)

    })

    next();
}