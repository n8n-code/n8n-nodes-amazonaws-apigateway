# @n8n-dev/n8n-nodes-amazonaws-apigateway

![amazonaws-apigateway Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-apigateway.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-apigateway)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-apigateway API integrations by hand.**

Every time you connect n8n to amazonaws-apigateway, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-apigateway took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-apigateway
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-apigateway`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-apigateway API** → paste your API key
3. Drag the **amazonaws-apigateway** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Default | Post create api key, Get api keys, Post create authorizer, Get authorizers, Post create base path mapping, Get base path mappings, Post create deployment, Get deployments, Post create documentation part, Get documentation parts, Put import documentation parts, Post create documentation version, Get documentation versions, Post create domain name, Get domain names, Post create model, Get models, Post create request validator, Get request validators, Post create resource, Post create rest api, Get rest apis, Post create stage, Get stages, Post create usage plan, Get usage plans, Post create usage plan key, Get usage plan keys, Post create vpc link, Get vpc links, Delete api key, Get api key, Patch update api key, Delete authorizer, Get authorizer, Post test invoke authorizer, Patch update authorizer, Delete base path mapping, Get base path mapping, Patch update base path mapping, Delete client certificate, Get client certificate, Patch update client certificate, Delete deployment, Get deployment, Patch update deployment, Delete documentation part, Get documentation part, Patch update documentation part, Delete documentation version, Get documentation version, Patch update documentation version, Delete domain name, Get domain name, Patch update domain name, Delete gateway response, Get gateway response, Put gateway response, Patch update gateway response, Delete integration, Get integration, Put integration, Patch update integration, Delete integration response, Get integration response, Put integration response, Patch update integration response, Delete method, Get method, Put method, Post test invoke method, Patch update method, Delete method response, Get method response, Put method response, Patch update method response, Delete model, Get model, Patch update model, Delete request validator, Get request validator, Patch update request validator, Delete resource, Get resource, Patch update resource, Delete rest api, Get rest api, Put rest api, Patch update rest api, Delete stage, Get stage, Patch update stage, Delete usage plan, Get usage plan, Patch update usage plan, Delete usage plan key, Get usage plan key, Delete vpc link, Get vpc link, Patch update vpc link, Delete flush stage authorizers cache, Delete flush stage cache, Post generate client certificate, Get client certificates, Get account, Patch update account, Get export, Get gateway responses, Get model template, Get resources, Get sdk, Get sdk type, Get sdk types, Get tags, Put tag resource, Get usage, Post import api keys, Post import rest api, Delete untag resource, Patch update usage |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-apigateway docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-apigateway OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-apigateway** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-apigateway API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
