const swaggerJsdoc = require('swagger-jsdoc');
const config = require('./config');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Finance Platform API',
      version: '1.0.0',
      description: 'API documentation for the Finance Dashboard Backend',
    },
    servers: [
      {
        url: `http://localhost:${config.port || 3000}/api`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    paths: {
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Login user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { type: 'object', properties: { email: { type: 'string', default: 'admin@example.com' }, password: { type: 'string', default: 'admin123' } } }
              }
            }
          },
          responses: { '200': { description: 'Success' } }
        }
      },
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Register new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { type: 'object', properties: { email: { type: 'string' }, password: { type: 'string' }, name: { type: 'string' }, role: { type: 'string', enum: ['VIEWER', 'ANALYST', 'ADMIN'] } } }
              }
            }
          },
          responses: { '201': { description: 'Created' } }
        }
      },
      '/dashboard/summary': {
        get: { tags: ['Dashboard'], summary: 'Get main summary', responses: { '200': { description: 'Success' } } }
      },
      '/dashboard/category-summary': {
        get: { tags: ['Dashboard'], summary: 'Get category wise breakdown', responses: { '200': { description: 'Success' } } }
      },
      '/records': {
        get: { tags: ['Records'], summary: 'List all financial records (Analyst/Admin)', responses: { '200': { description: 'Success' } } },
        post: {
          tags: ['Records'],
          summary: 'Create a new record (Admin only)',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { type: 'object', properties: { amount: { type: 'number', default: 100 }, type: { type: 'string', enum: ['INCOME', 'EXPENSE'], default: 'INCOME' }, category: { type: 'string', default: 'Sales' }, date: { type: 'string', default: '2026-04-03' } } }
              }
            }
          },
          responses: { '201': { description: 'Created' } }
        }
      },
      '/records/{id}': {
        get: { tags: ['Records'], summary: 'Get single record', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Success' } } },
        patch: {
          tags: ['Records'],
          summary: 'Update record (Admin only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { amount: { type: 'number' }, category: { type: 'string' } } } } } },
          responses: { '200': { description: 'Success' } }
        },
        delete: { 
          tags: ['Records'], 
          summary: 'Soft delete record (Admin only)', 
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], 
          responses: { '204': { description: 'Deleted' } } 
        }
      },
      '/users/me/profile': {
        get: { tags: ['Users'], summary: 'Get my profile', responses: { '200': { description: 'Success' } } }
      },
      '/users': {
        get: { tags: ['Users'], summary: 'List all users (Admin only)', responses: { '200': { description: 'Success' } } }
      },
      '/users/{id}': {
        get: { tags: ['Users'], summary: 'Get user detail (Admin only)', parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], responses: { '200': { description: 'Success' } } },
        patch: {
          tags: ['Users'],
          summary: 'Update user (Admin only)',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { name: { type: 'string' } } } } } },
          responses: { '200': { description: 'Success' } }
        },
        delete: { 
          tags: ['Users'], 
          summary: 'Soft delete user (Admin only)', 
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }], 
          responses: { '204': { description: 'Deleted' } } 
        }
      }
    }
  },
  apis: [], // Paths manually mapped above
};

const specs = swaggerJsdoc(options);

module.exports = specs;
