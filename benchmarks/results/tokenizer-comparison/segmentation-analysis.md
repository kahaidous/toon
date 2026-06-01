# Tokenizer Segmentation Analysis

This document shows how different tokenizers segment TOON syntax compared to JSON and YAML.
Each token is shown in brackets: `[token]`

## uniform-tabular

### json-pretty (22 lines)

**Raw text:**
```
{
  "employees": [
    {
      "id": 1,
      "name": "Alice",
      "department": "Engineering",
      "salary": 95000
    },
    {
      "id": 2,
      "name": "Bob",
      "department": "Marketing",
      "salary": 72000
    },
    {
      "id": 3,
      "name": "Charlie",
      "department": "Finance",
      "salary": 88000
    }
  ]
}
```

**GPT (o200k) - 108 tokens:**
```
[{\n] [ ] [ "] [employees] [":] [ [\n] [   ] [ {\n] [     ] [ "] [id] [":] [ ] [1] [,\n] [     ] [ "] [name] [":] [ "] [Alice] [",\n] [     ] [ "] [department] [":] [ "] [Engineering] [",\n] [     ] [ "] [salary] [":] [ ] [950] [00] [\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [id] [":] [ ] [2] [,\n] [     ] [ "] [name] [":] [ "] [Bob] [",\n] [     ] [ "] [department] [":] [ "] [Marketing] [",\n] [     ] [ "] [salary] [":] [ ] [720] [00] [\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [id] [":] [ ] [3] [,\n] [     ] [ "] [name] [":] [ "] [Charlie] [",\n] [     ] [ "] [department] [":] [ "] [Finance] [",\n] [     ] [ "] [salary] [":] [ ] [880] [00] [\n] [   ] [ }\n] [ ] [ ]\n] [}]
```

**Claude (cl100k) - 108 tokens:**
```
[{\n] [ ] [ "] [employees] [":] [ [\n] [   ] [ {\n] [     ] [ "] [id] [":] [ ] [1] [,\n] [     ] [ "] [name] [":] [ "] [Alice] [",\n] [     ] [ "] [department] [":] [ "] [Engineering] [",\n] [     ] [ "] [salary] [":] [ ] [950] [00] [\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [id] [":] [ ] [2] [,\n] [     ] [ "] [name] [":] [ "] [Bob] [",\n] [     ] [ "] [department] [":] [ "] [Marketing] [",\n] [     ] [ "] [salary] [":] [ ] [720] [00] [\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [id] [":] [ ] [3] [,\n] [     ] [ "] [name] [":] [ "] [Charlie] [",\n] [     ] [ "] [department] [":] [ "] [Finance] [",\n] [     ] [ "] [salary] [":] [ ] [880] [00] [\n] [   ] [ }\n] [ ] [ ]\n] [}]
```

### json-compact (1 lines)

**Raw text:**
```
{"employees":[{"id":1,"name":"Alice","department":"Engineering","salary":95000},{"id":2,"name":"Bob","department":"Marketing","salary":72000},{"id":3,"name":"Charlie","department":"Finance","salary":88000}]}
```

**GPT (o200k) - 56 tokens:**
```
[{"] [employees] [":[] [{"] [id] [":] [1] [,"] [name] [":"] [Alice] [","] [department] [":"] [Engineering] [","] [salary] [":] [950] [00] [},{"] [id] [":] [2] [,"] [name] [":"] [Bob] [","] [department] [":"] [Marketing] [","] [salary] [":] [720] [00] [},{"] [id] [":] [3] [,"] [name] [":"] [Charlie] [","] [department] [":"] [Finance] [","] [salary] [":] [880] [00] [}] []}]
```

**Claude (cl100k) - 55 tokens:**
```
[{"] [employees] [":[{"] [id] [":] [1] [,"] [name] [":"] [Alice] [","] [department] [":"] [Engineering] [","] [salary] [":] [950] [00] [},{"] [id] [":] [2] [,"] [name] [":"] [Bob] [","] [department] [":"] [Marketing] [","] [salary] [":] [720] [00] [},{"] [id] [":] [3] [,"] [name] [":"] [Charlie] [","] [department] [":"] [Finance] [","] [salary] [":] [880] [00] [}] []}]
```

### toon (4 lines)

**Raw text:**
```
employees[3]{id,name,department,salary}:
  1,Alice,Engineering,95000
  2,Bob,Marketing,72000
  3,Charlie,Finance,88000
```

**GPT (o200k) - 44 tokens:**
```
[employees] [[] [3] []{] [id] [,name] [,] [department] [,s] [alary] [}] [:\n] [ ] [ ] [1] [,A] [lice] [,] [Engineering] [,] [950] [00] [\n] [ ] [ ] [2] [,B] [ob] [,] [Marketing] [,] [720] [00] [\n] [ ] [ ] [3] [,] [Charlie] [,] [Finance] [,] [880] [00]
```

**Claude (cl100k) - 44 tokens:**
```
[employees] [[] [3] []{] [id] [,name] [,] [department] [,s] [alary] [}] [:\n] [ ] [ ] [1] [,A] [lice] [,] [Engineering] [,] [950] [00] [\n] [ ] [ ] [2] [,B] [ob] [,] [Marketing] [,] [720] [00] [\n] [ ] [ ] [3] [,] [Charlie] [,] [Finance] [,] [880] [00]
```

### yaml (14 lines)

**Raw text:**
```
employees:
  - id: 1
    name: Alice
    department: Engineering
    salary: 95000
  - id: 2
    name: Bob
    department: Marketing
    salary: 72000
  - id: 3
    name: Charlie
    department: Finance
    salary: 88000

```

**GPT (o200k) - 74 tokens:**
```
[employees] [:\n] [ ] [ -] [ id] [:] [ ] [1] [\n] [   ] [ name] [:] [ Alice] [\n] [   ] [ department] [:] [ Engineering] [\n] [   ] [ salary] [:] [ ] [950] [00] [\n] [ ] [ -] [ id] [:] [ ] [2] [\n] [   ] [ name] [:] [ Bob] [\n] [   ] [ department] [:] [ Marketing] [\n] [   ] [ salary] [:] [ ] [720] [00] [\n] [ ] [ -] [ id] [:] [ ] [3] [\n] [   ] [ name] [:] [ Charlie] [\n] [   ] [ department] [:] [ Finance] [\n] [   ] [ salary] [:] [ ] [880] [00] [\n]
```

**Claude (cl100k) - 74 tokens:**
```
[employees] [:\n] [ ] [ -] [ id] [:] [ ] [1] [\n] [   ] [ name] [:] [ Alice] [\n] [   ] [ department] [:] [ Engineering] [\n] [   ] [ salary] [:] [ ] [950] [00] [\n] [ ] [ -] [ id] [:] [ ] [2] [\n] [   ] [ name] [:] [ Bob] [\n] [   ] [ department] [:] [ Marketing] [\n] [   ] [ salary] [:] [ ] [720] [00] [\n] [ ] [ -] [ id] [:] [ ] [3] [\n] [   ] [ name] [:] [ Charlie] [\n] [   ] [ department] [:] [ Finance] [\n] [   ] [ salary] [:] [ ] [880] [00] [\n]
```

---

## deeply-nested

### json-pretty (19 lines)

**Raw text:**
```
{
  "config": {
    "database": {
      "host": "db.example.com",
      "port": 5432,
      "pool": {
        "min": 2,
        "max": 10
      }
    },
    "auth": {
      "provider": "oauth2",
      "scopes": [
        "read",
        "write"
      ]
    }
  }
}
```

**GPT (o200k) - 85 tokens:**
```
[{\n] [ ] [ "] [config] [":] [ {\n] [   ] [ "] [database] [":] [ {\n] [     ] [ "] [host] [":] [ "] [db] [.example] [.com] [",\n] [     ] [ "] [port] [":] [ ] [543] [2] [,\n] [     ] [ "] [pool] [":] [ {\n] [       ] [ "] [min] [":] [ ] [2] [,\n] [       ] [ "] [max] [":] [ ] [10] [\n] [     ] [ }\n] [   ] [ },\n] [   ] [ "] [auth] [":] [ {\n] [     ] [ "] [provider] [":] [ "] [oauth] [2] [",\n] [     ] [ "] [sc] [opes] [":] [ [\n] [       ] [ "] [read] [",\n] [       ] [ "] [write] ["\n] [     ] [ ]\n] [   ] [ }\n] [ ] [ }\n] [}]
```

**Claude (cl100k) - 84 tokens:**
```
[{\n] [ ] [ "] [config] [":] [ {\n] [   ] [ "] [database] [":] [ {\n] [     ] [ "] [host] [":] [ "] [db] [.example] [.com] [",\n] [     ] [ "] [port] [":] [ ] [543] [2] [,\n] [     ] [ "] [pool] [":] [ {\n] [       ] [ "] [min] [":] [ ] [2] [,\n] [       ] [ "] [max] [":] [ ] [10] [\n] [     ] [ }\n] [   ] [ },\n] [   ] [ "] [auth] [":] [ {\n] [     ] [ "] [provider] [":] [ "] [oauth] [2] [",\n] [     ] [ "] [scopes] [":] [ [\n] [       ] [ "] [read] [",\n] [       ] [ "] [write] ["\n] [     ] [ ]\n] [   ] [ }\n] [ ] [ }\n] [}]
```

### json-compact (1 lines)

**Raw text:**
```
{"config":{"database":{"host":"db.example.com","port":5432,"pool":{"min":2,"max":10}},"auth":{"provider":"oauth2","scopes":["read","write"]}}}
```

**GPT (o200k) - 43 tokens:**
```
[{"] [config] [":{"] [database] [":{"] [host] [":"] [db] [.example] [.com] [","] [port] [":] [543] [2] [,"] [pool] [":{"] [min] [":] [2] [,"] [max] [":] [10] [}}] [,"] [auth] [":{"] [provider] [":"] [oauth] [2] [","] [sc] [opes] [":["] [read] [","] [write] ["]] [}}] [}]
```

**Claude (cl100k) - 41 tokens:**
```
[{"] [config] [":{"] [database] [":{"] [host] [":"] [db] [.example] [.com] [","] [port] [":] [543] [2] [,"] [pool] [":{"] [min] [":] [2] [,"] [max] [":] [10] [}}] [,"] [auth] [":{"] [provider] [":"] [oauth] [2] [","] [scopes] [":["] [read] [","] [write] ["]] [}}}]
```

### toon (10 lines)

**Raw text:**
```
config:
  database:
    host: db.example.com
    port: 5432
    pool:
      min: 2
      max: 10
  auth:
    provider: oauth2
    scopes[2]: read,write
```

**GPT (o200k) - 51 tokens:**
```
[config] [:\n] [ ] [ database] [:\n] [   ] [ host] [:] [ db] [.example] [.com] [\n] [   ] [ port] [:] [ ] [543] [2] [\n] [   ] [ pool] [:\n] [     ] [ min] [:] [ ] [2] [\n] [     ] [ max] [:] [ ] [10] [\n] [ ] [ auth] [:\n] [   ] [ provider] [:] [ oauth] [2] [\n] [   ] [ scopes] [[] [2] []:] [ read] [,] [write]
```

**Claude (cl100k) - 51 tokens:**
```
[config] [:\n] [ ] [ database] [:\n] [   ] [ host] [:] [ db] [.example] [.com] [\n] [   ] [ port] [:] [ ] [543] [2] [\n] [   ] [ pool] [:\n] [     ] [ min] [:] [ ] [2] [\n] [     ] [ max] [:] [ ] [10] [\n] [ ] [ auth] [:\n] [   ] [ provider] [:] [ oauth] [2] [\n] [   ] [ scopes] [[] [2] []:] [ read] [,] [write]
```

### yaml (13 lines)

**Raw text:**
```
config:
  database:
    host: db.example.com
    port: 5432
    pool:
      min: 2
      max: 10
  auth:
    provider: oauth2
    scopes:
      - read
      - write

```

**GPT (o200k) - 54 tokens:**
```
[config] [:\n] [ ] [ database] [:\n] [   ] [ host] [:] [ db] [.example] [.com] [\n] [   ] [ port] [:] [ ] [543] [2] [\n] [   ] [ pool] [:\n] [     ] [ min] [:] [ ] [2] [\n] [     ] [ max] [:] [ ] [10] [\n] [ ] [ auth] [:\n] [   ] [ provider] [:] [ oauth] [2] [\n] [   ] [ scopes] [:\n] [     ] [ -] [ read] [\n] [     ] [ -] [ write] [\n]
```

**Claude (cl100k) - 54 tokens:**
```
[config] [:\n] [ ] [ database] [:\n] [   ] [ host] [:] [ db] [.example] [.com] [\n] [   ] [ port] [:] [ ] [543] [2] [\n] [   ] [ pool] [:\n] [     ] [ min] [:] [ ] [2] [\n] [     ] [ max] [:] [ ] [10] [\n] [ ] [ auth] [:\n] [   ] [ provider] [:] [ oauth] [2] [\n] [   ] [ scopes] [:\n] [     ] [ -] [ read] [\n] [     ] [ -] [ write] [\n]
```

---

## heterogeneous

### json-pretty (23 lines)

**Raw text:**
```
{
  "logs": [
    {
      "timestamp": "2025-01-01T00:00:00Z",
      "level": "info",
      "message": "Server started"
    },
    {
      "timestamp": "2025-01-01T00:01:00Z",
      "level": "error",
      "message": "Connection failed",
      "error": {
        "code": 500,
        "retryable": true
      }
    },
    {
      "timestamp": "2025-01-01T00:02:00Z",
      "level": "warn",
      "message": "High memory usage"
    }
  ]
}
```

**GPT (o200k) - 145 tokens:**
```
[{\n] [ ] [ "] [logs] [":] [ [\n] [   ] [ {\n] [     ] [ "] [timestamp] [":] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] [",\n] [     ] [ "] [level] [":] [ "] [info] [",\n] [     ] [ "] [message] [":] [ "] [Server] [ started] ["\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [timestamp] [":] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] [",\n] [     ] [ "] [level] [":] [ "] [error] [",\n] [     ] [ "] [message] [":] [ "] [Connection] [ failed] [",\n] [     ] [ "] [error] [":] [ {\n] [       ] [ "] [code] [":] [ ] [500] [,\n] [       ] [ "] [retry] [able] [":] [ true] [\n] [     ] [ }\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [timestamp] [":] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] [",\n] [     ] [ "] [level] [":] [ "] [warn] [",\n] [     ] [ "] [message] [":] [ "] [High] [ memory] [ usage] ["\n] [   ] [ }\n] [ ] [ ]\n] [}]
```

**Claude (cl100k) - 145 tokens:**
```
[{\n] [ ] [ "] [logs] [":] [ [\n] [   ] [ {\n] [     ] [ "] [timestamp] [":] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] [",\n] [     ] [ "] [level] [":] [ "] [info] [",\n] [     ] [ "] [message] [":] [ "] [Server] [ started] ["\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [timestamp] [":] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] [",\n] [     ] [ "] [level] [":] [ "] [error] [",\n] [     ] [ "] [message] [":] [ "] [Connection] [ failed] [",\n] [     ] [ "] [error] [":] [ {\n] [       ] [ "] [code] [":] [ ] [500] [,\n] [       ] [ "] [retry] [able] [":] [ true] [\n] [     ] [ }\n] [   ] [ },\n] [   ] [ {\n] [     ] [ "] [timestamp] [":] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] [",\n] [     ] [ "] [level] [":] [ "] [warn] [",\n] [     ] [ "] [message] [":] [ "] [High] [ memory] [ usage] ["\n] [   ] [ }\n] [ ] [ ]\n] [}]
```

### json-compact (1 lines)

**Raw text:**
```
{"logs":[{"timestamp":"2025-01-01T00:00:00Z","level":"info","message":"Server started"},{"timestamp":"2025-01-01T00:01:00Z","level":"error","message":"Connection failed","error":{"code":500,"retryable":true}},{"timestamp":"2025-01-01T00:02:00Z","level":"warn","message":"High memory usage"}]}
```

**GPT (o200k) - 93 tokens:**
```
[{"] [logs] [":[] [{"] [timestamp] [":"] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] [","] [level] [":"] [info] [","] [message] [":"] [Server] [ started] ["},{"] [timestamp] [":"] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] [","] [level] [":"] [error] [","] [message] [":"] [Connection] [ failed] [","] [error] [":{"] [code] [":] [500] [,"] [retry] [able] [":] [true] [}},] [{"] [timestamp] [":"] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] [","] [level] [":"] [warn] [","] [message] [":"] [High] [ memory] [ usage] ["}] []}]
```

**Claude (cl100k) - 92 tokens:**
```
[{"] [logs] [":[{"] [timestamp] [":"] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] [","] [level] [":"] [info] [","] [message] [":"] [Server] [ started] ["},{"] [timestamp] [":"] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] [","] [level] [":"] [error] [","] [message] [":"] [Connection] [ failed] [","] [error] [":{"] [code] [":] [500] [,"] [retry] [able] [":] [true] [}] [},{"] [timestamp] [":"] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] [","] [level] [":"] [warn] [","] [message] [":"] [High] [ memory] [ usage] ["}] []}]
```

### toon (13 lines)

**Raw text:**
```
logs[3]:
  - timestamp: "2025-01-01T00:00:00Z"
    level: info
    message: Server started
  - timestamp: "2025-01-01T00:01:00Z"
    level: error
    message: Connection failed
    error:
      code: 500
      retryable: true
  - timestamp: "2025-01-01T00:02:00Z"
    level: warn
    message: High memory usage
```

**GPT (o200k) - 109 tokens:**
```
[logs] [[] [3] []:\n] [ ] [ -] [ timestamp] [:] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] ["\n] [   ] [ level] [:] [ info] [\n] [   ] [ message] [:] [ Server] [ started] [\n] [ ] [ -] [ timestamp] [:] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] ["\n] [   ] [ level] [:] [ error] [\n] [   ] [ message] [:] [ Connection] [ failed] [\n] [   ] [ error] [:\n] [     ] [ code] [:] [ ] [500] [\n] [     ] [ retry] [able] [:] [ true] [\n] [ ] [ -] [ timestamp] [:] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] ["\n] [   ] [ level] [:] [ warn] [\n] [   ] [ message] [:] [ High] [ memory] [ usage]
```

**Claude (cl100k) - 109 tokens:**
```
[logs] [[] [3] []:\n] [ ] [ -] [ timestamp] [:] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] ["\n] [   ] [ level] [:] [ info] [\n] [   ] [ message] [:] [ Server] [ started] [\n] [ ] [ -] [ timestamp] [:] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] ["\n] [   ] [ level] [:] [ error] [\n] [   ] [ message] [:] [ Connection] [ failed] [\n] [   ] [ error] [:\n] [     ] [ code] [:] [ ] [500] [\n] [     ] [ retry] [able] [:] [ true] [\n] [ ] [ -] [ timestamp] [:] [ "] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] ["\n] [   ] [ level] [:] [ warn] [\n] [   ] [ message] [:] [ High] [ memory] [ usage]
```

### yaml (14 lines)

**Raw text:**
```
logs:
  - timestamp: 2025-01-01T00:00:00Z
    level: info
    message: Server started
  - timestamp: 2025-01-01T00:01:00Z
    level: error
    message: Connection failed
    error:
      code: 500
      retryable: true
  - timestamp: 2025-01-01T00:02:00Z
    level: warn
    message: High memory usage

```

**GPT (o200k) - 108 tokens:**
```
[logs] [:\n] [ ] [ -] [ timestamp] [:] [ ] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] [\n] [   ] [ level] [:] [ info] [\n] [   ] [ message] [:] [ Server] [ started] [\n] [ ] [ -] [ timestamp] [:] [ ] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] [\n] [   ] [ level] [:] [ error] [\n] [   ] [ message] [:] [ Connection] [ failed] [\n] [   ] [ error] [:\n] [     ] [ code] [:] [ ] [500] [\n] [     ] [ retry] [able] [:] [ true] [\n] [ ] [ -] [ timestamp] [:] [ ] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] [\n] [   ] [ level] [:] [ warn] [\n] [   ] [ message] [:] [ High] [ memory] [ usage] [\n]
```

**Claude (cl100k) - 108 tokens:**
```
[logs] [:\n] [ ] [ -] [ timestamp] [:] [ ] [202] [5] [-] [01] [-] [01] [T] [00] [:] [00] [:] [00] [Z] [\n] [   ] [ level] [:] [ info] [\n] [   ] [ message] [:] [ Server] [ started] [\n] [ ] [ -] [ timestamp] [:] [ ] [202] [5] [-] [01] [-] [01] [T] [00] [:] [01] [:] [00] [Z] [\n] [   ] [ level] [:] [ error] [\n] [   ] [ message] [:] [ Connection] [ failed] [\n] [   ] [ error] [:\n] [     ] [ code] [:] [ ] [500] [\n] [     ] [ retry] [able] [:] [ true] [\n] [ ] [ -] [ timestamp] [:] [ ] [202] [5] [-] [01] [-] [01] [T] [00] [:] [02] [:] [00] [Z] [\n] [   ] [ level] [:] [ warn] [\n] [   ] [ message] [:] [ High] [ memory] [ usage] [\n]
```

---
