import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Api Key",
					"value": "Create Api Key",
					"action": "Create Api Key",
					"description": "Create an ApiKey resource. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apikeys"
						}
					}
				},
				{
					"name": "Get Api Keys",
					"value": "Get Api Keys",
					"action": "Get Api Keys",
					"description": "Gets information about the current ApiKeys resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apikeys"
						}
					}
				},
				{
					"name": "Create Authorizer",
					"value": "Create Authorizer",
					"action": "Create Authorizer",
					"description": "Adds a new Authorizer resource to an existing RestApi resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/authorizers"
						}
					}
				},
				{
					"name": "Get Authorizers",
					"value": "Get Authorizers",
					"action": "Get Authorizers",
					"description": "Describe an existing Authorizers resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/authorizers"
						}
					}
				},
				{
					"name": "Create Base Path Mapping",
					"value": "Create Base Path Mapping",
					"action": "Create Base Path Mapping",
					"description": "Creates a new BasePathMapping resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}/basepathmappings"
						}
					}
				},
				{
					"name": "Get Base Path Mappings",
					"value": "Get Base Path Mappings",
					"action": "Get Base Path Mappings",
					"description": "Represents a collection of BasePathMapping resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}/basepathmappings"
						}
					}
				},
				{
					"name": "Create Deployment",
					"value": "Create Deployment",
					"action": "Create Deployment",
					"description": "Creates a Deployment resource, which makes a specified RestApi callable over the internet.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/deployments"
						}
					}
				},
				{
					"name": "Get Deployments",
					"value": "Get Deployments",
					"action": "Get Deployments",
					"description": "Gets information about a Deployments collection.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/deployments"
						}
					}
				},
				{
					"name": "Create Documentation Part",
					"value": "Create Documentation Part",
					"action": "Create Documentation Part",
					"description": "Creates a documentation part.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/parts"
						}
					}
				},
				{
					"name": "Get Documentation Parts",
					"value": "Get Documentation Parts",
					"action": "Get Documentation Parts",
					"description": "Gets documentation parts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/parts"
						}
					}
				},
				{
					"name": "Import Documentation Parts",
					"value": "Import Documentation Parts",
					"action": "Import Documentation Parts",
					"description": "Imports documentation parts",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/parts"
						}
					}
				},
				{
					"name": "Create Documentation Version",
					"value": "Create Documentation Version",
					"action": "Create Documentation Version",
					"description": "Creates a documentation version",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/versions"
						}
					}
				},
				{
					"name": "Get Documentation Versions",
					"value": "Get Documentation Versions",
					"action": "Get Documentation Versions",
					"description": "Gets documentation versions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/versions"
						}
					}
				},
				{
					"name": "Create Domain Name",
					"value": "Create Domain Name",
					"action": "Create Domain Name",
					"description": "Creates a new domain name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/domainnames"
						}
					}
				},
				{
					"name": "Get Domain Names",
					"value": "Get Domain Names",
					"action": "Get Domain Names",
					"description": "Represents a collection of DomainName resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/domainnames"
						}
					}
				},
				{
					"name": "Create Model",
					"value": "Create Model",
					"action": "Create Model",
					"description": "Adds a new Model resource to an existing RestApi resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/models"
						}
					}
				},
				{
					"name": "Get Models",
					"value": "Get Models",
					"action": "Get Models",
					"description": "Describes existing Models defined for a RestApi resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/models"
						}
					}
				},
				{
					"name": "Create Request Validator",
					"value": "Create Request Validator",
					"action": "Create Request Validator",
					"description": "Creates a RequestValidator of a given RestApi.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/requestvalidators"
						}
					}
				},
				{
					"name": "Get Request Validators",
					"value": "Get Request Validators",
					"action": "Get Request Validators",
					"description": "Gets the RequestValidators collection of a given RestApi.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/requestvalidators"
						}
					}
				},
				{
					"name": "Create Resource",
					"value": "Create Resource",
					"action": "Create Resource",
					"description": "Creates a Resource resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"parent_id\"]}}"
						}
					}
				},
				{
					"name": "Create Rest Api",
					"value": "Create Rest Api",
					"action": "Create Rest Api",
					"description": "Creates a new RestApi resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis"
						}
					}
				},
				{
					"name": "Get Rest Apis",
					"value": "Get Rest Apis",
					"action": "Get Rest Apis",
					"description": "Lists the RestApis resources for your collection.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis"
						}
					}
				},
				{
					"name": "Create Stage",
					"value": "Create Stage",
					"action": "Create Stage",
					"description": "Creates a new Stage resource that references a pre-existing Deployment for the API. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages"
						}
					}
				},
				{
					"name": "Get Stages",
					"value": "Get Stages",
					"action": "Get Stages",
					"description": "Gets information about one or more Stage resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages"
						}
					}
				},
				{
					"name": "Create Usage Plan",
					"value": "Create Usage Plan",
					"action": "Create Usage Plan",
					"description": "Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/usageplans"
						}
					}
				},
				{
					"name": "Get Usage Plans",
					"value": "Get Usage Plans",
					"action": "Get Usage Plans",
					"description": "Gets all the usage plans of the caller's account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/usageplans"
						}
					}
				},
				{
					"name": "Create Usage Plan Key",
					"value": "Create Usage Plan Key",
					"action": "Create Usage Plan Key",
					"description": "Creates a usage plan key for adding an existing API key to a usage plan.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}/keys"
						}
					}
				},
				{
					"name": "Get Usage Plan Keys",
					"value": "Get Usage Plan Keys",
					"action": "Get Usage Plan Keys",
					"description": "Gets all the usage plan keys representing the API keys added to a specified usage plan.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}/keys"
						}
					}
				},
				{
					"name": "Create Vpc Link",
					"value": "Create Vpc Link",
					"action": "Create Vpc Link",
					"description": "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vpclinks"
						}
					}
				},
				{
					"name": "Get Vpc Links",
					"value": "Get Vpc Links",
					"action": "Get Vpc Links",
					"description": "Gets the VpcLinks collection under the caller's account in a selected region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vpclinks"
						}
					}
				},
				{
					"name": "Delete Api Key",
					"value": "Delete Api Key",
					"action": "Delete Api Key",
					"description": "Deletes the ApiKey resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apikeys/{{$parameter[\"api_Key\"]}}"
						}
					}
				},
				{
					"name": "Get Api Key",
					"value": "Get Api Key",
					"action": "Get Api Key",
					"description": "Gets information about the current ApiKey resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apikeys/{{$parameter[\"api_Key\"]}}"
						}
					}
				},
				{
					"name": "Update Api Key",
					"value": "Update Api Key",
					"action": "Update Api Key",
					"description": "Changes information about an ApiKey resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/apikeys/{{$parameter[\"api_Key\"]}}"
						}
					}
				},
				{
					"name": "Delete Authorizer",
					"value": "Delete Authorizer",
					"action": "Delete Authorizer",
					"description": "Deletes an existing Authorizer resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/authorizers/{{$parameter[\"authorizer_id\"]}}"
						}
					}
				},
				{
					"name": "Get Authorizer",
					"value": "Get Authorizer",
					"action": "Get Authorizer",
					"description": "Describe an existing Authorizer resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/authorizers/{{$parameter[\"authorizer_id\"]}}"
						}
					}
				},
				{
					"name": "Test Invoke Authorizer",
					"value": "Test Invoke Authorizer",
					"action": "Test Invoke Authorizer",
					"description": "Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/authorizers/{{$parameter[\"authorizer_id\"]}}"
						}
					}
				},
				{
					"name": "Update Authorizer",
					"value": "Update Authorizer",
					"action": "Update Authorizer",
					"description": "Updates an existing Authorizer resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/authorizers/{{$parameter[\"authorizer_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Base Path Mapping",
					"value": "Delete Base Path Mapping",
					"action": "Delete Base Path Mapping",
					"description": "Deletes the BasePathMapping resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}/basepathmappings/{{$parameter[\"base_path\"]}}"
						}
					}
				},
				{
					"name": "Get Base Path Mapping",
					"value": "Get Base Path Mapping",
					"action": "Get Base Path Mapping",
					"description": "Describe a BasePathMapping resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}/basepathmappings/{{$parameter[\"base_path\"]}}"
						}
					}
				},
				{
					"name": "Update Base Path Mapping",
					"value": "Update Base Path Mapping",
					"action": "Update Base Path Mapping",
					"description": "Changes information about the BasePathMapping resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}/basepathmappings/{{$parameter[\"base_path\"]}}"
						}
					}
				},
				{
					"name": "Delete Client Certificate",
					"value": "Delete Client Certificate",
					"action": "Delete Client Certificate",
					"description": "Deletes the ClientCertificate resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/clientcertificates/{{$parameter[\"clientcertificate_id\"]}}"
						}
					}
				},
				{
					"name": "Get Client Certificate",
					"value": "Get Client Certificate",
					"action": "Get Client Certificate",
					"description": "Gets information about the current ClientCertificate resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/clientcertificates/{{$parameter[\"clientcertificate_id\"]}}"
						}
					}
				},
				{
					"name": "Update Client Certificate",
					"value": "Update Client Certificate",
					"action": "Update Client Certificate",
					"description": "Changes information about an ClientCertificate resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/clientcertificates/{{$parameter[\"clientcertificate_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Deployment",
					"value": "Delete Deployment",
					"action": "Delete Deployment",
					"description": "Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/deployments/{{$parameter[\"deployment_id\"]}}"
						}
					}
				},
				{
					"name": "Get Deployment",
					"value": "Get Deployment",
					"action": "Get Deployment",
					"description": "Gets information about a Deployment resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/deployments/{{$parameter[\"deployment_id\"]}}"
						}
					}
				},
				{
					"name": "Update Deployment",
					"value": "Update Deployment",
					"action": "Update Deployment",
					"description": "Changes information about a Deployment resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/deployments/{{$parameter[\"deployment_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Documentation Part",
					"value": "Delete Documentation Part",
					"action": "Delete Documentation Part",
					"description": "Deletes a documentation part",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/parts/{{$parameter[\"part_id\"]}}"
						}
					}
				},
				{
					"name": "Get Documentation Part",
					"value": "Get Documentation Part",
					"action": "Get Documentation Part",
					"description": "Gets a documentation part.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/parts/{{$parameter[\"part_id\"]}}"
						}
					}
				},
				{
					"name": "Update Documentation Part",
					"value": "Update Documentation Part",
					"action": "Update Documentation Part",
					"description": "Updates a documentation part.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/parts/{{$parameter[\"part_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Documentation Version",
					"value": "Delete Documentation Version",
					"action": "Delete Documentation Version",
					"description": "Deletes a documentation version.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/versions/{{$parameter[\"doc_version\"]}}"
						}
					}
				},
				{
					"name": "Get Documentation Version",
					"value": "Get Documentation Version",
					"action": "Get Documentation Version",
					"description": "Gets a documentation version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/versions/{{$parameter[\"doc_version\"]}}"
						}
					}
				},
				{
					"name": "Update Documentation Version",
					"value": "Update Documentation Version",
					"action": "Update Documentation Version",
					"description": "Updates a documentation version.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/documentation/versions/{{$parameter[\"doc_version\"]}}"
						}
					}
				},
				{
					"name": "Delete Domain Name",
					"value": "Delete Domain Name",
					"action": "Delete Domain Name",
					"description": "Deletes the DomainName resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}"
						}
					}
				},
				{
					"name": "Get Domain Name",
					"value": "Get Domain Name",
					"action": "Get Domain Name",
					"description": "Represents a domain name that is contained in a simpler, more intuitive URL that can be called.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}"
						}
					}
				},
				{
					"name": "Update Domain Name",
					"value": "Update Domain Name",
					"action": "Update Domain Name",
					"description": "Changes information about the DomainName resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/domainnames/{{$parameter[\"domain_name\"]}}"
						}
					}
				},
				{
					"name": "Delete Gateway Response",
					"value": "Delete Gateway Response",
					"action": "Delete Gateway Response",
					"description": "Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/gatewayresponses/{{$parameter[\"response_type\"]}}"
						}
					}
				},
				{
					"name": "Get Gateway Response",
					"value": "Get Gateway Response",
					"action": "Get Gateway Response",
					"description": "Gets a GatewayResponse of a specified response type on the given RestApi.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/gatewayresponses/{{$parameter[\"response_type\"]}}"
						}
					}
				},
				{
					"name": "Put Gateway Response",
					"value": "Put Gateway Response",
					"action": "Put Gateway Response",
					"description": "Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/gatewayresponses/{{$parameter[\"response_type\"]}}"
						}
					}
				},
				{
					"name": "Update Gateway Response",
					"value": "Update Gateway Response",
					"action": "Update Gateway Response",
					"description": "Updates a GatewayResponse of a specified response type on the given RestApi.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/gatewayresponses/{{$parameter[\"response_type\"]}}"
						}
					}
				},
				{
					"name": "Delete Integration",
					"value": "Delete Integration",
					"action": "Delete Integration",
					"description": "Represents a delete integration.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration"
						}
					}
				},
				{
					"name": "Get Integration",
					"value": "Get Integration",
					"action": "Get Integration",
					"description": "Get the integration settings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration"
						}
					}
				},
				{
					"name": "Put Integration",
					"value": "Put Integration",
					"action": "Put Integration",
					"description": "Sets up a method's integration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration"
						}
					}
				},
				{
					"name": "Update Integration",
					"value": "Update Integration",
					"action": "Update Integration",
					"description": "Represents an update integration.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration"
						}
					}
				},
				{
					"name": "Delete Integration Response",
					"value": "Delete Integration Response",
					"action": "Delete Integration Response",
					"description": "Represents a delete integration response.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Get Integration Response",
					"value": "Get Integration Response",
					"action": "Get Integration Response",
					"description": "Represents a get integration response.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Put Integration Response",
					"value": "Put Integration Response",
					"action": "Put Integration Response",
					"description": "Represents a put integration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Update Integration Response",
					"value": "Update Integration Response",
					"action": "Update Integration Response",
					"description": "Represents an update integration response.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/integration/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Delete Method",
					"value": "Delete Method",
					"action": "Delete Method",
					"description": "Deletes an existing Method resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}"
						}
					}
				},
				{
					"name": "Get Method",
					"value": "Get Method",
					"action": "Get Method",
					"description": "Describe an existing Method resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}"
						}
					}
				},
				{
					"name": "Put Method",
					"value": "Put Method",
					"action": "Put Method",
					"description": "Add a method to an existing Resource resource.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}"
						}
					}
				},
				{
					"name": "Test Invoke Method",
					"value": "Test Invoke Method",
					"action": "Test Invoke Method",
					"description": "Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}"
						}
					}
				},
				{
					"name": "Update Method",
					"value": "Update Method",
					"action": "Update Method",
					"description": "Updates an existing Method resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}"
						}
					}
				},
				{
					"name": "Delete Method Response",
					"value": "Delete Method Response",
					"action": "Delete Method Response",
					"description": "Deletes an existing MethodResponse resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Get Method Response",
					"value": "Get Method Response",
					"action": "Get Method Response",
					"description": "Describes a MethodResponse resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Put Method Response",
					"value": "Put Method Response",
					"action": "Put Method Response",
					"description": "Adds a MethodResponse to an existing Method resource.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Update Method Response",
					"value": "Update Method Response",
					"action": "Update Method Response",
					"description": "Updates an existing MethodResponse resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}/methods/{{$parameter[\"http_method\"]}}/responses/{{$parameter[\"status_code\"]}}"
						}
					}
				},
				{
					"name": "Delete Model",
					"value": "Delete Model",
					"action": "Delete Model",
					"description": "Deletes a model.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/models/{{$parameter[\"model_name\"]}}"
						}
					}
				},
				{
					"name": "Get Model",
					"value": "Get Model",
					"action": "Get Model",
					"description": "Describes an existing model defined for a RestApi resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/models/{{$parameter[\"model_name\"]}}"
						}
					}
				},
				{
					"name": "Update Model",
					"value": "Update Model",
					"action": "Update Model",
					"description": "Changes information about a model.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/models/{{$parameter[\"model_name\"]}}"
						}
					}
				},
				{
					"name": "Delete Request Validator",
					"value": "Delete Request Validator",
					"action": "Delete Request Validator",
					"description": "Deletes a RequestValidator of a given RestApi.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/requestvalidators/{{$parameter[\"requestvalidator_id\"]}}"
						}
					}
				},
				{
					"name": "Get Request Validator",
					"value": "Get Request Validator",
					"action": "Get Request Validator",
					"description": "Gets a RequestValidator of a given RestApi.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/requestvalidators/{{$parameter[\"requestvalidator_id\"]}}"
						}
					}
				},
				{
					"name": "Update Request Validator",
					"value": "Update Request Validator",
					"action": "Update Request Validator",
					"description": "Updates a RequestValidator of a given RestApi.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/requestvalidators/{{$parameter[\"requestvalidator_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Resource",
					"value": "Delete Resource",
					"action": "Delete Resource",
					"description": "Deletes a Resource resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}"
						}
					}
				},
				{
					"name": "Get Resource",
					"value": "Get Resource",
					"action": "Get Resource",
					"description": "Lists information about a resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}"
						}
					}
				},
				{
					"name": "Update Resource",
					"value": "Update Resource",
					"action": "Update Resource",
					"description": "Changes information about a Resource resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources/{{$parameter[\"resource_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Rest Api",
					"value": "Delete Rest Api",
					"action": "Delete Rest Api",
					"description": "Deletes the specified API.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}"
						}
					}
				},
				{
					"name": "Get Rest Api",
					"value": "Get Rest Api",
					"action": "Get Rest Api",
					"description": "Lists the RestApi resource in the collection.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}"
						}
					}
				},
				{
					"name": "Put Rest Api",
					"value": "Put Rest Api",
					"action": "Put Rest Api",
					"description": "A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}"
						}
					}
				},
				{
					"name": "Update Rest Api",
					"value": "Update Rest Api",
					"action": "Update Rest Api",
					"description": "Changes information about the specified API.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}"
						}
					}
				},
				{
					"name": "Delete Stage",
					"value": "Delete Stage",
					"action": "Delete Stage",
					"description": "Deletes a Stage resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}"
						}
					}
				},
				{
					"name": "Get Stage",
					"value": "Get Stage",
					"action": "Get Stage",
					"description": "Gets information about a Stage resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}"
						}
					}
				},
				{
					"name": "Update Stage",
					"value": "Update Stage",
					"action": "Update Stage",
					"description": "Changes information about a Stage resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}"
						}
					}
				},
				{
					"name": "Delete Usage Plan",
					"value": "Delete Usage Plan",
					"action": "Delete Usage Plan",
					"description": "Deletes a usage plan of a given plan Id.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}"
						}
					}
				},
				{
					"name": "Get Usage Plan",
					"value": "Get Usage Plan",
					"action": "Get Usage Plan",
					"description": "Gets a usage plan of a given plan identifier.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}"
						}
					}
				},
				{
					"name": "Update Usage Plan",
					"value": "Update Usage Plan",
					"action": "Update Usage Plan",
					"description": "Updates a usage plan of a given plan Id.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}"
						}
					}
				},
				{
					"name": "Delete Usage Plan Key",
					"value": "Delete Usage Plan Key",
					"action": "Delete Usage Plan Key",
					"description": "Deletes a usage plan key and remove the underlying API key from the associated usage plan.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}/keys/{{$parameter[\"keyId\"]}}"
						}
					}
				},
				{
					"name": "Get Usage Plan Key",
					"value": "Get Usage Plan Key",
					"action": "Get Usage Plan Key",
					"description": "Gets a usage plan key of a given key identifier.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}/keys/{{$parameter[\"keyId\"]}}"
						}
					}
				},
				{
					"name": "Delete Vpc Link",
					"value": "Delete Vpc Link",
					"action": "Delete Vpc Link",
					"description": "Deletes an existing VpcLink of a specified identifier.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/vpclinks/{{$parameter[\"vpclink_id\"]}}"
						}
					}
				},
				{
					"name": "Get Vpc Link",
					"value": "Get Vpc Link",
					"action": "Get Vpc Link",
					"description": "Gets a specified VPC link under the caller's account in a region.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vpclinks/{{$parameter[\"vpclink_id\"]}}"
						}
					}
				},
				{
					"name": "Update Vpc Link",
					"value": "Update Vpc Link",
					"action": "Update Vpc Link",
					"description": "Updates an existing VpcLink of a specified identifier.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/vpclinks/{{$parameter[\"vpclink_id\"]}}"
						}
					}
				},
				{
					"name": "Flush Stage Authorizers Cache",
					"value": "Flush Stage Authorizers Cache",
					"action": "Flush Stage Authorizers Cache",
					"description": "Flushes all authorizer cache entries on a stage.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}/cache/authorizers"
						}
					}
				},
				{
					"name": "Flush Stage Cache",
					"value": "Flush Stage Cache",
					"action": "Flush Stage Cache",
					"description": "Flushes a stage's cache.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}/cache/data"
						}
					}
				},
				{
					"name": "Generate Client Certificate",
					"value": "Generate Client Certificate",
					"action": "Generate Client Certificate",
					"description": "Generates a ClientCertificate resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/clientcertificates"
						}
					}
				},
				{
					"name": "Get Client Certificates",
					"value": "Get Client Certificates",
					"action": "Get Client Certificates",
					"description": "Gets a collection of ClientCertificate resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/clientcertificates"
						}
					}
				},
				{
					"name": "Get Account",
					"value": "Get Account",
					"action": "Get Account",
					"description": "Gets information about the current Account resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/account"
						}
					}
				},
				{
					"name": "Update Account",
					"value": "Update Account",
					"action": "Update Account",
					"description": "Changes information about the current Account resource.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/account"
						}
					}
				},
				{
					"name": "Get Export",
					"value": "Get Export",
					"action": "Get Export",
					"description": "Exports a deployed version of a RestApi in a specified format.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}/exports/{{$parameter[\"export_type\"]}}"
						}
					}
				},
				{
					"name": "Get Gateway Responses",
					"value": "Get Gateway Responses",
					"action": "Get Gateway Responses",
					"description": "Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/gatewayresponses"
						}
					}
				},
				{
					"name": "Get Model Template",
					"value": "Get Model Template",
					"action": "Get Model Template",
					"description": "Generates a sample mapping template that can be used to transform a payload into the structure of a model.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/models/{{$parameter[\"model_name\"]}}/default_template"
						}
					}
				},
				{
					"name": "Get Resources",
					"value": "Get Resources",
					"action": "Get Resources",
					"description": "Lists information about a collection of Resource resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/resources"
						}
					}
				},
				{
					"name": "Get Sdk",
					"value": "Get Sdk",
					"action": "Get Sdk",
					"description": "Generates a client SDK for a RestApi and Stage.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/restapis/{{$parameter[\"restapi_id\"]}}/stages/{{$parameter[\"stage_name\"]}}/sdks/{{$parameter[\"sdk_type\"]}}"
						}
					}
				},
				{
					"name": "Get Sdk Type",
					"value": "Get Sdk Type",
					"action": "Get Sdk Type",
					"description": "Gets an SDK type.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sdktypes/{{$parameter[\"sdktype_id\"]}}"
						}
					}
				},
				{
					"name": "Get Sdk Types",
					"value": "Get Sdk Types",
					"action": "Get Sdk Types",
					"description": "Gets SDK types",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sdktypes"
						}
					}
				},
				{
					"name": "Get Tags",
					"value": "Get Tags",
					"action": "Get Tags",
					"description": "Gets the Tags collection for a given resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resource_arn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds or updates a tag on a given resource.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/tags/{{$parameter[\"resource_arn\"]}}"
						}
					}
				},
				{
					"name": "Get Usage",
					"value": "Get Usage",
					"action": "Get Usage",
					"description": "Gets the usage data of a usage plan in a specified time interval.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}/usage#startDate&endDate"
						}
					}
				},
				{
					"name": "Import Api Keys",
					"value": "Import Api Keys",
					"action": "Import Api Keys",
					"description": "Import API keys from an external source, such as a CSV-formatted file.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apikeys#mode=import&format"
						}
					}
				},
				{
					"name": "Import Rest Api",
					"value": "Import Rest Api",
					"action": "Import Rest Api",
					"description": "A feature of the API Gateway control service for creating a new API from an external API definition file.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/restapis#mode=import"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes a tag from a given resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resource_arn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Update Usage",
					"value": "Update Usage",
					"action": "Update Usage",
					"description": "Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/usageplans/{{$parameter[\"usageplanId\"]}}/keys/{{$parameter[\"keyId\"]}}/usage"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /apikeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the ApiKey.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the ApiKey.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether the ApiKey can be used by callers.",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Generate Distinct Id",
			"name": "generateDistinctId",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.",
			"routing": {
				"send": {
					"property": "generateDistinctId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Specifies a value of the API key.",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Stage Keys",
			"name": "stageKeys",
			"type": "json",
			"default": "[\n  {\n    \"stageName\": {}\n  }\n]",
			"description": "DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.",
			"routing": {
				"send": {
					"property": "stageKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Customer Id",
			"name": "customerId",
			"type": "string",
			"default": "",
			"description": "An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.",
			"routing": {
				"send": {
					"property": "customerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Api Key"
					]
				}
			}
		},
		{
			"displayName": "GET /apikeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "The name of queried API keys.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Customer Id",
			"name": "customerId",
			"description": "The identifier of a customer in AWS Marketplace or an external system, such as a developer portal.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "customerId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Include Values",
			"name": "includeValues",
			"description": "A boolean flag to specify whether (<code>true</code>) or not (<code>false</code>) the result contains key values.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeValues",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Keys"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/authorizers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the authorizer.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "TOKEN",
			"description": "The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.",
			"options": [
				{
					"name": "TOKEN",
					"value": "TOKEN"
				},
				{
					"name": "REQUEST",
					"value": "REQUEST"
				},
				{
					"name": "COGNITO USER POOLS",
					"value": "COGNITO_USER_POOLS"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Provider AR Ns",
			"name": "providerARNs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ",
			"routing": {
				"send": {
					"property": "providerARNs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Auth Type",
			"name": "authType",
			"type": "string",
			"default": "",
			"description": "Optional customer-defined field, used in OpenAPI imports and exports without functional impact.",
			"routing": {
				"send": {
					"property": "authType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Uri",
			"name": "authorizerUri",
			"type": "string",
			"default": "",
			"description": "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
			"routing": {
				"send": {
					"property": "authorizerUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Credentials",
			"name": "authorizerCredentials",
			"type": "string",
			"default": "",
			"description": "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
			"routing": {
				"send": {
					"property": "authorizerCredentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Identity Source",
			"name": "identitySource",
			"type": "string",
			"default": "",
			"description": "The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.",
			"routing": {
				"send": {
					"property": "identitySource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Identity Validation Expression",
			"name": "identityValidationExpression",
			"type": "string",
			"default": "",
			"description": "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
			"routing": {
				"send": {
					"property": "identityValidationExpression",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Result Ttl In Seconds",
			"name": "authorizerResultTtlInSeconds",
			"type": "number",
			"default": 0,
			"description": "The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.",
			"routing": {
				"send": {
					"property": "authorizerResultTtlInSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Authorizer"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/authorizers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizers"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizers"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizers"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizers"
					]
				}
			}
		},
		{
			"displayName": "POST /domainnames/{domain_name}/basepathmappings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The domain name of the BasePathMapping resource to create.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Base Path",
			"name": "basePath",
			"type": "string",
			"default": "",
			"description": "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
			"routing": {
				"send": {
					"property": "basePath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Base Path Mapping"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rest Api Id",
			"name": "restApiId",
			"type": "string",
			"default": "",
			"description": "The string identifier of the associated RestApi.",
			"routing": {
				"send": {
					"property": "restApiId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Stage",
			"name": "stage",
			"type": "string",
			"default": "",
			"description": "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
			"routing": {
				"send": {
					"property": "stage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /domainnames/{domain_name}/basepathmappings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mappings"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The domain name of a BasePathMapping resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mappings"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mappings"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mappings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mappings"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/deployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stageName",
			"type": "string",
			"default": "",
			"description": "The name of the Stage resource for the Deployment resource to create.",
			"routing": {
				"send": {
					"property": "stageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Stage Description",
			"name": "stageDescription",
			"type": "string",
			"default": "",
			"description": "The description of the Stage resource for the Deployment resource to create.",
			"routing": {
				"send": {
					"property": "stageDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description for the Deployment resource to create.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Cache Cluster Enabled",
			"name": "cacheClusterEnabled",
			"type": "boolean",
			"default": true,
			"description": "Enables a cache cluster for the Stage resource specified in the input.",
			"routing": {
				"send": {
					"property": "cacheClusterEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Cache Cluster Size",
			"name": "cacheClusterSize",
			"type": "options",
			"default": "0.5",
			"description": "Returns the size of the CacheCluster.",
			"options": [
				{
					"name": "0 5",
					"value": "0.5"
				},
				{
					"name": "1 6",
					"value": "1.6"
				},
				{
					"name": "6 1",
					"value": "6.1"
				},
				{
					"name": "13 5",
					"value": "13.5"
				},
				{
					"name": "28 4",
					"value": "28.4"
				},
				{
					"name": "58 2",
					"value": "58.2"
				},
				{
					"name": "118",
					"value": "118"
				},
				{
					"name": "237",
					"value": "237"
				}
			],
			"routing": {
				"send": {
					"property": "cacheClusterSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Variables",
			"name": "variables",
			"type": "json",
			"default": "{}",
			"description": "A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.",
			"routing": {
				"send": {
					"property": "variables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Canary Settings",
			"name": "canarySettings",
			"type": "json",
			"default": "{\n  \"stageVariableOverrides\": {},\n  \"useStageCache\": {}\n}",
			"description": "The input configuration for a canary deployment.",
			"routing": {
				"send": {
					"property": "canarySettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Tracing Enabled",
			"name": "tracingEnabled",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether active tracing with X-ray is enabled for the Stage.",
			"routing": {
				"send": {
					"property": "tracingEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Deployment"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/deployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/documentation/parts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Part"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Location",
			"name": "location",
			"type": "json",
			"default": "{\n  \"path\": {},\n  \"method\": {},\n  \"statusCode\": {},\n  \"name\": {}\n}",
			"description": "Specifies the target API entity to which the documentation applies.",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Part"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Properties",
			"name": "properties",
			"type": "string",
			"default": "",
			"description": "The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/documentation/parts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "The type of API entities of the to-be-retrieved documentation parts. ",
			"default": "API",
			"type": "options",
			"options": [
				{
					"name": "API",
					"value": "API"
				},
				{
					"name": "AUTHORIZER",
					"value": "AUTHORIZER"
				},
				{
					"name": "MODEL",
					"value": "MODEL"
				},
				{
					"name": "RESOURCE",
					"value": "RESOURCE"
				},
				{
					"name": "METHOD",
					"value": "METHOD"
				},
				{
					"name": "PATH PARAMETER",
					"value": "PATH_PARAMETER"
				},
				{
					"name": "QUERY PARAMETER",
					"value": "QUERY_PARAMETER"
				},
				{
					"name": "REQUEST HEADER",
					"value": "REQUEST_HEADER"
				},
				{
					"name": "REQUEST BODY",
					"value": "REQUEST_BODY"
				},
				{
					"name": "RESPONSE",
					"value": "RESPONSE"
				},
				{
					"name": "RESPONSE HEADER",
					"value": "RESPONSE_HEADER"
				},
				{
					"name": "RESPONSE BODY",
					"value": "RESPONSE_BODY"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "The name of API entities of the to-be-retrieved documentation parts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"description": "The path of API entities of the to-be-retrieved documentation parts.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "path",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Location Status",
			"name": "locationStatus",
			"description": "The status of the API documentation parts to retrieve. Valid values are <code>DOCUMENTED</code> for retrieving DocumentationPart resources with content and <code>UNDOCUMENTED</code> for DocumentationPart resources without content.",
			"default": "DOCUMENTED",
			"type": "options",
			"options": [
				{
					"name": "DOCUMENTED",
					"value": "DOCUMENTED"
				},
				{
					"name": "UNDOCUMENTED",
					"value": "UNDOCUMENTED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "locationStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}/documentation/parts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"description": "A query parameter to indicate whether to overwrite (<code>OVERWRITE</code>) any existing DocumentationParts definition or to merge (<code>MERGE</code>) the new definition into the existing one. The default value is <code>MERGE</code>.",
			"default": "merge",
			"type": "options",
			"options": [
				{
					"name": "Merge",
					"value": "merge"
				},
				{
					"name": "Overwrite",
					"value": "overwrite"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "mode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Failonwarnings",
			"name": "failonwarnings",
			"description": "A query parameter to specify whether to rollback the documentation importation (<code>true</code>) or not (<code>false</code>) when a warning is encountered. The default value is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "failonwarnings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Documentation Parts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.",
			"routing": {
				"send": {
					"property": "body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Documentation Parts"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/documentation/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Version"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Documentation Version",
			"name": "documentationVersion",
			"type": "string",
			"default": "",
			"description": "The version identifier of the new snapshot.",
			"routing": {
				"send": {
					"property": "documentationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stageName",
			"type": "string",
			"default": "",
			"description": "The stage name to be associated with the new documentation snapshot.",
			"routing": {
				"send": {
					"property": "stageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description about the new documentation snapshot.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/documentation/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Versions"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Versions"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Versions"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /domainnames",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The name of the DomainName resource.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Certificate Body",
			"name": "certificateBody",
			"type": "string",
			"default": "",
			"description": "[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.",
			"routing": {
				"send": {
					"property": "certificateBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Certificate Private Key",
			"name": "certificatePrivateKey",
			"type": "string",
			"default": "",
			"description": "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
			"routing": {
				"send": {
					"property": "certificatePrivateKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Certificate Chain",
			"name": "certificateChain",
			"type": "string",
			"default": "",
			"description": "[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.",
			"routing": {
				"send": {
					"property": "certificateChain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Certificate Arn",
			"name": "certificateArn",
			"type": "string",
			"default": "",
			"description": "The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.",
			"routing": {
				"send": {
					"property": "certificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Regional Certificate Name",
			"name": "regionalCertificateName",
			"type": "string",
			"default": "",
			"description": "The user-friendly name of the certificate that will be used by regional endpoint for this domain name.",
			"routing": {
				"send": {
					"property": "regionalCertificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Regional Certificate Arn",
			"name": "regionalCertificateArn",
			"type": "string",
			"default": "",
			"description": "The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.",
			"routing": {
				"send": {
					"property": "regionalCertificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Configuration",
			"name": "endpointConfiguration",
			"type": "json",
			"default": "{\n  \"types\": [\n    null\n  ],\n  \"vpcEndpointIds\": {}\n}",
			"description": "The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ",
			"routing": {
				"send": {
					"property": "endpointConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Security Policy",
			"name": "securityPolicy",
			"type": "options",
			"default": "TLS_1_0",
			"description": "The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.",
			"options": [
				{
					"name": "TLS 1 0",
					"value": "TLS_1_0"
				},
				{
					"name": "TLS 1 2",
					"value": "TLS_1_2"
				}
			],
			"routing": {
				"send": {
					"property": "securityPolicy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Mutual Tls Authentication",
			"name": "mutualTlsAuthentication",
			"type": "json",
			"default": "{\n  \"truststoreVersion\": {}\n}",
			"description": "The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.",
			"routing": {
				"send": {
					"property": "mutualTlsAuthentication",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Ownership Verification Certificate Arn",
			"name": "ownershipVerificationCertificateArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.",
			"routing": {
				"send": {
					"property": "ownershipVerificationCertificateArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Name"
					]
				}
			}
		},
		{
			"displayName": "GET /domainnames",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Names"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Names"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Names"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Names"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/models",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The RestApi identifier under which the Model will be created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the model. Must be alphanumeric.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the model.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Schema",
			"name": "schema",
			"type": "string",
			"default": "",
			"description": "The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.",
			"routing": {
				"send": {
					"property": "schema",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content Type",
			"name": "contentType",
			"type": "string",
			"default": "",
			"description": "The content-type for the model.",
			"routing": {
				"send": {
					"property": "contentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Model"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/models",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Models"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/requestvalidators",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the to-be-created RequestValidator.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Validate Request Body",
			"name": "validateRequestBody",
			"type": "boolean",
			"default": true,
			"description": "A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).",
			"routing": {
				"send": {
					"property": "validateRequestBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Validate Request Parameters",
			"name": "validateRequestParameters",
			"type": "boolean",
			"default": true,
			"description": "A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.",
			"routing": {
				"send": {
					"property": "validateRequestParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Request Validator"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/requestvalidators",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validators"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validators"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validators"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validators"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validators"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/resources/{parent_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "Parent Id",
			"name": "parent_id",
			"required": true,
			"description": "The parent resource's identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Path Part",
			"name": "pathPart",
			"type": "string",
			"default": "",
			"description": "The last path segment for this resource.",
			"routing": {
				"send": {
					"property": "pathPart",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the RestApi.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the RestApi.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "string",
			"default": "",
			"description": "A version identifier for the API.",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Clone From",
			"name": "cloneFrom",
			"type": "string",
			"default": "",
			"description": "The ID of the RestApi that you want to clone from.",
			"routing": {
				"send": {
					"property": "cloneFrom",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Binary Media Types",
			"name": "binaryMediaTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.",
			"routing": {
				"send": {
					"property": "binaryMediaTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Minimum Compression Size",
			"name": "minimumCompressionSize",
			"type": "number",
			"default": 0,
			"description": "A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.",
			"routing": {
				"send": {
					"property": "minimumCompressionSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Api Key Source",
			"name": "apiKeySource",
			"type": "options",
			"default": "HEADER",
			"description": "The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.",
			"options": [
				{
					"name": "HEADER",
					"value": "HEADER"
				},
				{
					"name": "AUTHORIZER",
					"value": "AUTHORIZER"
				}
			],
			"routing": {
				"send": {
					"property": "apiKeySource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Configuration",
			"name": "endpointConfiguration",
			"type": "json",
			"default": "{\n  \"types\": [\n    null\n  ],\n  \"vpcEndpointIds\": {}\n}",
			"description": "The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ",
			"routing": {
				"send": {
					"property": "endpointConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Policy",
			"name": "policy",
			"type": "string",
			"default": "",
			"description": "A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Disable Execute Api Endpoint",
			"name": "disableExecuteApiEndpoint",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint",
			"routing": {
				"send": {
					"property": "disableExecuteApiEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rest Api"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Apis"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Apis"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Apis"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Apis"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/stages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Stage Name",
			"name": "stageName",
			"type": "string",
			"default": "",
			"description": "The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.",
			"routing": {
				"send": {
					"property": "stageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Deployment Id",
			"name": "deploymentId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Deployment resource for the Stage resource.",
			"routing": {
				"send": {
					"property": "deploymentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the Stage resource.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Cache Cluster Enabled",
			"name": "cacheClusterEnabled",
			"type": "boolean",
			"default": true,
			"description": "Whether cache clustering is enabled for the stage.",
			"routing": {
				"send": {
					"property": "cacheClusterEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Cache Cluster Size",
			"name": "cacheClusterSize",
			"type": "options",
			"default": "0.5",
			"description": "Returns the size of the CacheCluster.",
			"options": [
				{
					"name": "0 5",
					"value": "0.5"
				},
				{
					"name": "1 6",
					"value": "1.6"
				},
				{
					"name": "6 1",
					"value": "6.1"
				},
				{
					"name": "13 5",
					"value": "13.5"
				},
				{
					"name": "28 4",
					"value": "28.4"
				},
				{
					"name": "58 2",
					"value": "58.2"
				},
				{
					"name": "118",
					"value": "118"
				},
				{
					"name": "237",
					"value": "237"
				}
			],
			"routing": {
				"send": {
					"property": "cacheClusterSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Variables",
			"name": "variables",
			"type": "json",
			"default": "{}",
			"description": "A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.",
			"routing": {
				"send": {
					"property": "variables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Documentation Version",
			"name": "documentationVersion",
			"type": "string",
			"default": "",
			"description": "The version of the associated API documentation.",
			"routing": {
				"send": {
					"property": "documentationVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Canary Settings",
			"name": "canarySettings",
			"type": "json",
			"default": "{\n  \"deploymentId\": {},\n  \"stageVariableOverrides\": {},\n  \"useStageCache\": {}\n}",
			"description": "Configuration settings of a canary deployment.",
			"routing": {
				"send": {
					"property": "canarySettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Tracing Enabled",
			"name": "tracingEnabled",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether active tracing with X-ray is enabled for the Stage.",
			"routing": {
				"send": {
					"property": "tracingEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Stage"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/stages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stages"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stages"
					]
				}
			}
		},
		{
			"displayName": "Deployment Id",
			"name": "deploymentId",
			"description": "The stages' deployment identifiers.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "deploymentId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stages"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stages"
					]
				}
			}
		},
		{
			"displayName": "POST /usageplans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the usage plan.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the usage plan.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Api Stages",
			"name": "apiStages",
			"type": "json",
			"default": "[\n  {\n    \"stage\": {},\n    \"throttle\": {}\n  }\n]",
			"description": "The associated API stages of the usage plan.",
			"routing": {
				"send": {
					"property": "apiStages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Throttle",
			"name": "throttle",
			"type": "json",
			"default": "{\n  \"rateLimit\": {}\n}",
			"description": " The API request rate limits.",
			"routing": {
				"send": {
					"property": "throttle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Quota",
			"name": "quota",
			"type": "json",
			"default": "{\n  \"offset\": {},\n  \"period\": {}\n}",
			"description": "Quotas configured for a usage plan.",
			"routing": {
				"send": {
					"property": "quota",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "GET /usageplans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plans"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plans"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"description": "The identifier of the API key associated with the usage plans.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plans"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plans"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plans"
					]
				}
			}
		},
		{
			"displayName": "POST /usageplans/{usageplanId}/keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the UsagePlan resource representing the usage plan containing the to-be-created UsagePlanKey resource representing a plan customer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key Id",
			"name": "keyId",
			"type": "string",
			"default": "",
			"description": "The identifier of a UsagePlanKey resource for a plan customer.",
			"routing": {
				"send": {
					"property": "keyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key Type",
			"name": "keyType",
			"type": "string",
			"default": "",
			"description": "The type of a UsagePlanKey resource for a plan customer.",
			"routing": {
				"send": {
					"property": "keyType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "GET /usageplans/{usageplanId}/keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Keys"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the UsagePlan resource representing the usage plan containing the to-be-retrieved UsagePlanKey resource representing a plan customer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Keys"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Keys"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Keys"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A query parameter specifying the name of the to-be-returned usage plan keys.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Keys"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Keys"
					]
				}
			}
		},
		{
			"displayName": "POST /vpclinks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Link"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name used to label and identify the VPC link.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the VPC link.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Link"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Arns",
			"name": "targetArns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.",
			"routing": {
				"send": {
					"property": "targetArns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "GET /vpclinks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Links"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Links"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Links"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Links"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apikeys/{api_Key}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Api Key"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_Key",
			"required": true,
			"description": "The identifier of the ApiKey resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Api Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Api Key"
					]
				}
			}
		},
		{
			"displayName": "GET /apikeys/{api_Key}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Key"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_Key",
			"required": true,
			"description": "The identifier of the ApiKey resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Key"
					]
				}
			}
		},
		{
			"displayName": "Include Value",
			"name": "includeValue",
			"description": "A boolean flag to specify whether (<code>true</code>) or not (<code>false</code>) the result contains the key value.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeValue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Api Key"
					]
				}
			}
		},
		{
			"displayName": "PATCH /apikeys/{api_Key}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Api Key"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "api_Key",
			"required": true,
			"description": "The identifier of the ApiKey resource to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Api Key"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Api Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Api Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/authorizers/{authorizer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Id",
			"name": "authorizer_id",
			"required": true,
			"description": "The identifier of the Authorizer resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Authorizer"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/authorizers/{authorizer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Id",
			"name": "authorizer_id",
			"required": true,
			"description": "The identifier of the Authorizer resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Authorizer"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/authorizers/{authorizer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Id",
			"name": "authorizer_id",
			"required": true,
			"description": "Specifies a test invoke authorizer request's Authorizer ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Headers",
			"name": "headers",
			"type": "json",
			"default": "{}",
			"description": "A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.",
			"routing": {
				"send": {
					"property": "headers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Multi Value Headers",
			"name": "multiValueHeaders",
			"type": "json",
			"default": "{}",
			"description": "The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.",
			"routing": {
				"send": {
					"property": "multiValueHeaders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Path With Query String",
			"name": "pathWithQueryString",
			"type": "string",
			"default": "",
			"description": "The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.",
			"routing": {
				"send": {
					"property": "pathWithQueryString",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "The simulated request body of an incoming invocation request.",
			"routing": {
				"send": {
					"property": "body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Stage Variables",
			"name": "stageVariables",
			"type": "json",
			"default": "{}",
			"description": "A key-value map of stage variables to simulate an invocation on a deployed Stage.",
			"routing": {
				"send": {
					"property": "stageVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Additional Context",
			"name": "additionalContext",
			"type": "json",
			"default": "{}",
			"description": "A key-value map of additional context variables.",
			"routing": {
				"send": {
					"property": "additionalContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Authorizer"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/authorizers/{authorizer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Id",
			"name": "authorizer_id",
			"required": true,
			"description": "The identifier of the Authorizer resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Authorizer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Authorizer"
					]
				}
			}
		},
		{
			"displayName": "DELETE /domainnames/{domain_name}/basepathmappings/{base_path}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The domain name of the BasePathMapping resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Base Path",
			"name": "base_path",
			"required": true,
			"description": "<p>The base path name of the BasePathMapping resource to delete.</p> <p>To specify an empty base path, set this parameter to <code>'(none)'</code>.</p>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "GET /domainnames/{domain_name}/basepathmappings/{base_path}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The domain name of the BasePathMapping resource to be described.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Base Path",
			"name": "base_path",
			"required": true,
			"description": "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify any base path name after the domain name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "PATCH /domainnames/{domain_name}/basepathmappings/{base_path}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The domain name of the BasePathMapping resource to change.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Base Path",
			"name": "base_path",
			"required": true,
			"description": "<p>The base path of the BasePathMapping resource to change.</p> <p>To specify an empty base path, set this parameter to <code>'(none)'</code>.</p>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Base Path Mapping"
					]
				}
			}
		},
		{
			"displayName": "DELETE /clientcertificates/{clientcertificate_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Clientcertificate Id",
			"name": "clientcertificate_id",
			"required": true,
			"description": "The identifier of the ClientCertificate resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "GET /clientcertificates/{clientcertificate_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Clientcertificate Id",
			"name": "clientcertificate_id",
			"required": true,
			"description": "The identifier of the ClientCertificate resource to be described.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "PATCH /clientcertificates/{clientcertificate_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Clientcertificate Id",
			"name": "clientcertificate_id",
			"required": true,
			"description": "The identifier of the ClientCertificate resource to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/deployments/{deployment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Deployment"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Deployment"
					]
				}
			}
		},
		{
			"displayName": "Deployment Id",
			"name": "deployment_id",
			"required": true,
			"description": "The identifier of the Deployment resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Deployment"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/deployments/{deployment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployment"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployment"
					]
				}
			}
		},
		{
			"displayName": "Deployment Id",
			"name": "deployment_id",
			"required": true,
			"description": "The identifier of the Deployment resource to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployment"
					]
				}
			}
		},
		{
			"displayName": "Embed",
			"name": "embed",
			"description": "A query parameter to retrieve the specified embedded resources of the returned Deployment resource in the response. In a REST API call, this <code>embed</code> parameter value is a list of comma-separated strings, as in <code>GET /restapis/{restapi_id}/deployments/{deployment_id}?embed=var1,var2</code>. The SDK and other platform-dependent libraries might use a different format for the list. Currently, this request supports only retrieval of the embedded API summary this way. Hence, the parameter value must be a single-valued list containing only the <code>\"apisummary\"</code> string. For example, <code>GET /restapis/{restapi_id}/deployments/{deployment_id}?embed=apisummary</code>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "embed",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployment"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/deployments/{deployment_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Deployment"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Deployment"
					]
				}
			}
		},
		{
			"displayName": "Deployment Id",
			"name": "deployment_id",
			"required": true,
			"description": "The replacement identifier for the Deployment resource to change information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Deployment"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Deployment"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/documentation/parts/{part_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Part Id",
			"name": "part_id",
			"required": true,
			"description": "The identifier of the to-be-deleted documentation part.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/documentation/parts/{part_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Part Id",
			"name": "part_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/documentation/parts/{part_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Part Id",
			"name": "part_id",
			"required": true,
			"description": "The identifier of the to-be-updated documentation part.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Part"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/documentation/versions/{doc_version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Doc Version",
			"name": "doc_version",
			"required": true,
			"description": "The version identifier of a to-be-deleted documentation snapshot.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/documentation/versions/{doc_version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Doc Version",
			"name": "doc_version",
			"required": true,
			"description": "The version identifier of the to-be-retrieved documentation snapshot.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/documentation/versions/{doc_version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi..",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Doc Version",
			"name": "doc_version",
			"required": true,
			"description": "The version identifier of the to-be-updated documentation version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Documentation Version"
					]
				}
			}
		},
		{
			"displayName": "DELETE /domainnames/{domain_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The name of the DomainName resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Name"
					]
				}
			}
		},
		{
			"displayName": "GET /domainnames/{domain_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The name of the DomainName resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain Name"
					]
				}
			}
		},
		{
			"displayName": "PATCH /domainnames/{domain_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domain_name",
			"required": true,
			"description": "The name of the DomainName resource to be changed.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Name"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/gatewayresponses/{response_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Response Type",
			"name": "response_type",
			"required": true,
			"description": "The response type of the associated GatewayResponse.",
			"default": "DEFAULT_4XX",
			"type": "options",
			"options": [
				{
					"name": "DEFAULT 4 XX",
					"value": "DEFAULT_4XX"
				},
				{
					"name": "DEFAULT 5 XX",
					"value": "DEFAULT_5XX"
				},
				{
					"name": "RESOURCE NOT FOUND",
					"value": "RESOURCE_NOT_FOUND"
				},
				{
					"name": "UNAUTHORIZED",
					"value": "UNAUTHORIZED"
				},
				{
					"name": "INVALID API KEY",
					"value": "INVALID_API_KEY"
				},
				{
					"name": "ACCESS DENIED",
					"value": "ACCESS_DENIED"
				},
				{
					"name": "AUTHORIZER FAILURE",
					"value": "AUTHORIZER_FAILURE"
				},
				{
					"name": "AUTHORIZER CONFIGURATION ERROR",
					"value": "AUTHORIZER_CONFIGURATION_ERROR"
				},
				{
					"name": "INVALID SIGNATURE",
					"value": "INVALID_SIGNATURE"
				},
				{
					"name": "EXPIRED TOKEN",
					"value": "EXPIRED_TOKEN"
				},
				{
					"name": "MISSING AUTHENTICATION TOKEN",
					"value": "MISSING_AUTHENTICATION_TOKEN"
				},
				{
					"name": "INTEGRATION FAILURE",
					"value": "INTEGRATION_FAILURE"
				},
				{
					"name": "INTEGRATION TIMEOUT",
					"value": "INTEGRATION_TIMEOUT"
				},
				{
					"name": "API CONFIGURATION ERROR",
					"value": "API_CONFIGURATION_ERROR"
				},
				{
					"name": "UNSUPPORTED MEDIA TYPE",
					"value": "UNSUPPORTED_MEDIA_TYPE"
				},
				{
					"name": "BAD REQUEST PARAMETERS",
					"value": "BAD_REQUEST_PARAMETERS"
				},
				{
					"name": "BAD REQUEST BODY",
					"value": "BAD_REQUEST_BODY"
				},
				{
					"name": "REQUEST TOO LARGE",
					"value": "REQUEST_TOO_LARGE"
				},
				{
					"name": "THROTTLED",
					"value": "THROTTLED"
				},
				{
					"name": "QUOTA EXCEEDED",
					"value": "QUOTA_EXCEEDED"
				},
				{
					"name": "WAF FILTERED",
					"value": "WAF_FILTERED"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/gatewayresponses/{response_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Response Type",
			"name": "response_type",
			"required": true,
			"description": "The response type of the associated GatewayResponse.",
			"default": "DEFAULT_4XX",
			"type": "options",
			"options": [
				{
					"name": "DEFAULT 4 XX",
					"value": "DEFAULT_4XX"
				},
				{
					"name": "DEFAULT 5 XX",
					"value": "DEFAULT_5XX"
				},
				{
					"name": "RESOURCE NOT FOUND",
					"value": "RESOURCE_NOT_FOUND"
				},
				{
					"name": "UNAUTHORIZED",
					"value": "UNAUTHORIZED"
				},
				{
					"name": "INVALID API KEY",
					"value": "INVALID_API_KEY"
				},
				{
					"name": "ACCESS DENIED",
					"value": "ACCESS_DENIED"
				},
				{
					"name": "AUTHORIZER FAILURE",
					"value": "AUTHORIZER_FAILURE"
				},
				{
					"name": "AUTHORIZER CONFIGURATION ERROR",
					"value": "AUTHORIZER_CONFIGURATION_ERROR"
				},
				{
					"name": "INVALID SIGNATURE",
					"value": "INVALID_SIGNATURE"
				},
				{
					"name": "EXPIRED TOKEN",
					"value": "EXPIRED_TOKEN"
				},
				{
					"name": "MISSING AUTHENTICATION TOKEN",
					"value": "MISSING_AUTHENTICATION_TOKEN"
				},
				{
					"name": "INTEGRATION FAILURE",
					"value": "INTEGRATION_FAILURE"
				},
				{
					"name": "INTEGRATION TIMEOUT",
					"value": "INTEGRATION_TIMEOUT"
				},
				{
					"name": "API CONFIGURATION ERROR",
					"value": "API_CONFIGURATION_ERROR"
				},
				{
					"name": "UNSUPPORTED MEDIA TYPE",
					"value": "UNSUPPORTED_MEDIA_TYPE"
				},
				{
					"name": "BAD REQUEST PARAMETERS",
					"value": "BAD_REQUEST_PARAMETERS"
				},
				{
					"name": "BAD REQUEST BODY",
					"value": "BAD_REQUEST_BODY"
				},
				{
					"name": "REQUEST TOO LARGE",
					"value": "REQUEST_TOO_LARGE"
				},
				{
					"name": "THROTTLED",
					"value": "THROTTLED"
				},
				{
					"name": "QUOTA EXCEEDED",
					"value": "QUOTA_EXCEEDED"
				},
				{
					"name": "WAF FILTERED",
					"value": "WAF_FILTERED"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}/gatewayresponses/{response_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Response Type",
			"name": "response_type",
			"required": true,
			"description": "The response type of the associated GatewayResponse",
			"default": "DEFAULT_4XX",
			"type": "options",
			"options": [
				{
					"name": "DEFAULT 4 XX",
					"value": "DEFAULT_4XX"
				},
				{
					"name": "DEFAULT 5 XX",
					"value": "DEFAULT_5XX"
				},
				{
					"name": "RESOURCE NOT FOUND",
					"value": "RESOURCE_NOT_FOUND"
				},
				{
					"name": "UNAUTHORIZED",
					"value": "UNAUTHORIZED"
				},
				{
					"name": "INVALID API KEY",
					"value": "INVALID_API_KEY"
				},
				{
					"name": "ACCESS DENIED",
					"value": "ACCESS_DENIED"
				},
				{
					"name": "AUTHORIZER FAILURE",
					"value": "AUTHORIZER_FAILURE"
				},
				{
					"name": "AUTHORIZER CONFIGURATION ERROR",
					"value": "AUTHORIZER_CONFIGURATION_ERROR"
				},
				{
					"name": "INVALID SIGNATURE",
					"value": "INVALID_SIGNATURE"
				},
				{
					"name": "EXPIRED TOKEN",
					"value": "EXPIRED_TOKEN"
				},
				{
					"name": "MISSING AUTHENTICATION TOKEN",
					"value": "MISSING_AUTHENTICATION_TOKEN"
				},
				{
					"name": "INTEGRATION FAILURE",
					"value": "INTEGRATION_FAILURE"
				},
				{
					"name": "INTEGRATION TIMEOUT",
					"value": "INTEGRATION_TIMEOUT"
				},
				{
					"name": "API CONFIGURATION ERROR",
					"value": "API_CONFIGURATION_ERROR"
				},
				{
					"name": "UNSUPPORTED MEDIA TYPE",
					"value": "UNSUPPORTED_MEDIA_TYPE"
				},
				{
					"name": "BAD REQUEST PARAMETERS",
					"value": "BAD_REQUEST_PARAMETERS"
				},
				{
					"name": "BAD REQUEST BODY",
					"value": "BAD_REQUEST_BODY"
				},
				{
					"name": "REQUEST TOO LARGE",
					"value": "REQUEST_TOO_LARGE"
				},
				{
					"name": "THROTTLED",
					"value": "THROTTLED"
				},
				{
					"name": "QUOTA EXCEEDED",
					"value": "QUOTA_EXCEEDED"
				},
				{
					"name": "WAF FILTERED",
					"value": "WAF_FILTERED"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "statusCode",
			"type": "string",
			"default": "",
			"description": "The status code.",
			"routing": {
				"send": {
					"property": "statusCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Response Parameters",
			"name": "responseParameters",
			"type": "json",
			"default": "{}",
			"description": "Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.",
			"routing": {
				"send": {
					"property": "responseParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Response Templates",
			"name": "responseTemplates",
			"type": "json",
			"default": "{}",
			"description": "Response templates of the GatewayResponse as a string-to-string map of key-value pairs.",
			"routing": {
				"send": {
					"property": "responseTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/gatewayresponses/{response_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Response Type",
			"name": "response_type",
			"required": true,
			"description": "The response type of the associated GatewayResponse.",
			"default": "DEFAULT_4XX",
			"type": "options",
			"options": [
				{
					"name": "DEFAULT 4 XX",
					"value": "DEFAULT_4XX"
				},
				{
					"name": "DEFAULT 5 XX",
					"value": "DEFAULT_5XX"
				},
				{
					"name": "RESOURCE NOT FOUND",
					"value": "RESOURCE_NOT_FOUND"
				},
				{
					"name": "UNAUTHORIZED",
					"value": "UNAUTHORIZED"
				},
				{
					"name": "INVALID API KEY",
					"value": "INVALID_API_KEY"
				},
				{
					"name": "ACCESS DENIED",
					"value": "ACCESS_DENIED"
				},
				{
					"name": "AUTHORIZER FAILURE",
					"value": "AUTHORIZER_FAILURE"
				},
				{
					"name": "AUTHORIZER CONFIGURATION ERROR",
					"value": "AUTHORIZER_CONFIGURATION_ERROR"
				},
				{
					"name": "INVALID SIGNATURE",
					"value": "INVALID_SIGNATURE"
				},
				{
					"name": "EXPIRED TOKEN",
					"value": "EXPIRED_TOKEN"
				},
				{
					"name": "MISSING AUTHENTICATION TOKEN",
					"value": "MISSING_AUTHENTICATION_TOKEN"
				},
				{
					"name": "INTEGRATION FAILURE",
					"value": "INTEGRATION_FAILURE"
				},
				{
					"name": "INTEGRATION TIMEOUT",
					"value": "INTEGRATION_TIMEOUT"
				},
				{
					"name": "API CONFIGURATION ERROR",
					"value": "API_CONFIGURATION_ERROR"
				},
				{
					"name": "UNSUPPORTED MEDIA TYPE",
					"value": "UNSUPPORTED_MEDIA_TYPE"
				},
				{
					"name": "BAD REQUEST PARAMETERS",
					"value": "BAD_REQUEST_PARAMETERS"
				},
				{
					"name": "BAD REQUEST BODY",
					"value": "BAD_REQUEST_BODY"
				},
				{
					"name": "REQUEST TOO LARGE",
					"value": "REQUEST_TOO_LARGE"
				},
				{
					"name": "THROTTLED",
					"value": "THROTTLED"
				},
				{
					"name": "QUOTA EXCEEDED",
					"value": "QUOTA_EXCEEDED"
				},
				{
					"name": "WAF FILTERED",
					"value": "WAF_FILTERED"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Gateway Response"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a delete integration request's resource identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies a delete integration request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a get integration request's resource identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies a get integration request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a put integration request's resource ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies the HTTP method for the integration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "HTTP",
			"description": "The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ",
			"options": [
				{
					"name": "HTTP",
					"value": "HTTP"
				},
				{
					"name": "AWS",
					"value": "AWS"
				},
				{
					"name": "MOCK",
					"value": "MOCK"
				},
				{
					"name": "HTTP PROXY",
					"value": "HTTP_PROXY"
				},
				{
					"name": "AWS PROXY",
					"value": "AWS_PROXY"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "httpMethod",
			"type": "string",
			"default": "",
			"description": "The HTTP method for the integration.",
			"routing": {
				"send": {
					"property": "httpMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Uri",
			"name": "uri",
			"type": "string",
			"default": "",
			"description": "Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.",
			"routing": {
				"send": {
					"property": "uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Connection Type",
			"name": "connectionType",
			"type": "options",
			"default": "INTERNET",
			"description": "The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.",
			"options": [
				{
					"name": "INTERNET",
					"value": "INTERNET"
				},
				{
					"name": "VPC LINK",
					"value": "VPC_LINK"
				}
			],
			"routing": {
				"send": {
					"property": "connectionType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Connection Id",
			"name": "connectionId",
			"type": "string",
			"default": "",
			"description": "The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.",
			"routing": {
				"send": {
					"property": "connectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Credentials",
			"name": "credentials",
			"type": "string",
			"default": "",
			"description": "Specifies whether credentials are required for a put integration.",
			"routing": {
				"send": {
					"property": "credentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Request Parameters",
			"name": "requestParameters",
			"type": "json",
			"default": "{}",
			"description": "A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.",
			"routing": {
				"send": {
					"property": "requestParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Request Templates",
			"name": "requestTemplates",
			"type": "json",
			"default": "{}",
			"description": "Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.",
			"routing": {
				"send": {
					"property": "requestTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Passthrough Behavior",
			"name": "passthroughBehavior",
			"type": "string",
			"default": "",
			"description": "Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ",
			"routing": {
				"send": {
					"property": "passthroughBehavior",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Cache Namespace",
			"name": "cacheNamespace",
			"type": "string",
			"default": "",
			"description": "Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.",
			"routing": {
				"send": {
					"property": "cacheNamespace",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Cache Key Parameters",
			"name": "cacheKeyParameters",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.",
			"routing": {
				"send": {
					"property": "cacheKeyParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Content Handling",
			"name": "contentHandling",
			"type": "options",
			"default": "CONVERT_TO_BINARY",
			"description": "<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>",
			"options": [
				{
					"name": "CONVERT TO BINARY",
					"value": "CONVERT_TO_BINARY"
				},
				{
					"name": "CONVERT TO TEXT",
					"value": "CONVERT_TO_TEXT"
				}
			],
			"routing": {
				"send": {
					"property": "contentHandling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Timeout In Millis",
			"name": "timeoutInMillis",
			"type": "number",
			"default": 0,
			"description": "Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.",
			"routing": {
				"send": {
					"property": "timeoutInMillis",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Tls Config",
			"name": "tlsConfig",
			"type": "json",
			"default": "{}",
			"description": "Specifies the TLS configuration for an integration.",
			"routing": {
				"send": {
					"property": "tlsConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Represents an update integration request's resource identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Represents an update integration request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a delete integration response request's resource identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies a delete integration response request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "Specifies a delete integration response request's status code.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Response"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a get integration response request's resource identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies a get integration response request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "Specifies a get integration response request's status code.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Integration Response"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a put integration response request's resource identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies a put integration response request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "Specifies the status code that is used to map the integration response to an existing MethodResponse.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Selection Pattern",
			"name": "selectionPattern",
			"type": "string",
			"default": "",
			"description": "Specifies the selection pattern of a put integration response.",
			"routing": {
				"send": {
					"property": "selectionPattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Response Parameters",
			"name": "responseParameters",
			"type": "json",
			"default": "{}",
			"description": "A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.",
			"routing": {
				"send": {
					"property": "responseParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Response Templates",
			"name": "responseTemplates",
			"type": "json",
			"default": "{}",
			"description": "Specifies a put integration response's templates.",
			"routing": {
				"send": {
					"property": "responseTemplates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Content Handling",
			"name": "contentHandling",
			"type": "options",
			"default": "CONVERT_TO_BINARY",
			"description": "<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>",
			"options": [
				{
					"name": "CONVERT TO BINARY",
					"value": "CONVERT_TO_BINARY"
				},
				{
					"name": "CONVERT TO TEXT",
					"value": "CONVERT_TO_TEXT"
				}
			],
			"routing": {
				"send": {
					"property": "contentHandling",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Integration Response"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies an update integration response request's resource identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies an update integration response request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "Specifies an update integration response request's status code.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Integration Response"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "The HTTP verb of the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies the method request's HTTP method type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the new Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies the method request's HTTP method type.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Authorization Type",
			"name": "authorizationType",
			"type": "string",
			"default": "",
			"description": "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
			"routing": {
				"send": {
					"property": "authorizationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Authorizer Id",
			"name": "authorizerId",
			"type": "string",
			"default": "",
			"description": "Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.",
			"routing": {
				"send": {
					"property": "authorizerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Api Key Required",
			"name": "apiKeyRequired",
			"type": "boolean",
			"default": true,
			"description": "Specifies whether the method required a valid ApiKey.",
			"routing": {
				"send": {
					"property": "apiKeyRequired",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Operation Name",
			"name": "operationName",
			"type": "string",
			"default": "",
			"description": "A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.",
			"routing": {
				"send": {
					"property": "operationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Request Parameters",
			"name": "requestParameters",
			"type": "json",
			"default": "{}",
			"description": "A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.",
			"routing": {
				"send": {
					"property": "requestParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Request Models",
			"name": "requestModels",
			"type": "json",
			"default": "{}",
			"description": "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
			"routing": {
				"send": {
					"property": "requestModels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Request Validator Id",
			"name": "requestValidatorId",
			"type": "string",
			"default": "",
			"description": "The identifier of a RequestValidator for validating the method request.",
			"routing": {
				"send": {
					"property": "requestValidatorId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Authorization Scopes",
			"name": "authorizationScopes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.",
			"routing": {
				"send": {
					"property": "authorizationScopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "Specifies a test invoke method request's resource ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "Specifies a test invoke method request's HTTP method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Path With Query String",
			"name": "pathWithQueryString",
			"type": "string",
			"default": "",
			"description": "The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.",
			"routing": {
				"send": {
					"property": "pathWithQueryString",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "The simulated request body of an incoming invocation request.",
			"routing": {
				"send": {
					"property": "body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Headers",
			"name": "headers",
			"type": "json",
			"default": "{}",
			"description": "A key-value map of headers to simulate an incoming invocation request.",
			"routing": {
				"send": {
					"property": "headers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Multi Value Headers",
			"name": "multiValueHeaders",
			"type": "json",
			"default": "{}",
			"description": "The headers as a map from string to list of values to simulate an incoming invocation request.",
			"routing": {
				"send": {
					"property": "multiValueHeaders",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Client Certificate Id",
			"name": "clientCertificateId",
			"type": "string",
			"default": "",
			"description": "A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.",
			"routing": {
				"send": {
					"property": "clientCertificateId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Stage Variables",
			"name": "stageVariables",
			"type": "json",
			"default": "{}",
			"description": "A key-value map of stage variables to simulate an invocation on a deployed Stage.",
			"routing": {
				"send": {
					"property": "stageVariables",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Invoke Method"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "The HTTP verb of the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the MethodResponse resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "The HTTP verb of the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "The status code identifier for the MethodResponse resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Method Response"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the MethodResponse resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "The HTTP verb of the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "The status code for the MethodResponse resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Method Response"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "The HTTP verb of the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "The method response's status code.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Response Parameters",
			"name": "responseParameters",
			"type": "json",
			"default": "{}",
			"description": "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
			"routing": {
				"send": {
					"property": "responseParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Response Models",
			"name": "responseModels",
			"type": "json",
			"default": "{}",
			"description": "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
			"routing": {
				"send": {
					"property": "responseModels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Method Response"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The Resource identifier for the MethodResponse resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "Http Method",
			"name": "http_method",
			"required": true,
			"description": "The HTTP verb of the Method resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "Status Code",
			"name": "status_code",
			"required": true,
			"description": "The status code for the MethodResponse resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Method Response"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/models/{model_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "Model Name",
			"name": "model_name",
			"required": true,
			"description": "The name of the model to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Model"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/models/{model_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The RestApi identifier under which the Model exists.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model"
					]
				}
			}
		},
		{
			"displayName": "Model Name",
			"name": "model_name",
			"required": true,
			"description": "The name of the model as an identifier.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model"
					]
				}
			}
		},
		{
			"displayName": "Flatten",
			"name": "flatten",
			"description": "A query parameter of a Boolean value to resolve (<code>true</code>) all external model references and returns a flattened model schema or not (<code>false</code>) The default is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "flatten",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/models/{model_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "Model Name",
			"name": "model_name",
			"required": true,
			"description": "The name of the model to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Model"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/requestvalidators/{requestvalidator_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Requestvalidator Id",
			"name": "requestvalidator_id",
			"required": true,
			"description": "The identifier of the RequestValidator to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Request Validator"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/requestvalidators/{requestvalidator_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Requestvalidator Id",
			"name": "requestvalidator_id",
			"required": true,
			"description": "The identifier of the RequestValidator to be retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Request Validator"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/requestvalidators/{requestvalidator_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Requestvalidator Id",
			"name": "requestvalidator_id",
			"required": true,
			"description": "The identifier of RequestValidator to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Request Validator"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Request Validator"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/resources/{resource_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The identifier of the Resource resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/resources/{resource_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The identifier for the Resource resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource"
					]
				}
			}
		},
		{
			"displayName": "Embed",
			"name": "embed",
			"description": "A query parameter to retrieve the specified resources embedded in the returned Resource representation in the response. This <code>embed</code> parameter value is a list of comma-separated strings. Currently, the request supports only retrieval of the embedded Method resources this way. The query parameter value must be a single-valued list and contain the <code>\"methods\"</code> string. For example, <code>GET /restapis/{restapi_id}/resources/{resource_id}?embed=methods</code>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "embed",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resource"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/resources/{resource_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Id",
			"name": "resource_id",
			"required": true,
			"description": "The identifier of the Resource resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rest Api"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Rest Api"
					]
				}
			}
		},
		{
			"displayName": "PUT /restapis/{restapi_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"description": "The <code>mode</code> query parameter to specify the update mode. Valid values are \"merge\" and \"overwrite\". By default, the update mode is \"merge\".",
			"default": "merge",
			"type": "options",
			"options": [
				{
					"name": "Merge",
					"value": "merge"
				},
				{
					"name": "Overwrite",
					"value": "overwrite"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "mode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Failonwarnings",
			"name": "failonwarnings",
			"description": "A query parameter to indicate whether to rollback the API update (<code>true</code>) or not (<code>false</code>) when a warning is encountered. The default value is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "failonwarnings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"description": "Custom header parameters as part of the request. For example, to exclude DocumentationParts from an imported API, set <code>ignore=documentation</code> as a <code>parameters</code> value, as in the AWS CLI command of <code>aws apigateway import-rest-api --parameters ignore=documentation --body 'file:///path/to/imported-api-body.json'</code>.",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.",
			"routing": {
				"send": {
					"property": "body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Rest Api"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rest Api"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/stages/{stage_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Stage"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Stage"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the Stage resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Stage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Stage"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/stages/{stage_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stage"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stage"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the Stage resource to get information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Stage"
					]
				}
			}
		},
		{
			"displayName": "PATCH /restapis/{restapi_id}/stages/{stage_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stage"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stage"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the Stage resource to change information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stage"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Stage"
					]
				}
			}
		},
		{
			"displayName": "DELETE /usageplans/{usageplanId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the to-be-deleted usage plan.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "GET /usageplans/{usageplanId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The identifier of the UsagePlan resource to be retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "PATCH /usageplans/{usageplanId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the to-be-updated usage plan.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage Plan"
					]
				}
			}
		},
		{
			"displayName": "DELETE /usageplans/{usageplanId}/keys/{keyId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the UsagePlan resource representing the usage plan containing the to-be-deleted UsagePlanKey resource representing a plan customer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"required": true,
			"description": "The Id of the UsagePlanKey resource to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "GET /usageplans/{usageplanId}/keys/{keyId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the UsagePlan resource representing the usage plan containing the to-be-retrieved UsagePlanKey resource representing a plan customer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"required": true,
			"description": "The key Id of the to-be-retrieved UsagePlanKey resource representing a plan customer.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage Plan Key"
					]
				}
			}
		},
		{
			"displayName": "DELETE /vpclinks/{vpclink_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Vpclink Id",
			"name": "vpclink_id",
			"required": true,
			"description": "The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "GET /vpclinks/{vpclink_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Vpclink Id",
			"name": "vpclink_id",
			"required": true,
			"description": "The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "PATCH /vpclinks/{vpclink_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Vpclink Id",
			"name": "vpclink_id",
			"required": true,
			"description": "The identifier of the VpcLink. It is used in an Integration to reference this VpcLink.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Vpc Link"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/stages/{stage_name}/cache/authorizers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Authorizers Cache"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Authorizers Cache"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the stage to flush.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Authorizers Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Authorizers Cache"
					]
				}
			}
		},
		{
			"displayName": "DELETE /restapis/{restapi_id}/stages/{stage_name}/cache/data",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Cache"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Cache"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the stage to flush its cache.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Flush Stage Cache"
					]
				}
			}
		},
		{
			"displayName": "POST /clientcertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the ClientCertificate.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Client Certificate"
					]
				}
			}
		},
		{
			"displayName": "GET /clientcertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificates"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificates"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Client Certificates"
					]
				}
			}
		},
		{
			"displayName": "GET /account",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Account"
					]
				}
			}
		},
		{
			"displayName": "PATCH /account",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Account"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/stages/{stage_name}/exports/{export_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the Stage that will be exported.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "Export Type",
			"name": "export_type",
			"required": true,
			"description": "The type of export. Acceptable values are 'oas30' for OpenAPI 3.0.x and 'swagger' for Swagger/OpenAPI 2.0.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"description": "A key-value map of query string parameters that specify properties of the export, depending on the requested <code>exportType</code>. For <code>exportType</code> <code>oas30</code> and <code>swagger</code>, any combination of the following parameters are supported: <code>extensions='integrations'</code> or <code>extensions='apigateway'</code> will export the API with x-amazon-apigateway-integration extensions. <code>extensions='authorizers'</code> will export the API with x-amazon-apigateway-authorizer extensions. <code>postman</code> will export the API with Postman extensions, allowing for import to the Postman tool",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"description": "The content-type of the export, for example <code>application/json</code>. Currently <code>application/json</code> and <code>application/yaml</code> are supported for <code>exportType</code> of<code>oas30</code> and <code>swagger</code>. This should be specified in the <code>Accept</code> header for direct API requests.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/gatewayresponses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Responses"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Responses"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set. The GatewayResponse collection does not support pagination and the position does not apply here.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Responses"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500. The GatewayResponses collection does not support pagination and the limit does not apply here.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Responses"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Gateway Responses"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/models/{model_name}/default_template",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Template"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Template"
					]
				}
			}
		},
		{
			"displayName": "Model Name",
			"name": "model_name",
			"required": true,
			"description": "The name of the model for which to generate a template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Model Template"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/resources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resources"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resources"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resources"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resources"
					]
				}
			}
		},
		{
			"displayName": "Embed",
			"name": "embed",
			"description": "A query parameter used to retrieve the specified resources embedded in the returned Resources resource in the response. This <code>embed</code> parameter value is a list of comma-separated strings. Currently, the request supports only retrieval of the embedded Method resources this way. The query parameter value must be a single-valued list and contain the <code>\"methods\"</code> string. For example, <code>GET /restapis/{restapi_id}/resources?embed=methods</code>.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "embed",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Resources"
					]
				}
			}
		},
		{
			"displayName": "GET /restapis/{restapi_id}/stages/{stage_name}/sdks/{sdk_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk"
					]
				}
			}
		},
		{
			"displayName": "Restapi Id",
			"name": "restapi_id",
			"required": true,
			"description": "The string identifier of the associated RestApi.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk"
					]
				}
			}
		},
		{
			"displayName": "Stage Name",
			"name": "stage_name",
			"required": true,
			"description": "The name of the Stage that the SDK will use.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk"
					]
				}
			}
		},
		{
			"displayName": "Sdk Type",
			"name": "sdk_type",
			"required": true,
			"description": "The language for the generated SDK. Currently <code>java</code>, <code>javascript</code>, <code>android</code>, <code>objectivec</code> (for iOS), <code>swift</code> (for iOS), and <code>ruby</code> are supported.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"description": "A string-to-string key-value map of query parameters <code>sdkType</code>-dependent properties of the SDK. For <code>sdkType</code> of <code>objectivec</code> or <code>swift</code>, a parameter named <code>classPrefix</code> is required. For <code>sdkType</code> of <code>android</code>, parameters named <code>groupId</code>, <code>artifactId</code>, <code>artifactVersion</code>, and <code>invokerPackage</code> are required. For <code>sdkType</code> of <code>java</code>, parameters named <code>serviceName</code> and <code>javaPackageName</code> are required. ",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk"
					]
				}
			}
		},
		{
			"displayName": "GET /sdktypes/{sdktype_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Type"
					]
				}
			}
		},
		{
			"displayName": "Sdktype Id",
			"name": "sdktype_id",
			"required": true,
			"description": "The identifier of the queried SdkType instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Type"
					]
				}
			}
		},
		{
			"displayName": "GET /sdktypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Types"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Types"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Types"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Sdk Types"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resource_arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource_arn",
			"required": true,
			"description": "The ARN of a resource that can be tagged.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "(Not currently supported) The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "(Not currently supported) The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Tags"
					]
				}
			}
		},
		{
			"displayName": "PUT /tags/{resource_arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource_arn",
			"required": true,
			"description": "The ARN of a resource that can be tagged.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /usageplans/{usageplanId}/usage#startDate&endDate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the usage plan associated with the usage data.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"description": "The Id of the API key associated with the resultant usage data.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "keyId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "startDate",
			"required": true,
			"description": "The starting date (e.g., 2016-01-01) of the usage data.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "endDate",
			"required": true,
			"description": "The ending date (e.g., 2016-12-31) of the usage data.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "endDate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "Position",
			"name": "position",
			"description": "The current pagination position in the paged result set.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "position",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The maximum number of returned results per page. The default value is 25 and the maximum value is 500.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Usage"
					]
				}
			}
		},
		{
			"displayName": "POST /apikeys#mode=import&format",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"required": true,
			"description": "A query parameter to specify the input format to imported API keys. Currently, only the <code>csv</code> format is supported.",
			"default": "csv",
			"type": "options",
			"options": [
				{
					"name": "Csv",
					"value": "csv"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Failonwarnings",
			"name": "failonwarnings",
			"description": "A query parameter to indicate whether to rollback ApiKey importation (<code>true</code>) or not (<code>false</code>) when error is encountered.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "failonwarnings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"required": true,
			"default": "import",
			"type": "options",
			"options": [
				{
					"name": "Import",
					"value": "import"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "mode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Api Keys"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "The payload of the POST request to import API keys. For the payload format, see API Key File Format.",
			"routing": {
				"send": {
					"property": "body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Api Keys"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Api Keys"
					]
				}
			}
		},
		{
			"displayName": "POST /restapis#mode=import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Failonwarnings",
			"name": "failonwarnings",
			"description": "A query parameter to indicate whether to rollback the API creation (<code>true</code>) or not (<code>false</code>) when a warning is encountered. The default value is <code>false</code>.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "failonwarnings",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "parameters",
			"description": "<p>A key-value map of context-specific query string parameters specifying the behavior of different API importing operations. The following shows operation-specific parameters and their supported values.</p> <p> To exclude DocumentationParts from the import, set <code>parameters</code> as <code>ignore=documentation</code>.</p> <p> To configure the endpoint type, set <code>parameters</code> as <code>endpointConfigurationTypes=EDGE</code>, <code>endpointConfigurationTypes=REGIONAL</code>, or <code>endpointConfigurationTypes=PRIVATE</code>. The default endpoint type is <code>EDGE</code>.</p> <p> To handle imported <code>basepath</code>, set <code>parameters</code> as <code>basepath=ignore</code>, <code>basepath=prepend</code> or <code>basepath=split</code>.</p> <p>For example, the AWS CLI command to exclude documentation from the imported API is:</p> <p>The AWS CLI command to set the regional endpoint on the imported API is:</p>",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "parameters",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"required": true,
			"default": "import",
			"type": "options",
			"options": [
				{
					"name": "Import",
					"value": "import"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "mode",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Rest Api"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.",
			"routing": {
				"send": {
					"property": "body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Rest Api"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Rest Api"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resource_arn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource_arn",
			"required": true,
			"description": "The ARN of a resource that can be tagged.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The Tag keys to delete.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "PATCH /usageplans/{usageplanId}/keys/{keyId}/usage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage"
					]
				}
			}
		},
		{
			"displayName": "Usageplan Id",
			"name": "usageplanId",
			"required": true,
			"description": "The Id of the usage plan associated with the usage data.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage"
					]
				}
			}
		},
		{
			"displayName": "Key Id",
			"name": "keyId",
			"required": true,
			"description": "The identifier of the API key associated with the usage plan in which a temporary extension is granted to the remaining quota.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage"
					]
				}
			}
		},
		{
			"displayName": "Patch Operations",
			"name": "patchOperations",
			"type": "json",
			"default": "[\n  {\n    \"path\": {},\n    \"value\": {},\n    \"from\": {}\n  }\n]",
			"description": "A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.",
			"routing": {
				"send": {
					"property": "patchOperations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Usage"
					]
				}
			}
		},
];
