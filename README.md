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

<details>
<summary><b>Default</b> (120 operations)</summary>

- Post Create API Key
- Get API Keys
- Post Create Authorizer
- Get Authorizers
- Post Create Base Path Mapping
- Get Base Path Mappings
- Post Create Deployment
- Get Deployments
- Post Create Documentation Part
- Get Documentation Parts
- Put Import Documentation Parts
- Post Create Documentation Version
- Get Documentation Versions
- Post Create Domain Name
- Get Domain Names
- Post Create Model
- Get Models
- Post Create Request Validator
- Get Request Validators
- Post Create Resource
- Post Create REST API
- Get REST Apis
- Post Create Stage
- Get Stages
- Post Create Usage Plan
- Get Usage Plans
- Post Create Usage Plan Key
- Get Usage Plan Keys
- Post Create Vpc Link
- Get Vpc Links
- Delete API Key
- Get API Key
- Patch Update API Key
- Delete Authorizer
- Get Authorizer
- Post Test Invoke Authorizer
- Patch Update Authorizer
- Delete Base Path Mapping
- Get Base Path Mapping
- Patch Update Base Path Mapping
- Delete Client Certificate
- Get Client Certificate
- Patch Update Client Certificate
- Delete Deployment
- Get Deployment
- Patch Update Deployment
- Delete Documentation Part
- Get Documentation Part
- Patch Update Documentation Part
- Delete Documentation Version
- Get Documentation Version
- Patch Update Documentation Version
- Delete Domain Name
- Get Domain Name
- Patch Update Domain Name
- Delete Gateway Response
- Get Gateway Response
- Put Gateway Response
- Patch Update Gateway Response
- Delete Integration
- Get Integration
- Put Integration
- Patch Update Integration
- Delete Integration Response
- Get Integration Response
- Put Integration Response
- Patch Update Integration Response
- Delete Method
- Get Method
- Put Method
- Post Test Invoke Method
- Patch Update Method
- Delete Method Response
- Get Method Response
- Put Method Response
- Patch Update Method Response
- Delete Model
- Get Model
- Patch Update Model
- Delete Request Validator
- Get Request Validator
- Patch Update Request Validator
- Delete Resource
- Get Resource
- Patch Update Resource
- Delete REST API
- Get REST API
- Put REST API
- Patch Update REST API
- Delete Stage
- Get Stage
- Patch Update Stage
- Delete Usage Plan
- Get Usage Plan
- Patch Update Usage Plan
- Delete Usage Plan Key
- Get Usage Plan Key
- Delete Vpc Link
- Get Vpc Link
- Patch Update Vpc Link
- Delete Flush Stage Authorizers Cache
- Delete Flush Stage Cache
- Post Generate Client Certificate
- Get Client Certificates
- Get Account
- Patch Update Account
- Get Export
- Get Gateway Responses
- Get Model Template
- Get Resources
- Get SDK
- Get SDK Type
- Get SDK Types
- Get Tags
- Put Tag Resource
- Get Usage
- Post Import API Keys
- Post Import REST API
- Delete Untag Resource
- Patch Update Usage

</details>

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
