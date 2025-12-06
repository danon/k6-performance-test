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
