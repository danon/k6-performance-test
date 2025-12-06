# Performance test

## Note

Imports in `load-test.js` are not node packages. The file is being executed
inside `k6` and the imports are being supplied by the `k6` into the script.
The `k6` needs to be installed separately, as a stand-alone:

https://grafana.com/docs/k6/latest/set-up/install-k6/

## Run performance test:

1. Start the system under test
2. Install `k6` runtime
3. Run the test
    ```
    k6 run load-test.js
    ```

## Example result

```
checks_total.......: 59600   496.320373/s
checks_succeeded...: 100.00% 59600 out of 59600
checks_failed......: 0.00%   0 out of 59600

✓ status is 2xx/3xx

HTTP
http_req_duration..............: avg=325.79µs min=0s    med=149.79µs max=5.13ms   p(90)=704.5µs  p(95)=1.07ms
{ expected_response:true }.....: avg=325.79µs min=0s    med=149.79µs max=5.13ms   p(90)=704.5µs  p(95)=1.07ms
http_req_failed................: 0.00%  0 out of 59600
http_reqs......................: 59600  496.320373/s

EXECUTION
iteration_duration.............: avg=100.73ms min=100ms med=100.67ms max=109.27ms p(90)=101.31ms p(95)=101.57ms
iterations.....................: 59600  496.320373/s
vus............................: 50     min=50         max=50
vus_max........................: 50     min=50         max=50

NETWORK
data_received..................: 13 MB  106 kB/s
data_sent......................: 4.2 MB 35 kB/s

running (2m00.1s), 00/50 VUs, 59600 complete and 0 interrupted iterations
```
