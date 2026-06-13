import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSubscriptionOperationsApi implements ICredentialType {
        name = 'N8nDevAzureSubscriptionOperationsApi';

        displayName = 'Azure Subscription Operations API';

        icon: Icon = { light: 'file:../nodes/AzureSubscriptionOperations/azure-subscription-operations.png', dark: 'file:../nodes/AzureSubscriptionOperations/azure-subscription-operations.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Subscription Operations API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
