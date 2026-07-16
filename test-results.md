# Test Results

**Generated:** 2026-07-16T05:39:41.948Z
**Status:** PASSED
**Test Suites:** 1 passed, 0 failed
**Tests:** 4 passed, 0 failed

## Test Summary

- PASS Ticket Status State Machine Integration allows a valid transition from Open to In Progress (200 OK)
- PASS Ticket Status State Machine Integration blocks an invalid transition from Open to Closed (400 Bad Request)
- PASS Ticket Status State Machine Integration allows a valid transition from In Progress to Resolved (200 OK)
- PASS Ticket Status State Machine Integration blocks an invalid transition from Resolved to Open (400 Bad Request)

## Execution Log

```
console.log
    ◇ injected env (2) from ../.env // tip: ⌘ override existing { override: true }

      at _log (node_modules/dotenv/lib/main.js:131:11)

  console.log
    MongoDB connected successfully.

      at log (config/database.js:13:13)

  console.warn
    MongoDB disconnected.

      22 |
      23 |   mongoose.connection.on('disconnected', () => {
    > 24 |     console.warn('MongoDB disconnected.');
         |             ^
      25 |   });
      26 | };
      27 |

      at NativeConnection.warn (config/database.js:24:13)
      at NativeConnection.set (node_modules/mongoose/lib/connection.js:149:12)
      at NativeConnection.onClose (node_modules/mongoose/lib/connection.js:1336:19)
      at NativeConnection._close (node_modules/mongoose/lib/connection.js:1285:12)
          at async Promise.all (index 0)
      at Mongoose.disconnect (node_modules/mongoose/lib/mongoose.js:496:3)
      at Object.<anonymous> (tests/ticketStateMachine.test.js:36:3)
```
