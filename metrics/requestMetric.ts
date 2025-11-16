
import client from "prom-client"
export const requestCounter=new client.Counter({
    name : "total_http_request",
    help: "total number of http request",
    labelNames:['method','route','status_code']
})


export const activeGuageRequest=new client.Gauge({
    name : "total_http_request_1",
    help: "total number of http request",
    labelNames: ['method', 'route']
})


export const httpRequestDurationMicroseconds = new client.Histogram({
    name: 'http_request_duration_ms',
    help: 'Duration of HTTP requests in ms',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.1, 5, 15, 50, 100, 300, 500, 1000, 3000, 5000] // Define your own buckets here
});