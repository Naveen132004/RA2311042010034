# Logging Middleware

HTTP request logging middleware for the Campus Notification System.

## Usage

```js
const express = require("express");
const loggingMiddleware = require("./logging_middleware");

const app = express();
app.use(loggingMiddleware);
```

## Output

Logs each request with:
- Timestamp
- HTTP Method
- URL Path
- Status Code (color-coded)
- Response Time (ms)

Example:
```
[2026-05-02T10:00:00.000Z] GET /notifications → 200 (45ms)
```
